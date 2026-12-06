'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check, StarFill, Clock, Persons, PlayFill, CircleCheckFill } from '@gravity-ui/icons';
import { useEffect } from 'react';
import { CourseVisual } from '@/components/CourseVisual';
import { CourseCard, ContactButtons } from '@/components/Cards';
import { getCategory, naira, type Course, type Mentor } from '@/lib/data';
import { addView } from '@/app/actions';

export function CourseView({ course, courses, mentors, owned }: { course: Course | null; courses: Course[]; mentors: Mentor[]; owned: string[] }) {
  const router = useRouter();
  useEffect(() => { if (course) addView(course.id); }, [course]);

  if (!course) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">Course not found</h1>
        <p className="mt-2 text-muted-foreground">It may have been unpublished or removed.</p>
        <Link href="/courses" className="mt-6 inline-block rounded-[5px] bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Browse courses</Link>
      </div>
    );
  }
  const cat = getCategory(course.category);
  const isOwned = owned.includes(course.id);
  const related = courses.filter(c => c.category === course.category && c.id !== course.id);
  const mentorship = mentors.filter(m => m.mentor === course.instructor);
  const curriculum = (course.outcomes.length ? course.outcomes : ['Introduction', 'Core concepts', 'Hands-on project', 'Next steps'])
    .map((o, i) => ({ title: `Module ${i + 1}: ${o}`, lessons: Math.max(3, Math.round(course.lessons / Math.max(course.outcomes.length, 4))) }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
      <Link href="/courses" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All courses
      </Link>
      <div className="mt-4 aspect-[16/9] overflow-hidden rounded-[5px] md:aspect-[21/9]">
        <CourseVisual category={course.category} image={course.images?.[0]} seed={course.id} large />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link href={`/courses?category=${cat.slug}`} className="rounded-[5px] bg-secondary px-3 py-1">{cat.name}</Link>
            <span className="rounded-[5px] bg-secondary px-3 py-1">{course.level}</span>
            {course.featured && <span className="rounded-[5px] bg-accent px-3 py-1 font-semibold text-accent-foreground">Bestseller</span>}
          </div>
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.02] tracking-tight md:text-4xl">{course.title}</h1>
          <p className="mt-3 text-lg font-semibold text-primary">by {course.instructor}</p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><StarFill className="h-4 w-4 text-[hsl(42_95%_55%)]" />{course.rating.toFixed(1)} rating</span>
            <span className="inline-flex items-center gap-1.5"><Persons className="h-4 w-4" />{course.students.toLocaleString()} students</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{course.duration}</span>
            <span className="inline-flex items-center gap-1.5"><PlayFill className="h-4 w-4" />{course.lessons} lessons</span>
          </div>
          <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-muted-foreground">{course.description}</p>

          {course.outcomes.length > 0 && (
            <section className="mt-8 rounded-[5px] bg-card p-5">
              <h2 className="text-lg font-bold tracking-tight">What you'll learn</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {course.outcomes.map(o => <li key={o} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{o}</li>)}
              </ul>
            </section>
          )}
          <section className="mt-8">
            <h2 className="text-lg font-bold tracking-tight">Curriculum</h2>
            <div className="mt-3 divide-y overflow-hidden rounded-[5px] bg-card">
              {curriculum.map(m => (
                <div key={m.title} className="flex items-center justify-between p-4 text-sm">
                  <span className="font-medium">{m.title}</span><span className="text-muted-foreground">{m.lessons} lessons</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-[5px] bg-card p-5 lg:sticky lg:top-24">
          {isOwned ? (
            <>
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary"><CircleCheckFill className="h-4 w-4" /> You own this course</p>
              <p className="mt-2 text-xl font-bold tracking-tight">Pick up where you left off</p>
              <Link href="/dashboard" className="mt-5 block w-full rounded-[5px] bg-primary py-3 text-center font-semibold text-primary-foreground">Go to my learning</Link>
            </>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">One-time payment</p>
              <p className="text-4xl font-extrabold tracking-tight">{naira(course.price)}</p>
              <button onClick={() => router.push(`/checkout/${course.id}`)}
                className="mt-5 w-full rounded-[5px] bg-primary py-3 font-semibold text-primary-foreground hover:opacity-90">Buy course</button>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                {['Lifetime access', 'Certificate of completion', 'Learn on phone or laptop', 'Projects with feedback'].map(p => (
                  <li key={p} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{p}</li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>

      {mentorship.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold tracking-tight">1:1 sessions with {course.instructor}</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {mentorship.map(m => (
              <div key={m.id} className="rounded-[5px] bg-card p-5">
                <p className="font-bold">{m.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{m.description}</p>
                <div className="mt-3"><ContactButtons phone={m.phone} whatsapp={m.whatsapp} email={m.email} label={m.name} /></div>
              </div>
            ))}
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold tracking-tight">More in {cat.name}</h2>
          <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {related.slice(0, 3).map((c, i) => <CourseCard key={c.id} course={c} index={i} owned={owned.includes(c.id)} />)}
          </div>
        </section>
      )}
    </div>
  );
}
