'use client';

import Link from 'next/link';
import { ArrowUpRight } from '@gravity-ui/icons';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

/** Signature pill button: label plus a square arrow. */
export function PillLink({ href, children, variant = 'light', className }: {
  href: string; children: ReactNode; variant?: 'light' | 'primary' | 'dark'; className?: string;
}) {
  return (
    <Link href={href}
      className={cn(
        'group inline-flex h-9 items-center gap-2.5 rounded-[5px] pl-4 pr-1 text-[13px] font-semibold transition-colors',
        variant === 'light' && 'bg-white text-black hover:bg-neutral-200',
        variant === 'primary' && 'bg-primary text-primary-foreground hover:bg-[hsl(158_84%_32%)]',
        variant === 'dark' && 'bg-secondary text-foreground hover:bg-muted',
        className,
      )}>
      {children}
      <span className={cn('grid h-7 w-7 place-items-center rounded-[5px]', variant === 'primary' ? 'bg-black text-white' : 'bg-primary text-primary-foreground')}>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}

export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick}
      className={cn('inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[5px] px-3.5 text-[13px] font-medium transition-colors',
        active ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground')}>
      {children}
    </button>
  );
}

export function SectionHead({ eyebrow, title, aside, action }: { eyebrow: string; title: ReactNode; aside?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 grid gap-3 md:grid-cols-2 md:items-end">
      <div>
        <p className="mb-1.5 text-[13px] font-semibold text-primary">{eyebrow}</p>
        <h2 className="text-xl font-bold leading-[1.1] tracking-tight md:text-4xl">{title}</h2>
      </div>
      <div className="flex flex-col gap-3 md:items-end md:text-right">
        {aside && <p className="max-w-sm text-sm font-medium leading-snug md:text-[15px]">{aside}</p>}
        {action}
      </div>
    </div>
  );
}
