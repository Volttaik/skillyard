'use client';

import { PageHero } from '@/components/PageHero';
import { useFilters } from '@/components/useFilters';
import { Magnifier as Search, Xmark as X } from '@gravity-ui/icons';
import { CourseCard } from '@/components/Cards';
import { CATEGORIES, LEVELS, getCategory, matches, type Course } from '@/lib/data';
import { Chip } from '@/components/Pill';

export function CoursesView({ courses, owned }: { courses: Course[]; owned: string[] }) {
  const { values: { q = '', category, level }, set, clear } = useFilters(['q', 'category', 'level'] as const);
  const list = courses.filter(c => (!category || c.category === category) && (!level || c.level === level)
    && matches(q, c.title, c.instructor, c.summary, getCategory(c.category).name));

  return (
    <div className="mx-auto max-w-7xl px-3 pb-8 pt-3 md:px-6 md:pt-6">
      <PageHero eyebrow="Course catalogue" title={category ? getCategory(category).name : 'All courses'}
        image={<img src="/images/library.jpg" alt="" />}>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">Self-paced, practical and priced for students. Buy once, keep forever.</p>
      </PageHero>

      <div className="mt-8 flex items-center gap-2 rounded-[5px] bg-card px-4 py-1">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input value={q} onChange={e => set({ q: e.target.value || undefined })} placeholder="Search courses, instructors, skills…"
          className="flex-1 bg-transparent py-3 outline-none placeholder:text-muted-foreground" />
        {q && <button onClick={() => set({ q: undefined })} aria-label="Clear"><X className="h-4 w-4" /></button>}
      </div>

      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <Chip active={!category} onClick={() => set({ category: undefined })}>All</Chip>
        {CATEGORIES.map(c => (
          <Chip key={c.slug} active={category === c.slug} onClick={() => set({ category: c.slug })}>
            <c.icon className="h-3.5 w-3.5" /> {c.name}
          </Chip>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        {LEVELS.map(l => (
          <Chip key={l} active={level === l} onClick={() => set({ level: level === l ? undefined : l })}>{l}</Chip>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">{list.length} {list.length === 1 ? 'course' : 'courses'}</p>
      {list.length ? (
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => <CourseCard key={c.id} course={c} index={i} owned={owned.includes(c.id)} />)}
        </div>
      ) : (
        <div className="mt-6 rounded-[5px] border border-dashed p-12 text-center">
          <p className="text-xl font-bold tracking-tight">No courses match yet</p>
          <p className="mt-2 text-muted-foreground">Try another search, category or level.</p>
          <button onClick={clear} className="mt-6 rounded-[5px] bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Clear filters</button>
        </div>
      )}
    </div>
  );
}
