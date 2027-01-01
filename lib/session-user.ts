import { auth } from '@/auth';
import { findUserByEmail } from '@/lib/users';

export async function getSessionUserId(): Promise<string | null> {
  const session = await auth();
  if (!session?.user) return null;
  if (session.user.id) return session.user.id;
  if (!session.user.email) return null;

  const user = await findUserByEmail(session.user.email);
  return user?.id ?? null;
}
