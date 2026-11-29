import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';

const router = express.Router();

const JWT_ISSUER = 'acervo-digital';
const JWT_AUDIENCE = 'acervo-digital-admin';
const JWT_ALGORITHM = 'HS256';

const ADMIN_SESSION_DURATION = 2 * 60 * 60 * 1000;

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  path: '/',
  maxAge: ADMIN_SESSION_DURATION,
};

// Limita tentativas de login por endereço IP.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Muitas tentativas de login. Tente novamente em 15 minutos.',
  },
});

// Evita que respostas de autenticação sejam armazenadas em cache.
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

// Verifica se as configurações administrativas estão presentes.
function getAdminConfig() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  const jwtSecret = process.env.ADMIN_JWT_SECRET;

  if (
    !email ||
    !passwordHash ||
    !passwordHash.startsWith('$2') ||
    !jwtSecret ||
    jwtSecret.length < 32
  ) {
    return null;
  }

  return {
    email,
    passwordHash,
    jwtSecret,
  };
}

// Login administrativo
router.post('/login', loginLimiter, async (req, res) => {
  try {
    const config = getAdminConfig();

    if (!config) {
      console.error('Configurações administrativas incompletas.');

      return res.status(503).json({
        message: 'Autenticação administrativa indisponível.',
      });
    }

    const { email, password } = req.body ?? {};

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'Informe e-mail e senha.',
      });
    }

    const emailValido =
      email.trim().toLowerCase() === config.email;

    const senhaValida = await bcrypt.compare(
      password,
      config.passwordHash
    );

    if (!emailValido || !senhaValida) {
      return res.status(401).json({
        message: 'E-mail ou senha incorretos.',
      });
    }

    const token = jwt.sign(
      { role: 'admin' },
      config.jwtSecret,
      {
        algorithm: JWT_ALGORITHM,
        expiresIn: '2h',
        issuer: JWT_ISSUER,
        audience: JWT_AUDIENCE,
      }
    );

    res.cookie('adminToken', token, COOKIE_OPTIONS);

    return res.json({
      success: true,
      message: 'Login realizado com sucesso.',
    });
  } catch (error) {
    console.error('Erro no login administrativo:', error);

    return res.status(500).json({
      message: 'Erro ao realizar login.',
    });
  }
});

// Verificar sessão administrativa
router.get('/me', (req, res) => {
  const config = getAdminConfig();

  if (!config) {
    return res.status(503).json({
      authenticated: false,
      message: 'Autenticação administrativa indisponível.',
    });
  }

  const token = req.cookies?.adminToken;

  if (!token) {
    return res.status(401).json({
      authenticated: false,
    });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret, {
      algorithms: [JWT_ALGORITHM],
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });

    if (decoded.role !== 'admin') {
      res.clearCookie('adminToken', COOKIE_OPTIONS);

      return res.status(403).json({
        authenticated: false,
      });
    }

    return res.json({
      authenticated: true,
    });
  } catch {
    res.clearCookie('adminToken', COOKIE_OPTIONS);

    return res.status(401).json({
      authenticated: false,
    });
  }
});

// Logout administrativo
router.post('/logout', (req, res) => {
  res.clearCookie('adminToken', COOKIE_OPTIONS);

  return res.json({
    success: true,
    message: 'Logout realizado com sucesso.',
  });
});

export default router;