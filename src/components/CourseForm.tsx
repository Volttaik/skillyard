'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { Picture as ImagePlus, ArrowsRotateRight as Loader2, Xmark as X } from '@gravity-ui/icons';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CourseCard } from './Cards';
import { CATEGORIES, LEVELS, type Course } from '@/lib/data';
import { saveCourse } from '@/app/actions';
import { fileToDataUrl } from '@/lib/image';

const schema = z.object({
  title: z.string().trim().min(5, { error: 'Give your course a title of at least 5 characters' }).max(80),
  instructor: z.string().trim().min(2, { error: 'Enter the instructor name' }),
  category: z.string().min(1, { error: 'Pick a category' }),
  level: z.string().min(1, { error: 'Pick a level' }),
  summary: z.string().trim().min(10, { error: 'Write a short summary (10+ characters)' }).max(160),
  description: z.string().trim().min(30, { error: 'Describe the course in at least 30 characters' }),
  outcomes: z.string().optional(),
  duration: z.string().trim().min(2, { error: 'e.g. 6 weeks' }),
  lessons: z.string().regex(/^\d+$/, { error: 'Whole number' }),
  price: z.string().regex(/^\d+$/, { error: 'Price in Naira, numbers only' }),
});
type Values = z.infer<typeof schema>;

export function CourseForm({ existing }: { existing?: Course }) {
  const router = useRouter();
  const [isUploading, setUploading] = useState(false);
  const [saving, start] = useTransition();
  const [images, setImages] = useState<string[]>(existing?.images ?? []);
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: existing
      ? { ...existing, outcomes: existing.outcomes.join('\n'), lessons: String(existing.lessons), price: String(existing.price) }
      : { title: '', instructor: '', category: '', level: 'Beginner', summary: '', description: '', outcomes: '', duration: '', lessons: '', price: '' },
  });
  const v = form.watch();
  const err = form.formState.errors;

  const onFiles = async (files: FileList | null) => {
    if (!files) return;
    setUploading(true);
    for (const f of Array.from(files).slice(0, 5 - images.length)) {
      try {
        const url = await fileToDataUrl(f);
        setImages(prev => [...prev, url]);
      } catch {
        toast.error(`Couldn't read ${f.name}`);
      }
    }
    setUploading(false);
  };

  const onSubmit = (values: Values) => start(async () => {
    const res = await saveCourse(existing?.id ?? null, {
      ...values,
      outcomes: (values.outcomes ?? '').split('\n').map(s => s.trim()).filter(Boolean),
      images,
    });
    if (!res.ok) {
      Object.entries(res.fieldErrors ?? {}).forEach(([k, m]) => form.setError(k as keyof Values, { message: m }));
      toast.error(res.error);
      return;
    }
    toast.success(existing ? 'Course updated' : 'Course published');
    router.push('/dashboard?tab=teaching');
    router.refresh();
  });

  const preview = {
    id: existing?.id ?? 'preview', title: v.title || 'Your course title', instructor: v.instructor || 'Instructor name',
    category: v.category || 'other', summary: v.summary || 'A short summary of your course appears here.',
    description: '', outcomes: [], level: v.level || 'Beginner', duration: v.duration || '— weeks', lessons: Number(v.lessons) || 0,
    price: Number(v.price) || 0, rating: 5, students: 0, images,
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div className="space-y-8">
        <Section title="The course">
          <Field label="Title" error={err.title?.message}><Input {...form.register('title')} placeholder="e.g. Web Development for Beginners" /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Instructor" error={err.instructor?.message}><Input {...form.register('instructor')} /></Field>
            <Field label="Category" error={err.category?.message}>
              <Select value={v.category || undefined} onValueChange={val => form.setValue('category', val, { shouldValidate: true })}>
                <SelectTrigger><SelectValue placeholder="Choose a category" /></SelectTrigger>
                <SelectContent>{CATEGORIES.map(c => <SelectItem key={c.slug} value={c.slug}>{c.name}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
          </div>
          <Field label="Short summary" hint="Shown on the course card" error={err.summary?.message}><Input {...form.register('summary')} /></Field>
          <Field label="Full description" error={err.description?.message}><Textarea rows={6} {...form.register('description')} /></Field>
          <Field label="What students will learn" hint="One per line"><Textarea rows={4} {...form.register('outcomes')} placeholder={'Build a website\nDeploy online'} /></Field>
        </Section>

        <Section title="Details & pricing">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Level" error={err.level?.message}>
              <Select value={v.level || undefined} onValueChange={val => form.setValue('level', val, { shouldValidate: true })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{LEVELS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Duration" error={err.duration?.message}><Input {...form.register('duration')} placeholder="6 weeks" /></Field>
            <Field label="Number of lessons" error={err.lessons?.message}><Input inputMode="numeric" {...form.register('lessons')} /></Field>
            <Field label="Price (₦)" error={err.price?.message}><Input inputMode="numeric" {...form.register('price')} placeholder="20000" /></Field>
          </div>
        </Section>

        <Section title="Cover images">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {images.map(src => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-[5px]">
                <img src={src} alt="" className="h-full w-full object-cover" />
                <button type="button" onClick={() => setImages(images.filter(i => i !== src))}
                  className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-[5px] bg-black text-white" aria-label="Remove"><X className="h-3 w-3" /></button>
              </div>
            ))}
            {images.length < 5 && (
              <label className="grid aspect-square cursor-pointer place-items-center rounded-[5px] border border-dashed text-muted-foreground hover:border-primary hover:text-primary">
                {isUploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-6 w-6" />}
                <input type="file" accept="image/*" multiple hidden disabled={isUploading} onChange={e => onFiles(e.target.files)} />
              </label>
            )}
          </div>
          <p className="text-xs text-muted-foreground">Up to 5 images. The first is your cover. Without one we'll design a cover for your category.</p>
        </Section>
      </div>

      <aside className="h-fit space-y-4 lg:sticky lg:top-24">
        <p className="text-sm font-semibold text-primary">Live preview</p>
        <div className="pointer-events-none rounded-[5px] bg-card p-4"><CourseCard course={preview} /></div>
        <button disabled={isUploading || saving}
          className="w-full rounded-[5px] bg-primary py-3 font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50">
          {saving ? 'Saving…' : existing ? 'Save changes' : 'Publish course'}
        </button>
      </aside>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 rounded-[5px] bg-card p-5">
      <h2 className="text-lg font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label>{label} {hint && <span className="font-normal text-muted-foreground">· {hint}</span>}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
