import type { Metadata } from 'next';
import { DashboardView, TABS } from '@/components/views/DashboardView';
import { requirePageUser } from '@/lib/guard';
import { listCourses, listMyCourses, listMyMentors, listPurchases } from '@/lib/queries';

export const metadata: Metadata = { title: 'Dashboard — Skillyard' };
export const dynamic = 'force-dynamic';

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const user = await requirePageUser('/dashboard');
  const { tab } = await searchParams;
  const [purchases, catalog, courses, mentors] = await Promise.all([listPurchases(user.id), listCourses(), listMyCourses(user.id), listMyMentors(user.id)]);
  const active = (TABS as readonly string[]).includes(tab ?? '') ? (tab as (typeof TABS)[number]) : 'learning';
  return <DashboardView tab={active} firstName={user.name.split(' ')[0]} purchases={purchases} catalog={[...catalog, ...courses]} courses={courses} mentors={mentors} />;
}
