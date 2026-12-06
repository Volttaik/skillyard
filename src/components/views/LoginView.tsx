'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { ArrowsRotateRight as Loader2 } from '@gravity-ui/icons';
import { login, signup } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/CourseForm';
import { Chip } from '@/components/Pill';
import { PageHero } from '@/components/PageHero';

export function LoginView({ next }: { next: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, start] = useTransition();
  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement>) => setValues(v => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    start(async () => {
      const res = mode === 'login' ? await login(values) : await signup(values);
      if (!res.ok) { setErrors(res.fieldErrors ?? {}); toast.error(res.error); return; }
      toast.success(mode === 'login' ? 'Welcome back!' : 'Account created — welcome to Skillyard');
      router.replace(next);
      router.refresh();
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-3 pb-12 pt-3 md:px-6 md:pt-6">
      <PageHero eyebrow="Your account" title={mode === 'login' ? 'Welcome back' : 'Join Skillyard'}
        image={<img src="/images/profile.jpg" alt="" />}>
        <div className="mt-4 flex gap-2">
          <Chip active={mode === 'login'} onClick={() => { setMode('login'); setErrors({}); }}>Log in</Chip>
          <Chip active={mode === 'signup'} onClick={() => { setMode('signup'); setErrors({}); }}>Sign up</Chip>
        </div>
        <form onSubmit={submit} className="mt-5 space-y-4">
          {mode === 'signup' && <Field label="Full name" error={errors.name}><Input value={values.name} onChange={set('name')} autoComplete="name" /></Field>}
          <Field label="Email" error={errors.email}><Input type="email" value={values.email} onChange={set('email')} autoComplete="email" /></Field>
          <Field label="Password" hint={mode === 'signup' ? 'At least 8 characters' : undefined} error={errors.password}>
            <Input type="password" value={values.password} onChange={set('password')} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
          </Field>
          <button disabled={pending} className="flex w-full items-center justify-center gap-2 rounded-[5px] bg-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60">
            {pending && <Loader2 className="h-4 w-4 animate-spin" />}{mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>
      </PageHero>
    </div>
  );
}
