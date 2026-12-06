import type { Metadata } from 'next';
import { TeachView } from '@/components/views/TeachView';

export const metadata: Metadata = { title: 'Teach on Skillyard' };

export default function TeachPage() {
  return <TeachView />;
}
