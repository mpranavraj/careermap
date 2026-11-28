import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';

const dataDir = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'neris.sqlite');
export const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    gender TEXT DEFAULT 'Other',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS assessments (
    id TEXT PRIMARY KEY,
    share_code TEXT UNIQUE NOT NULL,
    user_id TEXT,
    email TEXT,
    gender TEXT DEFAULT 'Other',
    report_tier TEXT DEFAULT 'free',
    type_code TEXT NOT NULL,
    variant TEXT NOT NULL,
    full_code TEXT NOT NULL,
    role TEXT NOT NULL,
    strategy TEXT NOT NULL,
    answers_json TEXT NOT NULL,
    result_json TEXT NOT NULL,
    feedback_rating INTEGER,
    feedback_comment TEXT,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS comments (
    id TEXT PRIMARY KEY,
    type_code TEXT NOT NULL,
    author_name TEXT NOT NULL,
    author_type TEXT NOT NULL,
    content TEXT NOT NULL,
    likes INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS teams (
    id TEXT PRIMARY KEY,
    invite_code TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    owner_name TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS team_members (
    id TEXT PRIMARY KEY,
    team_id TEXT NOT NULL,
    name TEXT NOT NULL,
    role_title TEXT NOT NULL,
    full_code TEXT NOT NULL,
    mind_pct INTEGER NOT NULL,
    energy_pct INTEGER NOT NULL,
    nature_pct INTEGER NOT NULL,
    tactics_pct INTEGER NOT NULL,
    identity_pct INTEGER NOT NULL,
    joined_at TEXT NOT NULL,
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS specialized_results (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL,
    user_id TEXT,
    score INTEGER NOT NULL,
    level TEXT NOT NULL,
    result_json TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS job_readiness_results (
    id TEXT PRIMARY KEY,
    share_code TEXT UNIQUE NOT NULL,
    user_id TEXT,
    candidate_name TEXT NOT NULL,
    trait_fit_score REAL NOT NULL,
    overall_band TEXT NOT NULL,
    result_json TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS career_mapping_results (
    id TEXT PRIMARY KEY,
    share_code TEXT UNIQUE NOT NULL,
    user_id TEXT,
    candidate_name TEXT NOT NULL,
    top_high5 TEXT NOT NULL,
    top_clifton TEXT NOT NULL,
    result_json TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(':');
  if (!salt || !key) return false;
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(hash, 'hex'));
}

// Seed initial comments & demo team if empty
const commentCount = db.prepare('SELECT COUNT(*) as c FROM comments').get() as { c: number };
if (commentCount.c === 0) {
  const seedComments = [
    ['INTJ', 'Elena V.', 'INTJ-A', 'The Strategic Visionary section hit way too close to home. I literally map out 5-year contingency trees before committing to a project.', 24],
    ['INTJ', 'Marcus Chen', 'ENTJ-A', 'Working with INTJs is effortless when we align on the objective—zero fluff, pure execution.', 15],
    ['ENTJ', 'Sophia K.', 'ENTJ-T', 'The Career Paths breakdown nailed why I gravitate toward executive strategy and product leadership.', 31],
    ['INFP', 'Liam O.', 'INFP-T', 'Reading about the Mediator strengths made me feel genuinely understood for the first time.', 42],
    ['ESFP', 'Maya R.', 'ESFP-A', 'Spontaneous energy is my superpower, and the workplace habits section gave me practical tips for staying organized.', 19],
    ['INFJ', 'Aarav S.', 'INFJ-T', 'Constant Improvement describes my inner monologue perfectly. Balancing empathy with boundaries is key.', 28],
    ['ISTJ', 'Claire D.', 'ISTJ-A', 'Finally a framework that respects methodical reliability without calling it boring.', 17],
    ['ENTP', 'Noah B.', 'ENTP-A', 'Debating ideas from three angles at once is my natural state. Spot-on profile.', 22],
  ] as const;

  const stmt = db.prepare(
    'INSERT INTO comments (id, type_code, author_name, author_type, content, likes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  seedComments.forEach(([typeCode, author, authorType, content, likes], idx) => {
    stmt.run(
      `seed-c-${idx + 1}`,
      typeCode,
      author,
      authorType,
      content,
      likes,
      new Date(Date.now() - (idx + 1) * 86400000).toISOString()
    );
  });
}

const teamCount = db.prepare('SELECT COUNT(*) as c FROM teams').get() as { c: number };
if (teamCount.c === 0) {
  db.prepare(
    'INSERT INTO teams (id, invite_code, name, owner_name, created_at) VALUES (?, ?, ?, ?, ?)'
  ).run('team-demo-1', 'NERIS-ALPHA', 'Product & Strategy Core', 'Alex Rivera', new Date().toISOString());

  const members = [
    ['Alex Rivera', 'VP of Product', 'ENTJ-A', 74, 81, 78, 82, 76],
    ['Priya Nair', 'Staff Systems Architect', 'INTJ-A', 22, 86, 84, 71, 68],
    ['Jordan Lee', 'Design Lead', 'ENFP-T', 68, 79, 26, 31, 41],
    ['Samira Patel', 'Operations Manager', 'ISTJ-A', 29, 24, 67, 88, 72],
    ['Devon Brooks', 'Growth & Partnerships', 'ESTP-A', 83, 32, 63, 28, 79],
  ] as const;

  const mStmt = db.prepare(
    'INSERT INTO team_members (id, team_id, name, role_title, full_code, mind_pct, energy_pct, nature_pct, tactics_pct, identity_pct, joined_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  );
  members.forEach(([name, roleTitle, fullCode, m, e, n, t, id], i) => {
    mStmt.run(`tm-${i + 1}`, 'team-demo-1', name, roleTitle, fullCode, m, e, n, t, id, new Date().toISOString());
  });
}
