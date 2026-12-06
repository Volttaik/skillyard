import type { Metadata } from 'next';
import { CourseView } from '@/components/views/CourseView';
import { getUser } from '@/lib/auth';
import { getCourse, listCourses, listMentors, ownedIds } from '@/lib/queries';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getCourse((await params).id);
  return { title: course ? `${course.title} — Skillyard` : 'Course — Skillyard', description: course?.summary };
}

export default async function CoursePage({ params }: Props) {
  const { id } = await params;
  const user = await getUser();
  const [course, courses, mentors, owned] = await Promise.all([getCourse(id), listCourses(), listMentors(), ownedIds(user?.id)]);
  const visible = course && (course.status === 'Published' || course.ownerId === user?.id) ? course : null;
  return <CourseView course={visible} courses={courses} mentors={mentors} owned={owned} />;
}
