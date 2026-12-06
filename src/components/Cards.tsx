'use client';

import Link from 'next/link';
import { ArrowUpRight, MapPin, Handset, Envelope, Comment, StarFill, Clock } from '@gravity-ui/icons';
import { motion } from 'framer-motion';
import { CourseVisual } from './CourseVisual';
import { getCategory, naira, whatsappLink, type Course } from '../lib/data';

export function CourseCard({ course, index = 0, owned }: { course: Course; index?: number; owned?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.05 }}
    >
      <Link href={`/courses/${course.id}`} className="group block rounded-[5px] bg-card p-2 transition-colors hover:bg-muted">
        <div className="relative aspect-[16/11] overflow-hidden rounded-[5px]">
          <CourseVisual category={course.category} image={course.images?.[0]} seed={course.id} className="transition-transform duration-500 group-hover:scale-105" />
          {course.featured && (
            <span className="absolute right-2 top-2 rounded-[5px] bg-black px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">Bestseller</span>
          )}
          <span className="absolute bottom-2 left-2 rounded-[5px] bg-background px-2 py-0.5 text-[11px] font-semibold">{course.level}</span>
        </div>
        <div className="px-2 pb-2 pt-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold">
            <span className="text-primary">{getCategory(course.category).name}</span>
            <span className="text-muted-foreground">· {course.instructor}</span>
          </div>
          <h3 className="mt-1 line-clamp-1 text-[15px] font-bold tracking-tight">{course.title}</h3>
          <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-muted-foreground">{course.summary}</p>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1"><StarFill className="h-3 w-3 text-[hsl(42_95%_55%)]" />{course.rating.toFixed(1)}</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{course.duration}</span>
            <span>{course.lessons} lessons</span>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-base font-extrabold tracking-tight">{owned ? 'Enrolled' : naira(course.price)}</span>
            <span className="inline-flex h-8 items-center gap-2 rounded-[5px] bg-secondary pl-3 pr-0.5 text-xs font-semibold">
              {owned ? 'Continue' : 'Enroll'}
              <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-primary-foreground"><ArrowUpRight className="h-3.5 w-3.5" /></span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function ContactButtons({ phone, whatsapp, email, label }: { phone: string; whatsapp?: string; email?: string; label: string }) {
  const base = 'inline-flex h-8 items-center gap-1.5 rounded-[5px] px-3.5 text-xs font-semibold transition-colors';
  return (
    <div className="flex flex-wrap gap-1.5">
      {whatsapp && (
        <a href={whatsappLink(whatsapp, `Hi, I found "${label}" on Skillyard.`)} target="_blank" rel="noreferrer"
          className={`${base} bg-primary text-primary-foreground hover:opacity-90`}>
          <Comment className="h-3.5 w-3.5" /> WhatsApp
        </a>
      )}
      <a href={`tel:${phone.replace(/\s/g, '')}`} className={`${base} bg-secondary hover:bg-muted`}>
        <Handset className="h-3.5 w-3.5" /> Call
      </a>
      {email && (
        <a href={`mailto:${email}`} className={`${base} bg-secondary hover:bg-muted`}>
          <Envelope className="h-3.5 w-3.5" /> Email
        </a>
      )}
    </div>
  );
}

export function LocationTag({ location }: { location: string }) {
  return <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{location}</span>;
}
