import { listCourses } from '@/lib/queries';

/** Public JSON feed of published courses. */
export async function GET() {
  const courses = await listCourses();
  return Response.json(courses.map(({ ownerId: _o, views: _v, ...c }) => c));
}
