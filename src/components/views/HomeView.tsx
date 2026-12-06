'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Magnifier } from '@gravity-ui/icons';
import { useState } from 'react';
import { PillLink, SectionHead } from '@/components/Pill';
import { CategoryMarquee, MentorAccordion } from '@/components/Showcase';
import { CardRoad } from '@/components/Road';
import { CourseCard } from '@/components/Cards';
import type { Course, Mentor } from '@/lib/data';

const EASE = [0.22, 1, 0.36, 1] as const;

export function HomeView({ courses, mentors, owned }: { courses: Course[]; mentors: Mentor[]; owned: string[] }) {
  return (
    <div>
      <Hero />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SearchBlock />
        <Stats />
        <section className="mt-16">
          <SectionHead eyebrow="Browse by skill" title="Pick your track" />
          <CategoryMarquee />
        </section>
        <Featured courses={courses} owned={owned} />
      </div>
      <RoadSection courses={courses} />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <MentorsPreview mentors={mentors} />
        <TeachBand />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="px-2 pt-2 md:px-4 md:pt-4">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[5px] bg-primary">
        <motion.img
          src="/images/hero-campus.jpg"
          alt="Students walking across a sunny campus"
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div className="relative flex min-h-[540px] flex-col justify-end p-3 md:min-h-[600px] md:p-5">
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
            className="w-full max-w-xl rounded-[5px] bg-background p-5 md:p-7">
            <p className="text-[13px] font-semibold text-primary">Skillyard · The campus course hub</p>
            <h1 className="mt-2 text-[2.6rem] font-extrabold leading-[0.95] tracking-[-0.045em] md:text-6xl">
              {['Learn.', 'Build.', 'Get paid.'].map((w, i) => (
                <span key={w} className="block overflow-hidden">
                  <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.8 + i * 0.12, ease: EASE }}>
                    {i === 2 ? <span className="text-primary">{w}</span> : w}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.6 }}
              className="mt-4 max-w-sm text-sm leading-snug text-muted-foreground">
              Practical courses in web development, affiliate marketing, writing and more — taught by people already doing it, priced for students.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 0.5 }} className="mt-5 flex flex-wrap gap-2">
              <PillLink href="/courses" variant="primary">Browse courses</PillLink>
              <PillLink href="/teach" variant="light">Teach a course</PillLink>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SearchBlock() {
  const [q, setQ] = useState('');
  const router = useRouter();
  return (
    <section className="mt-12 grid gap-4 md:grid-cols-[1fr_1.4fr] md:items-center">
      <div>
        <p className="text-[13px] font-semibold text-primary">Find a course</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">What do you want to learn?</h2>
      </div>
      <form onSubmit={e => { e.preventDefault(); router.push(q ? `/courses?q=${encodeURIComponent(q)}` : '/courses'); }}
        className="flex h-11 items-center gap-2 rounded-[5px] bg-card pl-4 pr-1">
        <Magnifier className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="React, copywriting, affiliate marketing…"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
        <button className="h-9 rounded-[5px] bg-primary px-4 text-[13px] font-semibold text-primary-foreground">Search</button>
      </form>
    </section>
  );
}

function Stats() {
  const items = [['15,000+', 'Students learning'], ['120+', 'Practical courses'], ['4.8★', 'Average rating'], ['30+', 'Campuses']];
  return (
    <section className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-4">
      {items.map(([n, l], i) => (
        <div key={l} className={i === 0 ? 'rounded-[5px] bg-primary p-5 text-primary-foreground' : 'rounded-[5px] bg-card p-5'}>
          <p className="text-3xl font-extrabold tracking-tight">{n}</p>
          <p className={i === 0 ? 'text-sm opacity-80' : 'text-sm text-muted-foreground'}>{l}</p>
        </div>
      ))}
    </section>
  );
}

function Featured({ courses, owned }: { courses: Course[]; owned: string[] }) {
  return (
    <section className="mt-20">
      <SectionHead eyebrow="Bestsellers" title={<>Courses students<br />can't stop taking</>}
        action={<PillLink href="/courses" variant="light">See all courses</PillLink>} />
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {courses.filter(c => c.featured).slice(0, 3).map((c, i) => <CourseCard key={c.id} course={c} index={i} owned={owned.includes(c.id)} />)}
      </div>
    </section>
  );
}

function RoadSection({ courses }: { courses: Course[] }) {
  return (
    <section className="mt-20">
      <div className="px-4 text-center">
        <p className="text-[13px] font-semibold text-primary">Trending on campus</p>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight md:text-5xl">What everyone's learning</h2>
        <p className="mt-2 text-xs text-muted-foreground">Swipe or drag to move · tap a card to open</p>
      </div>
      <CardRoad ads={courses} />
    </section>
  );
}

function MentorsPreview({ mentors }: { mentors: Mentor[] }) {
  return (
    <section className="mt-20">
      <SectionHead eyebrow="Mentorship" title={<>Get unstuck,<br />one-on-one</>}
        aside="Book code reviews, portfolio feedback and career guidance from instructors."
        action={<PillLink href="/mentors" variant="light">Find a mentor</PillLink>} />
      <MentorAccordion mentors={mentors} />
    </section>
  );
}

function TeachBand() {
  return (
    <section className="mb-8 mt-20 text-center">
      <p className="text-[13px] font-semibold text-primary">For instructors</p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-4xl">Know something worth teaching?</h2>
      <p className="mt-2 text-sm text-muted-foreground">Publish a course, set your price and earn from every student who enrolls.</p>
      <div className="mt-6 flex justify-center"><PillLink href="/dashboard/courses/new" variant="primary">Create a course</PillLink></div>
    </section>
  );
}
