import type { Metadata } from 'next';
import { ProfileView } from '@/components/views/ProfileView';
import { requirePageUser } from '@/lib/guard';

export const metadata: Metadata = { title: 'Profile — Skillyard' };

export default async function ProfilePage() {
  const user = await requirePageUser('/profile');
  return <ProfileView user={{ name: user.name, email: user.email }} />;
}
