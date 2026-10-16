// server/index.js
import express from 'express';
import cookieParser from 'cookie-parser';
import { randomUUID } from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'visitors.json');

const app = express();
app.use(cookieParser());

// Carregar dados
function loadData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  } catch {
    return { visitors: {}, total: 0 };
  }
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Endpoint: registra visita e retorna contagem
app.get('/api/visits', (req, res) => {
  const data = loadData();
  const visitorId = req.cookies.visitor_id;

  if (visitorId && data.visitors[visitorId]) {
    // Visitante já conhecido
    res.json({ total: data.total, isNew: false });
  } else {
    // Novo visitante
    const newId = visitorId || randomUUID();
    data.visitors[newId] = { firstVisit: new Date().toISOString() };
    data.total += 1;
    saveData(data);

    res.cookie('visitor_id', newId, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 dias
    });
    res.json({ total: data.total, isNew: true });
  }
});

// Endpoint: apenas consultar a contagem (sem registrar)
app.get('/api/stats', (req, res) => {
  const data = loadData();
  res.json({ total: data.total });
});

app.listen(3001, () => console.log('Counter em http://localhost:3001'));   