'use client';

import { PageHero } from '@/components/PageHero';
import { PillLink } from '@/components/Pill';

export function TeachView() {
  return (
    <div className="mx-auto max-w-7xl px-3 pt-3 md:px-6 md:pt-6">
      <PageHero eyebrow="Teach on Skillyard" title="Turn your skills into a course."
        image={<img src="/images/teach.jpg" alt="" />}>
        <p className="mt-4 max-w-md text-sm text-muted-foreground">Publish a course on web development, marketing, writing or anything you're good at, and earn every time a student enrolls.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <PillLink href="/dashboard/courses/new" variant="primary">Create a course</PillLink>
          <PillLink href="/dashboard?tab=teaching" variant="light">Instructor dashboard</PillLink>
        </div>
      </PageHero>

      <section className="mx-auto mt-16 max-w-4xl pb-8">
        <p className="text-[13px] font-semibold text-primary">How it works</p>
        <div className="mt-4 grid gap-8 md:grid-cols-3">
          {[['01', 'Plan your course', 'Add a title, what students will learn, lessons and a cover image.'], ['02', 'Set your price', 'You choose the price in Naira. Students pay once for lifetime access.'], ['03', 'Publish & earn', 'Students on campus find it, buy it and start learning straight away.']].map(([n, t, d]) => (
            <div key={n}>
              <p className="text-3xl font-extrabold text-primary">{n}</p>
              <p className="mt-2 text-lg font-bold tracking-tight">{t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
