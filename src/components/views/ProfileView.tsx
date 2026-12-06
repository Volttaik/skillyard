'use client';

import Link from 'next/link';
import { ArrowRightFromSquare as LogOut, Books, GraduationCap, PersonSpeaker } from '@gravity-ui/icons';
import { logout } from '@/app/actions';
import { PageHero } from '@/components/PageHero';

const LINKS = [
  { href: '/dashboard', label: 'My learning', icon: Books },
  { href: '/dashboard?tab=teaching', label: 'Teaching', icon: GraduationCap },
  { href: '/dashboard?tab=mentorship', label: 'Mentorship', icon: PersonSpeaker },
];

export function ProfileView({ user }: { user: { name: string; email: string } }) {
  return (
    <div className="mx-auto max-w-7xl px-3 pb-12 pt-3 md:px-6 md:pt-6">
      <PageHero eyebrow="Your account" title={user.name || user.email} image={<img src="/images/profile.jpg" alt="" />} />
      <div className="mx-auto mt-8 max-w-xl">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-[5px] bg-primary text-xl font-bold tracking-tight text-primary-foreground">{(user.name[0] ?? user.email[0]).toUpperCase()}</div>
          <div><h1 className="text-xl font-bold tracking-tight">{user.name}</h1><p className="text-sm text-muted-foreground">{user.email}</p></div>
        </div>
        <div className="mt-8 space-y-2">
          {LINKS.map(l => (
            <Link key={l.label} href={l.href} className="flex items-center gap-3 rounded-[5px] bg-card p-4 hover:bg-muted"><l.icon className="h-5 w-5 text-primary" /> {l.label}</Link>
          ))}
          <form action={logout}>
            <button className="flex w-full items-center gap-3 rounded-[5px] bg-card p-4 text-left text-destructive"><LogOut className="h-5 w-5" /> Log out</button>
          </form>
        </div>
      </div>
    </div>
  );
}
