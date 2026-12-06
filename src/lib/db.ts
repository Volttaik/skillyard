import { createClient, type Client } from '@libsql/client';
import { SAMPLE_COURSES, SAMPLE_MENTORS } from './data';

const globalForDb = globalThis as unknown as { db?: Client; ready?: Promise<void> };

/** Turso client. Falls back to a local SQLite file when TURSO_DATABASE_URL isn't set, so `npm run dev` works out of the box. */
export function db(): Client {
  if (!globalForDb.db) {
    globalForDb.db = createClient({
      url: process.env.TURSO_DATABASE_URL || 'file:skillyard.db',
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
  }
  return globalForDb.db;
}

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS courses (
    id TEXT PRIMARY KEY,
    owner_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    instructor TEXT NOT NULL,
    category TEXT NOT NULL,
    summary TEXT NOT NULL,
    description TEXT NOT NULL,
    outcomes TEXT NOT NULL DEFAULT '[]',
    level TEXT NOT NULL,
    duration TEXT NOT NULL,
    lessons INTEGER NOT NULL DEFAULT 0,
    price INTEGER NOT NULL DEFAULT 0,
    rating REAL NOT NULL DEFAULT 5,
    students INTEGER NOT NULL DEFAULT 0,
    featured INTEGER NOT NULL DEFAULT 0,
    images TEXT NOT NULL DEFAULT '[]',
    status TEXT NOT NULL DEFAULT 'Published',
    views INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS mentors (
    id TEXT PRIMARY KEY,
    owner_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    mentor TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    phone TEXT NOT NULL,
    whatsapp TEXT,
    email TEXT,
    price_from INTEGER,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS purchases (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    price INTEGER NOT NULL,
    progress INTEGER NOT NULL DEFAULT 0,
    purchased_at TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (user_id, course_id)
  )`,
  `CREATE INDEX IF NOT EXISTS courses_status ON courses(status)`,
  `CREATE INDEX IF NOT EXISTS courses_owner ON courses(owner_id)`,
];

/** Creates tables and seeds the sample catalogue if the database is empty. Safe to call repeatedly. */
export async function setupDatabase() {
  const client = db();
  await client.batch(SCHEMA, 'write');
  const { rows } = await client.execute('SELECT COUNT(*) AS n FROM courses');
  if (Number(rows[0].n) > 0) return;
  await client.batch(
    [
      ...SAMPLE_COURSES.map(c => ({
        sql: `INSERT INTO courses (id, title, instructor, category, summary, description, outcomes, level, duration, lessons, price, rating, students, featured, images)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [c.id, c.title, c.instructor, c.category, c.summary, c.description, JSON.stringify(c.outcomes), c.level, c.duration, c.lessons, c.price, c.rating, c.students, c.featured ? 1 : 0, JSON.stringify(c.images ?? [])],
      })),
      ...SAMPLE_MENTORS.map(m => ({
        sql: `INSERT INTO mentors (id, name, mentor, category, description, location, phone, whatsapp, email, price_from) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [m.id, m.name, m.mentor, m.category, m.description, m.location, m.phone, m.whatsapp ?? null, m.email ?? null, m.priceFrom ?? null],
      })),
    ],
    'write',
  );
}

/** Ensures the schema exists once per server instance before the first query. */
export function ready() {
  globalForDb.ready ??= setupDatabase().catch(err => {
    globalForDb.ready = undefined;
    throw err;
  });
  return globalForDb.ready;
}
