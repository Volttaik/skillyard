'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Lock, ArrowsRotateRight as Loader2, CreditCard, Check } from '@gravity-ui/icons';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { CourseVisual } from '@/components/CourseVisual';
import { naira, type Course } from '@/lib/data';
import { buyCourse } from '@/app/actions';
import { cn } from '@/lib/utils';

const METHODS = [
  { id: 'card', label: 'Debit card', note: 'Visa, Mastercard, Verve' },
  { id: 'transfer', label: 'Bank transfer', note: 'Pay from any Nigerian bank' },
  { id: 'ussd', label: 'USSD', note: 'No internet needed' },
];

export function CheckoutView({ course, isOwned }: { course: Course | null; isOwned: boolean }) {
  const [method, setMethod] = useState('card');
  const [processing, start] = useTransition();
  const router = useRouter();

  if (!course) return <p className="px-4 py-24 text-center text-muted-foreground">Course not found.</p>;
  if (isOwned) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="text-2xl font-extrabold tracking-tight">You already own this course</p>
        <Link href="/dashboard" className="mt-6 inline-block rounded-[5px] bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Go to my learning</Link>
      </div>
    );
  }

  // Payment gateway hook-in point: start a Paystack/Flutterwave checkout here and record the purchase on its confirmation.
  const pay = () => start(async () => {
    const res = await buyCourse(course.id);
    if (!res.ok) { toast.error(res.error); return; }
    toast.success('Payment successful — welcome to the course!');
    router.push('/dashboard');
    router.refresh();
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <Link href={`/courses/${course.id}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back to course</Link>
      <h1 className="mb-8 mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">Checkout</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-3">
          <p className="text-sm font-semibold text-primary">Payment method</p>
          {METHODS.map(m => (
            <button key={m.id} type="button" onClick={() => setMethod(m.id)}
              className={cn('flex w-full items-center gap-4 rounded-[5px] border p-5 text-left transition-colors', method === m.id ? 'border-primary bg-accent' : 'bg-card hover:border-primary/40')}>
              <span className={cn('grid h-5 w-5 shrink-0 place-items-center rounded-[5px] border-2', method === m.id ? 'border-primary bg-primary' : 'border-muted-foreground')}>
                {method === m.id && <Check className="h-3 w-3 text-primary-foreground" />}
              </span>
              <CreditCard className="h-5 w-5 text-primary" />
              <div><p className="font-bold tracking-tight">{m.label}</p><p className="text-sm text-muted-foreground">{m.note}</p></div>
            </button>
          ))}
        </div>
        <aside className="h-fit space-y-5 rounded-[5px] bg-card p-5 lg:sticky lg:top-24">
          <div className="flex gap-3">
            <div className="h-16 w-20 shrink-0 overflow-hidden rounded-[5px]"><CourseVisual category={course.category} image={course.images?.[0]} seed={course.id} /></div>
            <div className="min-w-0"><p className="text-xs text-muted-foreground">{course.instructor}</p><p className="line-clamp-2 font-semibold">{course.title}</p></div>
          </div>
          <dl className="space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Course price</dt><dd className="font-medium">{naira(course.price)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Access</dt><dd className="font-medium">Lifetime</dd></div>
          </dl>
          <div className="flex items-baseline justify-between border-t pt-4">
            <span className="font-semibold">Total</span>
            <span className="text-2xl font-extrabold tracking-tight">{naira(course.price)}</span>
          </div>
          <button onClick={pay} disabled={processing}
            className="flex w-full items-center justify-center gap-2 rounded-[5px] bg-primary py-3 font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60">
            {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />} Pay {naira(course.price)}
          </button>
          <p className="text-center text-xs text-muted-foreground">Secure one-time payment. Start learning right after.</p>
        </aside>
      </div>
    </div>
  );
}
