import 'server-only';
import type { Row } from '@libsql/client';
import { db, ready } from './db';
import type { Course, Mentor } from './data';

export type CourseStatus = 'Draft' | 'Published';
export type DbCourse = Course & { ownerId: string | null; status: CourseStatus; views: number; createdAt: string };
export type DbMentor = Mentor & { ownerId: string | null };
export type Purchase = { courseId: string; title: string; price: number; progress: number; purchasedAt: string };

const toCourse = (r: Row): DbCourse => ({
  id: String(r.id), ownerId: (r.owner_id as string | null) ?? null, title: String(r.title), instructor: String(r.instructor),
  category: String(r.category), summary: String(r.summary), description: String(r.description),
  outcomes: JSON.parse(String(r.outcomes || '[]')), level: String(r.level), duration: String(r.duration),
  lessons: Number(r.lessons), price: Number(r.price), rating: Number(r.rating), students: Number(r.students),
  featured: Boolean(r.featured), images: JSON.parse(String(r.images || '[]')), status: r.status as CourseStatus,
  views: Number(r.views), createdAt: String(r.created_at),
});

const toMentor = (r: Row): DbMentor => ({
  id: String(r.id), ownerId: (r.owner_id as string | null) ?? null, name: String(r.name), mentor: String(r.mentor),
  category: String(r.category), description: String(r.description), location: String(r.location), phone: String(r.phone),
  whatsapp: (r.whatsapp as string | null) || undefined, email: (r.email as string | null) || undefined,
  priceFrom: r.price_from == null ? undefined : Number(r.price_from),
});

export async function q(sql: string, args: (string | number | null)[] = []) {
  await ready();
  return db().execute({ sql, args });
}

export async function listCourses() {
  const { rows } = await q(`SELECT * FROM courses WHERE status = 'Published' ORDER BY owner_id IS NULL, created_at DESC`);
  return rows.map(toCourse);
}

export async function getCourse(id: string) {
  const { rows } = await q('SELECT * FROM courses WHERE id = ?', [id]);
  return rows[0] ? toCourse(rows[0]) : null;
}

export async function listMyCourses(userId: string) {
  const { rows } = await q('SELECT * FROM courses WHERE owner_id = ? ORDER BY created_at DESC', [userId]);
  return rows.map(toCourse);
}

export async function listMentors() {
  const { rows } = await q('SELECT * FROM mentors ORDER BY owner_id IS NULL, created_at DESC');
  return rows.map(toMentor);
}

export async function listMyMentors(userId: string) {
  const { rows } = await q('SELECT * FROM mentors WHERE owner_id = ? ORDER BY created_at DESC', [userId]);
  return rows.map(toMentor);
}

export async function listPurchases(userId: string): Promise<Purchase[]> {
  const { rows } = await q(
    `SELECT p.course_id, c.title, p.price, p.progress, p.purchased_at FROM purchases p JOIN courses c ON c.id = p.course_id
     WHERE p.user_id = ? ORDER BY p.purchased_at DESC`, [userId]);
  return rows.map(r => ({ courseId: String(r.course_id), title: String(r.title), price: Number(r.price), progress: Number(r.progress), purchasedAt: String(r.purchased_at) }));
}

export async function ownedIds(userId: string | undefined) {
  if (!userId) return [] as string[];
  const { rows } = await q('SELECT course_id FROM purchases WHERE user_id = ?', [userId]);
  return rows.map(r => String(r.course_id));
}
