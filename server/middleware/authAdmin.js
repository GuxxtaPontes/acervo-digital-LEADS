import jwt from 'jsonwebtoken';

const JWT_ISSUER = 'acervo-digital';
const JWT_AUDIENCE = 'acervo-digital-admin';
const JWT_ALGORITHM = 'HS256';

export function authAdmin(req, res, next) {
  const secret = process.env.ADMIN_JWT_SECRET;

  // Verificar configuração do segredo.
  if (
    typeof secret !== 'string' ||
    secret.length < 32
  ) {
    console.error(
      'ADMIN_JWT_SECRET ausente ou inválido.'
    );

    return res.status(503).json({
      message: 'Autenticação administrativa indisponível.',
    });
  }

  const token = req.cookies?.adminToken;

  if (!token || typeof token !== 'string') {
    return res.status(401).json({
      message: 'Acesso não autorizado.',
    });
  }

  try {
    const decoded = jwt.verify(token, secret, {
      algorithms: [JWT_ALGORITHM],
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
      maxAge: '2h',
      clockTolerance: 5,
    });

    // Validar estrutura e autorização.
    if (
      !decoded ||
      typeof decoded !== 'object' ||
      decoded.role !== 'admin' ||
      typeof decoded.iat !== 'number' ||
      typeof decoded.exp !== 'number' ||
      decoded.exp <= decoded.iat
    ) {
      res.clearCookie('adminToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
      });

      return res.status(403).json({
        message: 'Permissão insuficiente.',
      });
    }

    req.admin = {
      role: 'admin',
    };

    return next();

  } catch (error) {
    res.clearCookie('adminToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });

    return res.status(401).json({
      message: 'Sessão inválida ou expirada.',
    });
  }
}