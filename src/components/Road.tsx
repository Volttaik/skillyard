'use client';

import Link from 'next/link';
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion';
import { useRef } from 'react';
import { CourseVisual } from './CourseVisual';
import { getCategory, type Course } from '../lib/data';

const SOLIDS = ['bg-primary text-primary-foreground', 'bg-white text-black', 'bg-[hsl(42_95%_55%)] text-black', 'bg-[hsl(200_80%_45%)] text-white', 'bg-[hsl(12_85%_55%)] text-white', 'bg-[#141414] text-white'];

function RoadCard({ ad, i }: { ad: Course; i: number }) {
  const n = String((i % 30) + 1).padStart(2, '0');
  const visual = i % 3 === 1;
  return (
    <Link href={`/courses/${ad.id}`} draggable={false}
      className={`relative flex aspect-[3/4] flex-col overflow-hidden rounded-[5px] ${visual ? 'bg-card text-white' : SOLIDS[i % SOLIDS.length]}`}>
      {visual ? (
        <>
          <div className="h-[58%]"><CourseVisual category={ad.category} image={ad.images?.[0]} seed={ad.id + i} /></div>
          <div className="flex flex-1 flex-col p-4">
            <p className="line-clamp-3 text-lg font-bold leading-tight">{ad.title}</p>
            <p className="mt-auto text-xs opacity-60">{ad.instructor}</p>
          </div>
        </>
      ) : (
        <div className="flex h-full flex-col p-4">
          <div className="flex items-start justify-between text-xs font-semibold opacity-70">
            <span>{getCategory(ad.category).name}</span>
            <span className="text-3xl font-extrabold opacity-100">{n}</span>
          </div>
          <p className="mt-auto line-clamp-4 text-2xl font-extrabold leading-[1.05] tracking-tight">{ad.title}</p>
          <p className="mt-2 text-xs font-medium opacity-70">{ad.instructor}</p>
        </div>
      )}
    </Link>
  );
}

const FADE = 'linear-gradient(to right, transparent, black 22%, black 78%, transparent), linear-gradient(to bottom, transparent, black 25%, black 80%, transparent)';

/** Cards on a tilted plane flowing toward the viewer. Drifts on its own; swipe or drag up/down to move it yourself. */
export function CardRoad({ ads }: { ads: Course[] }) {
  const copy = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const dragging = useRef(false);
  const moved = useRef(0);
  const pausedUntil = useRef(0);
  const hold = () => { pausedUntil.current = performance.now() + 3000; };
  const tiles = Array.from({ length: 12 }, (_, i) => ads[i % ads.length]);

  const wrap = (v: number) => {
    const h = copy.current?.offsetHeight ?? 0;
    if (!h) return v;
    return ((v % h) + h) % h - h;
  };
  useAnimationFrame((_, dt) => {
    if (!dragging.current && performance.now() > pausedUntil.current) y.set(wrap(y.get() + dt * 0.03));
  });

  return (
    <motion.div className="relative h-[480px] cursor-grab touch-none select-none overflow-hidden bg-background active:cursor-grabbing md:h-[620px]"
      style={{ perspective: '1000px', WebkitMaskImage: FADE, maskImage: FADE, WebkitMaskComposite: 'source-in', maskComposite: 'intersect' }}
      onPointerDown={hold}
      onPanStart={() => { dragging.current = true; moved.current = 0; hold(); }}
      onPan={(_, info) => { moved.current += Math.abs(info.delta.y); y.set(wrap(y.get() + info.delta.y * 1.6)); }}
      onPanEnd={() => { dragging.current = false; hold(); }}
      onClickCapture={e => { if (moved.current > 6) { e.preventDefault(); e.stopPropagation(); moved.current = 0; } }}>
      <div className="absolute left-1/2 top-[-10%] w-[480px] md:w-[720px]"
        style={{ transform: 'translateX(-50%) rotateX(45deg)', transformStyle: 'preserve-3d', transformOrigin: 'center top' }}>
        <motion.div style={{ y }}>
          {[0, 1, 2].map(k => (
            <div key={k} ref={k === 0 ? copy : undefined} className="grid grid-cols-3 gap-4 pb-4">
              {tiles.map((ad, i) => <RoadCard key={`${k}-${i}`} ad={ad} i={i} />)}
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

