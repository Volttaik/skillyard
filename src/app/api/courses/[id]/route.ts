import { getCourse } from '@/lib/queries';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const course = await getCourse((await params).id);
  if (!course || course.status !== 'Published') return Response.json({ error: 'Not found' }, { status: 404 });
  const { ownerId: _o, views: _v, ...c } = course;
  return Response.json(c);
}
