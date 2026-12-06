import { HomeView } from '@/components/views/HomeView';
import { getUser } from '@/lib/auth';
import { listCourses, listMentors, ownedIds } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const user = await getUser();
  const [courses, mentors, owned] = await Promise.all([listCourses(), listMentors(), ownedIds(user?.id)]);
  return <HomeView courses={courses} mentors={mentors} owned={owned} />;
}
