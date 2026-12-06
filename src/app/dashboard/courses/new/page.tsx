import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from '@gravity-ui/icons';
import { CourseForm } from '@/components/CourseForm';
import { requirePageUser } from '@/lib/guard';

export const metadata: Metadata = { title: 'Create a course — Skillyard' };

export default async function NewCoursePage() {
  await requirePageUser('/dashboard/courses/new');
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <Link href="/dashboard?tab=teaching" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Teaching</Link>
      <h1 className="mb-8 mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">Create a course</h1>
      <CourseForm />
    </div>
  );
}
