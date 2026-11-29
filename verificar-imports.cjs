
const fs = require('node:fs');
const path = require('node:path');

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'src');

const EXTENSIONS = [
  '.js', '.jsx', '.ts', '.tsx', '.json',
  '.css', '.scss', '.sass', '.svg',
  '.png', '.jpg', '.jpeg', '.webp', '.gif',
  '.mp4', '.pdf'
];

const FILE_EXTENSIONS = [
  '.js', '.jsx', '.ts', '.tsx', '.json',
  '.css', '.scss', '.sass'
];

const problems = [];
let checked = 0;

function getFiles(directory) {
  let result = [];

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      result = result.concat(getFiles(fullPath));
    } else if (/\.(jsx?|tsx?|css|scss|sass)$/i.test(entry.name)) {
      result.push(fullPath);
    }
  }

  return result;
}

function resolveImport(importer, specifier) {
  const clean = specifier.split(/[?#]/)[0];
  const segments = clean.split('/').filter(Boolean);

  let current = path.dirname(importer);
  const differences = [];

  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];

    if (segment === '.') continue;

    if (segment === '..') {
      current = path.dirname(current);
      continue;
    }

    if (!fs.existsSync(current) || !fs.statSync(current).isDirectory()) {
      return { missing: true };
    }

    const entries = fs.readdirSync(current);
    const isLast = i === segments.length - 1;

    let actual = entries.find(name => name === segment);

    if (!actual && isLast && !path.extname(segment)) {
      for (const ext of EXTENSIONS) {
        actual = entries.find(name => name === segment + ext);
        if (actual) break;
      }
    }

    if (!actual) {
      actual = entries.find(
        name => name.toLowerCase() === segment.toLowerCase()
      );

      if (!actual && isLast && !path.extname(segment)) {
        for (const ext of EXTENSIONS) {
          actual = entries.find(
            name => name.toLowerCase() === (segment + ext).toLowerCase()
          );
          if (actual) break;
        }
      }
    }

    if (!actual) {
      return { missing: true };
    }

    if (actual !== segment) {
      differences.push({ expected: segment, actual });
    }

    current = path.join(current, actual);
  }

  if (fs.existsSync(current) && fs.statSync(current).isDirectory()) {
    const entries = fs.readdirSync(current);
    let indexFile = entries.find(name => FILE_EXTENSIONS.some(
      ext => name === 'index' + ext
    ));

    if (!indexFile) {
      indexFile = entries.find(name =>
        FILE_EXTENSIONS.some(ext =>
          name.toLowerCase() === ('index' + ext).toLowerCase()
        )
      );
    }

    if (indexFile) {
      if (indexFile !== 'index' + path.extname(indexFile)) {
        differences.push({
          expected: 'index' + path.extname(indexFile),
          actual: indexFile
        });
      }
      current = path.join(current, indexFile);
    }
  }

  if (!fs.existsSync(current)) {
    return { missing: true };
  }

  return {
    missing: false,
    differences,
    resolved: current
  };
}

function findImports(content) {
  const imports = [];

  const patterns = [
    /\b(?:import|export)\s+(?:[^'";]*?\sfrom\s*)?(['"])(\.{1,2}\/[^'"]+)\1/g,
    /\bimport\s*\(\s*(['"])(\.{1,2}\/[^'"]+)\1\s*\)/g,
    /\brequire\s*\(\s*(['"])(\.{1,2}\/[^'"]+)\1\s*\)/g,
    /@import\s+(?:url\()?\s*(['"])(\.{1,2}\/[^'"]+)\1/g
  ];

  for (const pattern of patterns) {
    let match;

    while ((match = pattern.exec(content)) !== null) {
      const line = content.slice(0, match.index).split('\n').length;

      imports.push({
        specifier: match[2],
        line
      });
    }
  }

  return imports;
}

if (!fs.existsSync(SRC)) {
  console.error('Pasta src não encontrada. Execute o script na raiz do projeto.');
  process.exit(1);
}

const files = getFiles(SRC);

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const imports = findImports(content);

  for (const item of imports) {
    checked++;

    const result = resolveImport(file, item.specifier);
    const relativeFile = path.relative(ROOT, file);

    if (result.missing) {
      problems.push({
        type: 'AUSENTE',
        file: relativeFile,
        line: item.line,
        specifier: item.specifier
      });
    } else if (result.differences.length > 0) {
      problems.push({
        type: 'MAIÚSCULAS/MINÚSCULAS',
        file: relativeFile,
        line: item.line,
        specifier: item.specifier,
        actual: './' + path.relative(
          path.dirname(file),
          result.resolved
        ).replace(/\\/g, '/')
      });
    }
  }
}

console.log('\n========== DIAGNÓSTICO DE IMPORTS ==========');
console.log(`Arquivos analisados: ${files.length}`);
console.log(`Imports relativos verificados: ${checked}`);
console.log(`Problemas encontrados: ${problems.length}\n`);

if (problems.length === 0) {
  console.log('Nenhum problema encontrado nos imports analisados.');
} else {
  problems.forEach((problem, index) => {
    console.log(`${index + 1}. [${problem.type}]`);
    console.log(`   Arquivo: ${problem.file}`);
    console.log(`   Linha: ${problem.line}`);
    console.log(`   Import: ${problem.specifier}`);

    if (problem.actual) {
      console.log(`   Caminho encontrado: ${problem.actual}`);
    }

    console.log('');
  });
}

console.log('============================================\n');
