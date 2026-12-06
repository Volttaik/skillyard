import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-extrabold tracking-tight">Page not found</h1>
      <Link href="/courses" className="mt-6 inline-block rounded-[5px] bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Browse courses</Link>
    </div>
  );
}
