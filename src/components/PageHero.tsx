'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Full image banner with a solid card overlay, using the homepage intro: image settles, card rises, title reveals, text fades in. */
export function PageHero({ image, eyebrow, title, children }: { image: ReactNode; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden rounded-[5px] bg-primary">
      <motion.div initial={{ scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, ease: EASE }}
        className="absolute inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:object-[70%_center]">
        {image}
      </motion.div>
      <div className="relative flex min-h-[420px] flex-col justify-end p-3 md:min-h-[480px] md:p-5">
        <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          className="w-full max-w-lg rounded-[5px] bg-background p-5 md:p-7">
          <p className="text-[13px] font-semibold text-primary">{eyebrow}</p>
          <h1 className="mt-2 overflow-hidden pb-1 text-[2.2rem] font-extrabold leading-[0.95] tracking-[-0.045em] md:text-5xl">
            <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.8, ease: EASE }}>
              {title}
            </motion.span>
          </h1>
          {children && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.5 }}>
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
