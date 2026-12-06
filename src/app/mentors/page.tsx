import { Suspense } from 'react';
import type { Metadata } from 'next';
import { MentorsView } from '@/components/views/MentorsView';
import { listMentors } from '@/lib/queries';

export const metadata: Metadata = { title: 'Mentors — Skillyard' };
export const dynamic = 'force-dynamic';

export default async function MentorsPage() {
  return <Suspense><MentorsView mentors={await listMentors()} /></Suspense>;
}
