import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginView } from '@/components/views/LoginView';
import { getUser } from '@/lib/auth';

export const metadata: Metadata = { title: 'Log in — Skillyard' };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const safeNext = next?.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';
  if (await getUser()) redirect(safeNext);
  return <LoginView next={safeNext} />;
}
