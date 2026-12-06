'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Pencil, Plus, TrashBin as Trash2 } from '@gravity-ui/icons';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Field } from '@/components/CourseForm';
import { CATEGORIES, getCategory, type Mentor } from '@/lib/data';
import { deleteMentor, saveMentor } from '@/app/actions';

const schema = z.object({
  name: z.string().trim().min(3, { error: 'Enter the session name' }),
  mentor: z.string().trim().min(2, { error: 'Enter the mentor name' }),
  category: z.string().min(1, { error: 'Pick a category' }),
  description: z.string().trim().min(15, { error: 'Describe the session (15+ characters)' }),
  location: z.string().trim().min(2, { error: 'Enter a location' }),
  phone: z.string().trim().regex(/^\+?[\d\s-]{10,16}$/, { error: 'Enter a valid phone number' }),
  whatsapp: z.string().trim().regex(/^(\d{10,15})?$/, { error: 'Digits only, e.g. 2348031234567' }).optional(),
  priceFrom: z.string().regex(/^\d*$/, { error: 'Numbers only' }).optional(),
});
type Values = z.infer<typeof schema>;

export function MentorsManager({ mentors: services }: { mentors: Mentor[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<Mentor | 'new' | null>(null);
  const [deleting, setDeleting] = useState<Mentor | null>(null);
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-muted-foreground">Mentorship listings appear in the Mentors directory.</p>
        <button onClick={() => setEditing('new')} className="inline-flex items-center gap-2 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          <Plus className="h-4 w-4" /> Add mentorship
        </button>
      </div>
      {services.length === 0 ? (
        <p className="rounded-[5px] border border-dashed p-10 text-center text-muted-foreground">No mentorship listings yet.</p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {services.map(s => (
            <div key={s.id} className="flex items-start justify-between gap-4 rounded-[5px] bg-card p-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-primary">{getCategory(s.category).name}</p>
                <p className="font-semibold">{s.name}</p>
                <p className="text-sm text-muted-foreground">{s.location}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditing(s)} className="grid h-9 w-9 place-items-center rounded-[5px] bg-secondary" aria-label="Edit"><Pencil className="h-4 w-4" /></button>
                <button onClick={() => setDeleting(s)} className="grid h-9 w-9 place-items-center rounded-[5px] bg-secondary text-destructive" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      <Dialog open={!!editing} onOpenChange={o => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editing === 'new' ? 'Add mentorship' : 'Edit mentorship'}</DialogTitle></DialogHeader>
          {editing && <ServiceForm existing={editing === 'new' ? undefined : editing} onDone={() => setEditing(null)} />}
        </DialogContent>
      </Dialog>
      <AlertDialog open={!!deleting} onOpenChange={o => !o && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this listing?</AlertDialogTitle>
            <AlertDialogDescription>"{deleting?.name}" will be removed from the Mentors directory.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={async () => { if (deleting) { await deleteMentor(deleting.id); toast.success('Listing deleted'); router.refresh(); } }}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function ServiceForm({ existing, onDone }: { existing?: Mentor; onDone: () => void }) {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: existing
      ? { ...existing, whatsapp: existing.whatsapp ?? '', priceFrom: existing.priceFrom ? String(existing.priceFrom) : '' }
      : { name: '', mentor: '', category: '', description: '', location: '', phone: '', whatsapp: '', priceFrom: '' },
  });
  const err = form.formState.errors;
  const category = form.watch('category');
  const router = useRouter();
  const [saving, start] = useTransition();
  const submit = (v: Values) => start(async () => {
    const res = await saveMentor(existing?.id ?? null, v);
    if (!res.ok) {
      Object.entries(res.fieldErrors ?? {}).forEach(([k, m]) => form.setError(k as keyof Values, { message: m }));
      toast.error(res.error);
      return;
    }
    toast.success(existing ? 'Listing updated' : 'Mentorship listed');
    router.refresh();
    onDone();
  });
  return (
    <form onSubmit={form.handleSubmit(submit)} className="space-y-4">
      <Field label="Session name" error={err.name?.message}><Input {...form.register('name')} /></Field>
      <Field label="Mentor name" error={err.mentor?.message}><Input {...form.register('mentor')} /></Field>
      <Field label="Category" error={err.category?.message}>
        <Select value={category || undefined} onValueChange={val => form.setValue('category', val, { shouldValidate: true })}>
          <SelectTrigger><SelectValue placeholder="Choose a category" /></SelectTrigger>
          <SelectContent>{CATEGORIES.map(c => <SelectItem key={c.slug} value={c.slug}>{c.name}</SelectItem>)}</SelectContent>
        </Select>
      </Field>
      <Field label="Description" error={err.description?.message}><Textarea rows={4} {...form.register('description')} /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Location" error={err.location?.message}><Input {...form.register('location')} /></Field>
        <Field label="Phone" error={err.phone?.message}><Input {...form.register('phone')} /></Field>
        <Field label="WhatsApp" hint="Optional" error={err.whatsapp?.message}><Input {...form.register('whatsapp')} /></Field>
        <Field label="Price per session (₦)" hint="Optional" error={err.priceFrom?.message}><Input inputMode="numeric" {...form.register('priceFrom')} /></Field>
      </div>
      <button disabled={saving} className="w-full rounded-[5px] bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-60">{saving ? 'Saving…' : existing ? 'Save changes' : 'List mentorship'}</button>
    </form>
  );
}
