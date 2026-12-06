import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CoursesView } from '@/components/views/CoursesView';
import { getUser } from '@/lib/auth';
import { listCourses, ownedIds } from '@/lib/queries';

export const metadata: Metadata = { title: 'All courses — Skillyard' };
export const dynamic = 'force-dynamic';

export default async function CoursesPage() {
  const user = await getUser();
  const [courses, owned] = await Promise.all([listCourses(), ownedIds(user?.id)]);
  return <Suspense><CoursesView courses={courses} owned={owned} /></Suspense>;
}
