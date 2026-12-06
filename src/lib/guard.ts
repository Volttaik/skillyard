import 'server-only';
import { redirect } from 'next/navigation';
import { getUser } from './auth';

/** Sends signed-out visitors to the login page, then back to `path`. */
export async function requirePageUser(path: string) {
  const user = await getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(path)}`);
  return user;
}
