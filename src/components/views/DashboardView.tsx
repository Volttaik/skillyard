'use client';

import { PageHero } from '@/components/PageHero';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, Books, GraduationCap, PersonSpeaker, Pencil, TrashBin, Wallet } from '@gravity-ui/icons';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Progress } from '@/components/ui/progress';
import { CourseVisual } from '@/components/CourseVisual';
import { Chip, PillLink } from '@/components/Pill';
import { MentorsManager } from '@/components/MentorsManager';
import { getCategory, naira, type Course, type Mentor } from '@/lib/data';
import { deleteCourse, setCourseStatus, setProgress } from '@/app/actions';

type MyCourse = Course & { status: 'Draft' | 'Published'; views: number };
type Purchase = { courseId: string; title: string; price: number; progress: number; purchasedAt: string };
type Props = { tab: typeof TABS[number]; firstName: string; purchases: Purchase[]; catalog: Course[]; courses: MyCourse[]; mentors: Mentor[] };
import { cn } from '@/lib/utils';

export const TABS = ['learning', 'teaching', 'mentorship'] as const;

export function DashboardView({ tab, firstName, purchases, catalog, courses, mentors }: Props) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-7xl px-3 pb-8 pt-3 md:px-6 md:pt-6">
      <PageHero eyebrow="Your dashboard" title={`Hi, ${firstName}`}
        image={<img src="/images/dashboard.jpg" alt="" />}>
        <div className="mt-5 flex flex-wrap gap-2"><PillLink href="/courses" variant="primary">Browse courses</PillLink><PillLink href="/dashboard/courses/new" variant="light">Create a course</PillLink></div>
      </PageHero>
      <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto">
        <Chip active={tab === 'learning'} onClick={() => router.replace('/dashboard')}><Books className="h-4 w-4" /> My learning</Chip>
        <Chip active={tab === 'teaching'} onClick={() => router.replace('/dashboard?tab=teaching')}><GraduationCap className="h-4 w-4" /> Teaching</Chip>
        <Chip active={tab === 'mentorship'} onClick={() => router.replace('/dashboard?tab=mentorship')}><PersonSpeaker className="h-4 w-4" /> Mentorship</Chip>
      </div>
      <div className="mt-8">
        {tab === 'learning' && <Learning purchases={purchases} catalog={catalog} />}
        {tab === 'teaching' && <Teaching courses={courses} />}
        {tab === 'mentorship' && <MentorsManager mentors={mentors} />}
      </div>
    </div>
  );
}

function Learning({ purchases, catalog }: { purchases: Purchase[]; catalog: Course[] }) {
  if (!purchases.length) {
    return (
      <div className="rounded-[5px] border border-dashed p-10 text-center">
        <p className="text-xl font-bold tracking-tight">You haven't bought a course yet</p>
        <p className="mt-2 text-muted-foreground">Find something worth learning this semester.</p>
        <div className="mt-6 flex justify-center"><PillLink href="/courses" variant="primary">Browse courses</PillLink></div>
      </div>
    );
  }
  return <div className="grid gap-3 md:grid-cols-2">{purchases.map(p => <LearningRow key={p.courseId} p={p} course={catalog.find(c => c.id === p.courseId)} />)}</div>;
}

function LearningRow({ p, course }: { p: Purchase; course?: Course }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [progress, setLocal] = useState(p.progress);
  return (
    <div className="flex gap-4 rounded-[5px] bg-card p-3">
      <Link href={`/courses/${p.courseId}`} className="aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-[5px]">
        <CourseVisual category={course?.category ?? 'other'} image={course?.images?.[0]} seed={p.courseId} />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{p.title}</p>
        <p className="text-xs text-muted-foreground">{course?.instructor} · bought for {naira(p.price)}</p>
        <div className="mt-3 flex items-center gap-2"><Progress value={progress} className="h-2" /><span className="w-10 text-right text-xs font-semibold">{progress}%</span></div>
        <button onClick={() => {
            const next = Math.min(100, progress + 10);
            setLocal(next);
            start(async () => {
              try { await setProgress(p.courseId, next); router.refresh(); if (next >= 100) toast.success('Course completed! 🎓'); }
              catch { setLocal(progress); toast.error('Could not save your progress'); }
            });
          }}
          disabled={progress >= 100 || pending}
          className="mt-3 rounded-[5px] bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground disabled:bg-secondary disabled:text-muted-foreground">
          {progress >= 100 ? 'Completed' : progress ? 'Continue lesson' : 'Start course'}
        </button>
      </div>
    </div>
  );
}

function Teaching({ courses }: { courses: MyCourse[] }) {
  const stats = [
    { label: 'Courses', value: courses.length, icon: GraduationCap },
    { label: 'Published', value: courses.filter(c => c.status === 'Published').length, icon: Books },
    { label: 'Page views', value: courses.reduce((n, c) => n + c.views, 0), icon: Eye },
    { label: 'Avg. price', value: courses.length ? naira(Math.round(courses.reduce((n, c) => n + c.price, 0) / courses.length)) : '—', icon: Wallet },
  ];
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={cn('rounded-[5px] p-5', i === 0 ? 'bg-primary text-primary-foreground' : 'bg-card')}>
            <s.icon className={cn('h-5 w-5', i === 0 ? '' : 'text-primary')} />
            <p className="mt-6 text-3xl font-extrabold tracking-tight">{s.value}</p>
            <p className={cn('text-sm', i === 0 ? 'opacity-80' : 'text-muted-foreground')}>{s.label}</p>
          </div>
        ))}
      </div>
      {courses.length === 0 ? (
        <div className="rounded-[5px] border border-dashed p-10 text-center">
          <p className="text-xl font-bold tracking-tight">Create your first course</p>
          <p className="mt-2 text-muted-foreground">Add your lessons, set a price and publish to the catalogue.</p>
          <div className="mt-6 flex justify-center"><PillLink href="/dashboard/courses/new" variant="primary">Get started</PillLink></div>
        </div>
      ) : (
        <div className="space-y-3">{courses.map(c => <CourseRow key={c.id} course={c} />)}</div>
      )}
    </div>
  );
}

function CourseRow({ course }: { course: MyCourse }) {
  const [confirm, setConfirm] = useState(false);
  const router = useRouter();
  const [pending, start] = useTransition();
  const live = course.status === 'Published';
  return (
    <div className="flex flex-col gap-4 rounded-[5px] bg-card p-3 sm:flex-row sm:items-center">
      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[5px] sm:w-32">
        <CourseVisual category={course.category} image={course.images?.[0]} seed={course.id} />
      </div>
      <div className="min-w-0 flex-1">
        <span className={cn('rounded-[5px] px-2.5 py-0.5 text-xs font-semibold', live ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground')}>{course.status}</span>
        <p className="mt-2 truncate font-semibold">{course.title}</p>
        <p className="text-sm text-muted-foreground">{getCategory(course.category).name} · {naira(course.price)} · {course.views} views</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button disabled={pending} onClick={() => start(async () => { await setCourseStatus(course.id, live ? 'Draft' : 'Published'); toast.success(live ? 'Moved to drafts' : 'Course published'); router.refresh(); })}
          className="rounded-[5px] bg-secondary px-4 py-2 text-sm disabled:opacity-60">{live ? 'Unpublish' : 'Publish'}</button>
        {live && <Link href={`/courses/${course.id}`} className="rounded-[5px] bg-secondary px-4 py-2 text-sm">View</Link>}
        <Link href={`/dashboard/courses/${course.id}/edit`} className="grid h-9 w-9 place-items-center rounded-[5px] bg-secondary" aria-label="Edit"><Pencil className="h-4 w-4" /></Link>
        <button onClick={() => setConfirm(true)} className="grid h-9 w-9 place-items-center rounded-[5px] bg-secondary text-destructive" aria-label="Delete"><TrashBin className="h-4 w-4" /></button>
      </div>
      <AlertDialog open={confirm} onOpenChange={setConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this course?</AlertDialogTitle>
            <AlertDialogDescription>"{course.title}" will be removed from Skillyard. This can't be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={async () => { await deleteCourse(course.id); toast.success('Course deleted'); router.refresh(); }}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
