'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from '@gravity-ui/icons';
import { useState } from 'react';
import { ContactButtons } from './Cards';
import { CATEGORIES, getCategory, naira, type Mentor } from '../lib/data';
import { cn } from '@/lib/utils';

/** Categories: two infinite rows drifting in opposite directions. */
export function CategoryMarquee() {
  const rows = [CATEGORIES.slice(0, 4), CATEGORIES.slice(4)];
  return (
    <div className="marquee-pause -mx-4 space-y-2 overflow-hidden md:mx-0 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      {rows.map((row, r) => (
        <div key={r} className={cn('flex w-max gap-2', r === 0 ? 'animate-marquee' : 'animate-marquee-rev')}>
          {[...row, ...row, ...row, ...row].map((c, i) => (
            <Link key={i} href={`/courses?category=${c.slug}`}
              className="group flex h-14 shrink-0 items-center gap-3 rounded-[5px] bg-card pl-2 pr-5 transition-colors hover:bg-primary">
              <span className="grid h-10 w-10 place-items-center rounded-[5px] bg-background">
                <c.icon className="h-4 w-4 text-primary" />
              </span>
              <span className="text-sm font-semibold group-hover:text-primary-foreground">{c.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary-foreground" />
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Mentors: overlapping panels; the active one expands (vertical stack on mobile). */
export function MentorAccordion({ mentors }: { mentors: Mentor[] }) {
  const [active, setActive] = useState(0);
  const tones = ['bg-primary text-primary-foreground', 'bg-[hsl(42_95%_55%)] text-black', 'bg-card', 'bg-muted'];
  return (
    <div className="flex flex-col gap-2 md:h-[340px] md:flex-row">
      {mentors.slice(0, 4).map((s, i) => {
        const cat = getCategory(s.category);
        const open = active === i;
        return (
          <motion.div key={s.id} layout onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className={cn('relative cursor-pointer overflow-hidden rounded-[5px] p-4', tones[i], open ? 'md:flex-[3]' : 'md:flex-1')}>
            <div className="flex items-start justify-between gap-3">
              <p className={cn('text-lg font-extrabold leading-tight tracking-tight md:text-xl', !open && 'md:line-clamp-3')}>{s.name}</p>
              <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-[5px]', i < 2 ? 'bg-black text-primary' : 'bg-primary text-primary-foreground')}>
                <cat.icon className="h-4 w-4" />
              </span>
            </div>
            <motion.div initial={false} animate={{ opacity: open ? 1 : 0, y: open ? 0 : 10 }} transition={{ duration: 0.3, delay: open ? 0.15 : 0 }}
              className={cn('mt-3 md:absolute md:inset-x-4 md:bottom-4', !open && 'hidden md:block md:pointer-events-none')}>
              <p className="text-xs font-semibold opacity-70">{s.mentor}</p>
              <p className="mt-1 max-w-sm text-sm leading-snug opacity-80">{s.description}</p>
              <div className="mt-2 flex items-center gap-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{s.location}</span>
                {s.priceFrom && <span>From {naira(s.priceFrom)}/session</span>}
              </div>
              <div className="mt-3"><ContactButtons phone={s.phone} whatsapp={s.whatsapp} email={s.email} label={s.name} /></div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
