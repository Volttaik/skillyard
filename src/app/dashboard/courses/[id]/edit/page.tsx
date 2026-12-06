import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from '@gravity-ui/icons';
import { CourseForm } from '@/components/CourseForm';
import { requirePageUser } from '@/lib/guard';
import { getCourse } from '@/lib/queries';

export const metadata: Metadata = { title: 'Edit course — Skillyard' };

export default async function EditCoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requirePageUser(`/dashboard/courses/${id}/edit`);
  const course = await getCourse(id);
  const mine = course && course.ownerId === user.id ? course : null;
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <Link href="/dashboard?tab=teaching" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Teaching</Link>
      <h1 className="mb-8 mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">Edit course</h1>
      {mine ? <CourseForm existing={mine} /> : <p className="text-muted-foreground">This course doesn&apos;t exist or isn&apos;t yours.</p>}
    </div>
  );
}
