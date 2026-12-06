'use client';

import { PageHero } from '@/components/PageHero';
import { useFilters } from '@/components/useFilters';
import { Magnifier as Search } from '@gravity-ui/icons';
import { ContactButtons, LocationTag } from '@/components/Cards';
import { motion } from 'framer-motion';
import { CATEGORIES, getCategory, matches, naira, type Mentor } from '@/lib/data';
import { Chip } from '@/components/Pill';

export function MentorsView({ mentors }: { mentors: Mentor[] }) {
  const { values: { q = '', category }, set, clear } = useFilters(['q', 'category'] as const);
  const list = mentors.filter(s => (!category || s.category === category) && matches(q, s.name, s.mentor, s.description, s.location, getCategory(s.category).name));

  return (
    <div className="mx-auto max-w-7xl px-3 pb-8 pt-3 md:px-6 md:pt-6">
      <PageHero eyebrow="Mentorship" title="Learn faster with a mentor"
        image={<img src="/images/mentors.jpg" alt="" />}>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">Book one-on-one sessions for code reviews, portfolio feedback and career guidance.</p>
      </PageHero>

      <label className="mt-8 flex items-center gap-2 rounded-[5px] bg-card px-4">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input value={q} onChange={e => set({ q: e.target.value || undefined })} placeholder="Search mentors, skills or campus"
          className="flex-1 bg-transparent py-3 outline-none placeholder:text-muted-foreground" />
      </label>
      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <Chip active={!category} onClick={() => set({ category: undefined })}>All</Chip>
        {CATEGORIES.map(c => (
          <Chip key={c.slug} active={category === c.slug} onClick={() => set({ category: c.slug })}><c.icon className="h-3.5 w-3.5" /> {c.name}</Chip>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">{list.length} {list.length === 1 ? 'mentor' : 'mentors'}</p>
      {list.length ? (
        <div className="mt-4 divide-y divide-border overflow-hidden rounded-[5px] bg-card">
          {list.map((s, i) => <MentorRow key={s.id} s={s} i={i} />)}
        </div>
      ) : (
        <div className="mt-6 rounded-[5px] border border-dashed p-12 text-center">
          <p className="text-xl font-bold tracking-tight">No mentors found</p>
          <button onClick={clear} className="mt-6 rounded-[5px] bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Clear filters</button>
        </div>
      )}
    </div>
  );
}

function MentorRow({ s, i }: { s: Mentor; i: number }) {
  const cat = getCategory(s.category);
  return (
    <motion.div initial={{ opacity: 0, x: i % 2 ? 24 : -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group grid gap-3 p-4 transition-colors hover:bg-muted md:grid-cols-[48px_1.2fr_1.6fr_auto] md:items-center">
      <span className="grid h-11 w-11 place-items-center rounded-[5px] bg-background transition-colors group-hover:bg-primary">
        <cat.icon className="h-4 w-4 text-primary group-hover:text-primary-foreground" />
      </span>
      <div>
        <p className="text-[15px] font-bold tracking-tight">{s.name}</p>
        <p className="text-xs text-muted-foreground">{s.mentor} · <span className="text-primary">{cat.name}</span></p>
      </div>
      <div className="text-[13px] text-muted-foreground">
        <p className="line-clamp-2">{s.description}</p>
        <p className="mt-1 flex flex-wrap gap-3"><LocationTag location={s.location} />{s.priceFrom && <span className="text-xs font-semibold text-foreground">From {naira(s.priceFrom)}/session</span>}</p>
      </div>
      <ContactButtons phone={s.phone} whatsapp={s.whatsapp} email={s.email} label={s.name} />
    </motion.div>
  );
}
