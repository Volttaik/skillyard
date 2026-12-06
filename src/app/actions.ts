'use server';

import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { createSession, destroySession, getUser } from '@/lib/auth';
import { getCourse, q } from '@/lib/queries';

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string; fieldErrors?: Record<string, string> };

const flatten = (e: z.ZodError) => Object.fromEntries(e.issues.map(i => [String(i.path[0]), i.message]));

async function requireUser() {
  const user = await getUser();
  if (!user) redirect('/login');
  return user;
}

// ---------- Auth ----------
const signupSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  email: z.string().trim().toLowerCase().email('Enter a valid email'),
  password: z.string().min(8, 'Use at least 8 characters'),
});

export async function signup(input: z.input<typeof signupSchema>): Promise<ActionResult> {
  const parsed = signupSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'Check the highlighted fields', fieldErrors: flatten(parsed.error) };
  const { name, email, password } = parsed.data;
  const existing = await q('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.rows.length) return { ok: false, error: 'An account with this email already exists', fieldErrors: { email: 'Already registered — log in instead' } };
  const id = randomUUID();
  await q('INSERT INTO users (id, email, name, password_hash) VALUES (?, ?, ?, ?)', [id, email, name, await bcrypt.hash(password, 10)]);
  await createSession({ id, email, name });
  return { ok: true };
}

const loginSchema = z.object({ email: z.string().trim().toLowerCase().email('Enter a valid email'), password: z.string().min(1, 'Enter your password') });

export async function login(input: z.input<typeof loginSchema>): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'Check the highlighted fields', fieldErrors: flatten(parsed.error) };
  const { rows } = await q('SELECT id, email, name, password_hash FROM users WHERE email = ?', [parsed.data.email]);
  const row = rows[0];
  if (!row || !(await bcrypt.compare(parsed.data.password, String(row.password_hash)))) return { ok: false, error: 'Wrong email or password' };
  await createSession({ id: String(row.id), email: String(row.email), name: String(row.name) });
  return { ok: true };
}

export async function logout() {
  await destroySession();
  redirect('/');
}

// ---------- Courses ----------
const courseSchema = z.object({
  title: z.string().trim().min(5, 'Give your course a title of at least 5 characters').max(80),
  instructor: z.string().trim().min(2, 'Enter the instructor name'),
  category: z.string().min(1, 'Pick a category'),
  level: z.string().min(1, 'Pick a level'),
  summary: z.string().trim().min(10, 'Write a short summary (10+ characters)').max(160),
  description: z.string().trim().min(30, 'Describe the course in at least 30 characters'),
  outcomes: z.array(z.string().trim().min(1)).max(12),
  duration: z.string().trim().min(2, 'e.g. 6 weeks'),
  lessons: z.coerce.number().int('Whole number').min(1, 'At least 1 lesson'),
  price: z.coerce.number().int('Numbers only').min(0, 'Price in Naira'),
  images: z.array(z.string().max(2_000_000)).max(5),
});
export type CourseInput = z.input<typeof courseSchema>;

export async function saveCourse(id: string | null, input: CourseInput): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = courseSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'Check the highlighted fields', fieldErrors: flatten(parsed.error) };
  const c = parsed.data;
  const args = [c.title, c.instructor, c.category, c.level, c.summary, c.description, JSON.stringify(c.outcomes), c.duration, c.lessons, c.price, JSON.stringify(c.images)];
  if (id) {
    const existing = await getCourse(id);
    if (!existing || existing.ownerId !== user.id) return { ok: false, error: 'Course not found' };
    await q(`UPDATE courses SET title=?, instructor=?, category=?, level=?, summary=?, description=?, outcomes=?, duration=?, lessons=?, price=?, images=? WHERE id = ?`, [...args, id]);
  } else {
    id = randomUUID().slice(0, 8);
    await q(`INSERT INTO courses (title, instructor, category, level, summary, description, outcomes, duration, lessons, price, images, id, owner_id)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [...args, id, user.id]);
  }
  revalidatePath('/', 'layout');
  return { ok: true, id };
}

async function ownedCourse(id: string) {
  const user = await requireUser();
  const course = await getCourse(id);
  if (!course || course.ownerId !== user.id) throw new Error('Course not found');
  return course;
}

export async function deleteCourse(id: string) {
  await ownedCourse(id);
  await q('DELETE FROM purchases WHERE course_id = ?', [id]);
  await q('DELETE FROM courses WHERE id = ?', [id]);
  revalidatePath('/', 'layout');
}

export async function setCourseStatus(id: string, status: 'Draft' | 'Published') {
  await ownedCourse(id);
  await q('UPDATE courses SET status = ? WHERE id = ?', [status, id]);
  revalidatePath('/', 'layout');
}

export async function addView(id: string) {
  await q('UPDATE courses SET views = views + 1 WHERE id = ?', [id]);
}

// ---------- Purchases ----------
// Payment gateway hook-in point: verify a Paystack/Flutterwave transaction here before recording the purchase.
export async function buyCourse(courseId: string): Promise<ActionResult> {
  const user = await requireUser();
  const course = await getCourse(courseId);
  if (!course || course.status !== 'Published') return { ok: false, error: 'This course is not available' };
  await q('INSERT OR IGNORE INTO purchases (user_id, course_id, price) VALUES (?, ?, ?)', [user.id, courseId, course.price]);
  await q('UPDATE courses SET students = students + 1 WHERE id = ?', [courseId]);
  revalidatePath('/', 'layout');
  return { ok: true };
}

export async function setProgress(courseId: string, progress: number) {
  const user = await requireUser();
  await q('UPDATE purchases SET progress = ? WHERE user_id = ? AND course_id = ?', [Math.max(0, Math.min(100, Math.round(progress))), user.id, courseId]);
  revalidatePath('/dashboard');
}

// ---------- Mentorship ----------
const mentorSchema = z.object({
  name: z.string().trim().min(3, 'Enter the session name'),
  mentor: z.string().trim().min(2, 'Enter the mentor name'),
  category: z.string().min(1, 'Pick a category'),
  description: z.string().trim().min(15, 'Describe the session (15+ characters)'),
  location: z.string().trim().min(2, 'Enter a location'),
  phone: z.string().trim().regex(/^\+?[\d\s-]{10,16}$/, 'Enter a valid phone number'),
  whatsapp: z.string().trim().regex(/^(\d{10,15})?$/, 'Digits only, e.g. 2348031234567').optional(),
  priceFrom: z.string().regex(/^\d*$/, 'Numbers only').optional(),
});
export type MentorInput = z.input<typeof mentorSchema>;

export async function saveMentor(id: string | null, input: MentorInput): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = mentorSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'Check the highlighted fields', fieldErrors: flatten(parsed.error) };
  const m = parsed.data;
  const args = [m.name, m.mentor, m.category, m.description, m.location, m.phone, m.whatsapp || null, m.priceFrom ? Number(m.priceFrom) : null];
  if (id) {
    const res = await q(`UPDATE mentors SET name=?, mentor=?, category=?, description=?, location=?, phone=?, whatsapp=?, price_from=? WHERE id = ? AND owner_id = ?`, [...args, id, user.id]);
    if (!res.rowsAffected) return { ok: false, error: 'Listing not found' };
  } else {
    await q(`INSERT INTO mentors (name, mentor, category, description, location, phone, whatsapp, price_from, id, owner_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [...args, randomUUID(), user.id]);
  }
  revalidatePath('/', 'layout');
  return { ok: true };
}

export async function deleteMentor(id: string) {
  const user = await requireUser();
  await q('DELETE FROM mentors WHERE id = ? AND owner_id = ?', [id, user.id]);
  revalidatePath('/', 'layout');
}
