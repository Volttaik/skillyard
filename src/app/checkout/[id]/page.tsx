import type { Metadata } from 'next';
import { CheckoutView } from '@/components/views/CheckoutView';
import { requirePageUser } from '@/lib/guard';
import { getCourse, ownedIds } from '@/lib/queries';

export const metadata: Metadata = { title: 'Checkout — Skillyard' };

export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requirePageUser(`/checkout/${id}`);
  const [course, owned] = await Promise.all([getCourse(id), ownedIds(user.id)]);
  return <CheckoutView course={course?.status === 'Published' ? course : null} isOwned={owned.includes(id)} />;
}
