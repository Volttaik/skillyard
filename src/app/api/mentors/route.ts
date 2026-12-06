import { listMentors } from '@/lib/queries';

export async function GET() {
  const mentors = await listMentors();
  return Response.json(mentors.map(({ ownerId: _o, ...m }) => m));
}
