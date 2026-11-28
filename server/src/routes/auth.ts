import { Router, Request, Response, NextFunction } from 'express';
import { nanoid } from 'nanoid';
import { db, hashPassword, verifyPassword } from '../db.js';

export const authRouter = Router();

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
    gender: string;
  };
}

export function attachUser(req: AuthRequest, _res: Response, next: NextFunction) {
  const token = req.cookies?.neris_session;
  if (token) {
    const row = db
      .prepare(
        `SELECT u.id, u.email, u.name, u.gender, s.expires_at
         FROM sessions s JOIN users u ON s.user_id = u.id
         WHERE s.token = ?`
      )
      .get(token) as
      | { id: string; email: string; name: string; gender: string; expires_at: string }
      | undefined;

    if (row && new Date(row.expires_at).getTime() > Date.now()) {
      req.user = { id: row.id, email: row.email, name: row.name, gender: row.gender };
    }
  }
  next();
}

authRouter.post('/register', (req: AuthRequest, res: Response) => {
  const { email, password, name, gender } = req.body ?? {};
  if (!email || !password || !name) {
    res.status(400).json({ error: 'Name, email, and password are required.' });
    return;
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(normalizedEmail);
  if (existing) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }

  const userId = nanoid(12);
  const passwordHash = hashPassword(String(password));
  const now = new Date().toISOString();

  db.prepare(
    'INSERT INTO users (id, email, name, password_hash, gender, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(userId, normalizedEmail, String(name).trim(), passwordHash, gender || 'Other', now);

  const token = nanoid(32);
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(
    token,
    userId,
    expiresAt
  );

  res.cookie('neris_session', token, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });

  res.status(201).json({
    user: { id: userId, email: normalizedEmail, name: String(name).trim(), gender: gender || 'Other' },
  });
});

authRouter.post('/login', (req: AuthRequest, res: Response) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const user = db
    .prepare('SELECT id, email, name, password_hash, gender FROM users WHERE email = ?')
    .get(normalizedEmail) as
    | { id: string; email: string; name: string; password_hash: string; gender: string }
    | undefined;

  if (!user || !verifyPassword(String(password), user.password_hash)) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const token = nanoid(32);
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(
    token,
    user.id,
    expiresAt
  );

  res.cookie('neris_session', token, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });

  res.json({
    user: { id: user.id, email: user.email, name: user.name, gender: user.gender },
  });
});

authRouter.post('/logout', (req: AuthRequest, res: Response) => {
  const token = req.cookies?.neris_session;
  if (token) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  }
  res.clearCookie('neris_session');
  res.json({ ok: true });
});

authRouter.get('/me', (req: AuthRequest, res: Response) => {
  res.json({ user: req.user ?? null });
});
