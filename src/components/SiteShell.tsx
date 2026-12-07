'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { House, Books, PersonSpeaker, GraduationCap, Person, Magnifier, Bars, Sun, Moon, LayoutCells } from '@gravity-ui/icons';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useEffect, useState, type ReactNode } from 'react';
import { CATEGORIES } from '@/lib/data';
import { cn } from '@/lib/utils';

export type ShellUser = { name: string; email: string } | null;

export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="hsl(255 85% 52%)" />
          <stop offset="0.5" stopColor="hsl(275 80% 56%)" />
          <stop offset="1" stopColor="hsl(298 72% 54%)" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#logo-gradient)" />
      <path d="M16 7 4 13l12 6 12-6z" fill="#0b0f0d" />
      <path d="M9 16.5v5c0 1.8 3.1 3.5 7 3.5s7-1.7 7-3.5v-5L16 20z" fill="#0b0f0d" />
      <path d="M27 13v6" stroke="hsl(42 95% 55%)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="27" cy="20.5" r="1.6" fill="hsl(42 95% 55%)" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <LogoMark />
      <span className="text-[15px] font-extrabold tracking-tight">Skill<span className="text-primary">yard</span></span>
    </Link>
  );
}

const NAV = [
  { href: '/', label: 'Home', icon: House },
  { href: '/courses', label: 'Courses', icon: Books },
  { href: '/mentors', label: 'Mentors', icon: PersonSpeaker },
  { href: '/teach', label: 'Teach', icon: GraduationCap },
  { href: '/profile', label: 'Profile', icon: Person },
] as const;

const isActive = (path: string, href: string) => (href === '/' ? path === '/' : path.startsWith(href));

function HeaderSearch() {
  const [q, setQ] = useState('');
  const router = useRouter();
  return (
    <form onSubmit={e => { e.preventDefault(); router.push(q ? `/courses?q=${encodeURIComponent(q)}` : '/courses'); }}
      className="hidden h-9 items-center gap-2 rounded-[5px] bg-secondary px-3 lg:flex">
      <Magnifier className="h-3.5 w-3.5 text-muted-foreground" />
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search courses"
        className="w-36 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground" />
    </form>
  );
}

function Header({ user }: { user: ShellUser }) {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-1.5">
          <SideMenu user={user} />
          <ThemeToggle />
          <span className="ml-1.5"><Logo /></span>
        </div>
        <nav className="hidden items-center gap-0.5 md:flex">
          {NAV.slice(1, 4).map(n => (
            <Link key={n.href} href={n.href}
              className={cn('rounded-[5px] px-3.5 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground', isActive(path, n.href) && 'bg-secondary !text-foreground')}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <HeaderSearch />
          <Link href="/courses" className="grid h-9 w-9 place-items-center rounded-[5px] bg-secondary lg:hidden" aria-label="Search"><Magnifier className="h-4 w-4" /></Link>
          {user ? (
            <Link href="/profile" className="grid h-9 w-9 place-items-center rounded-[5px] bg-primary text-[13px] font-bold text-primary-foreground">
              {(user.name[0] ?? user.email[0]).toUpperCase()}
            </Link>
          ) : (
            <Link href="/login" className="hidden h-9 place-items-center rounded-[5px] bg-foreground px-4 text-[13px] font-semibold text-background hover:opacity-90 md:grid">Log in</Link>
          )}
        </div>
      </div>
    </header>
  );
}

function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
      {NAV.map(n => {
        const active = isActive(path, n.href);
        return (
          <Link key={n.href} href={n.href} className={cn('flex h-14 flex-col items-center justify-center gap-1 text-[10px] font-medium text-muted-foreground', active && 'text-foreground')}>
            <span className={cn('grid h-7 w-11 place-items-center rounded-[5px] transition-colors', active && 'bg-primary text-primary-foreground')}><n.icon className="h-4 w-4" /></span>
            {n.label}
          </Link>
        );
      })}
    </nav>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t pb-24 pt-8 md:pb-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 md:flex-row md:items-start md:justify-between md:px-6">
        <div>
          <Logo />
          <p className="mt-2 max-w-xs text-[13px] text-muted-foreground">The campus marketplace for practical, career-ready skills.</p>
        </div>
        <div className="flex gap-10 text-[13px]">
          <div className="space-y-1.5">
            <p className="font-semibold">Learn</p>
            <Link href="/courses" className="block text-muted-foreground hover:text-foreground">All courses</Link>
            <Link href="/mentors" className="block text-muted-foreground hover:text-foreground">Mentors</Link>
            <Link href="/dashboard" className="block text-muted-foreground hover:text-foreground">My learning</Link>
          </div>
          <div className="space-y-1.5">
            <p className="font-semibold">Instructors</p>
            <Link href="/teach" className="block text-muted-foreground hover:text-foreground">Teach on Skillyard</Link>
            <Link href="/dashboard/courses/new" className="block text-muted-foreground hover:text-foreground">Create a course</Link>
          </div>
        </div>
        <p className="text-[13px] text-muted-foreground">© 2026 Skillyard · Prices in Naira (₦)</p>
      </div>
    </footer>
  );
}

export function SiteShell({ user, children }: { user: ShellUser; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />
      <main>{children}</main>
      <Footer />
      <BottomNav />
    </div>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => { setDark(document.documentElement.classList.contains('dark')); }, []);
  const flip = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('skillyard-theme', next ? 'dark' : 'light');
    setDark(next);
  };
  return (
    <button onClick={flip} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="grid h-9 w-9 place-items-center rounded-[5px] bg-secondary text-foreground">
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

function SideMenu({ user }: { user: ShellUser }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const item = 'flex h-10 items-center gap-3 rounded-[5px] px-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground';
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button aria-label="Open menu" className="grid h-9 w-9 place-items-center rounded-[5px] bg-secondary text-foreground"><Bars className="h-4 w-4" /></button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[290px] overflow-y-auto rounded-none border-r bg-background p-4">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <Logo />
        <nav className="mt-6 space-y-0.5" onClick={() => setOpen(false)}>
          {NAV.slice(0, 4).map(n => (
            <Link key={n.href} href={n.href} className={cn(item, isActive(path, n.href) && '!bg-primary !text-primary-foreground')}><n.icon className="h-4 w-4" /> {n.label}</Link>
          ))}
          <Link href="/dashboard" className={item}><LayoutCells className="h-4 w-4" /> My learning</Link>
          <p className="px-3 pb-1 pt-5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Categories</p>
          {CATEGORIES.map(c => (
            <Link key={c.slug} href={`/courses?category=${c.slug}`} className={item}><c.icon className="h-4 w-4 text-primary" /> {c.name}</Link>
          ))}
          <div className="pt-5">
            {user ? (
              <Link href="/profile" className={item}><Person className="h-4 w-4" /> {user.name || user.email}</Link>
            ) : (
              <Link href="/login" className="grid h-10 w-full place-items-center rounded-[5px] bg-primary text-sm font-semibold text-primary-foreground">Log in</Link>
            )}
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
