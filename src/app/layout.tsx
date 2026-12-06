import type { Metadata } from 'next';
import { Toaster } from 'sonner';
import { SiteShell } from '@/components/SiteShell';
import { getUser } from '@/lib/auth';
import './globals.css';

export const metadata: Metadata = {
  title: 'Skillyard — The campus course hub',
  description: 'Buy practical courses in web development, affiliate marketing, writing and more — priced for students.',
  icons: { icon: '/favicon.svg' },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('skillyard-theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}" }} />
      </head>
      <body>
        <SiteShell user={user && { name: user.name, email: user.email }}>{children}</SiteShell>
        <Toaster theme="system" position="top-center" />
      </body>
    </html>
  );
}
