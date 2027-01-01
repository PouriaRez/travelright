import { sql } from '@/lib/db';
import { cacheGet, cacheSet, userCacheKey } from '@/lib/cache';

export type AppUser = {
  id: string;
  name: string;
  email: string;
  googleSub: string | null;
};

type UserRow = {
  id: string;
  name: string;
  email: string;
  google_sub: string | null;
};

function mapUser(row: UserRow): AppUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    googleSub: row.google_sub,
  };
}

export async function findUserByEmail(email: string): Promise<AppUser | null> {
  const rows = (await sql`
    SELECT id, name, email, google_sub
    FROM users
    WHERE email = ${email}
    LIMIT 1
  `) as UserRow[];

  return rows[0] ? mapUser(rows[0]) : null;
}

export async function findUserByGoogleSub(
  googleSub: string,
): Promise<AppUser | null> {
  const cached = await cacheGet<AppUser>(userCacheKey(googleSub));
  if (cached) return cached;

  const rows = (await sql`
    SELECT id, name, email, google_sub
    FROM users
    WHERE google_sub = ${googleSub}
    LIMIT 1
  `) as UserRow[];

  const user = rows[0] ? mapUser(rows[0]) : null;
  if (user) await cacheSet(userCacheKey(googleSub), user);
  return user;
}

export async function upsertGoogleUser(input: {
  googleSub: string;
  email: string;
  name: string;
}): Promise<AppUser> {
  const existingBySub = await findUserByGoogleSub(input.googleSub);
  if (existingBySub) {
    const rows = (await sql`
      UPDATE users
      SET name = ${input.name}, email = ${input.email}
      WHERE id = ${existingBySub.id}
      RETURNING id, name, email, google_sub
    `) as UserRow[];
    const user = mapUser(rows[0]);
    await cacheSet(userCacheKey(input.googleSub), user);
    return user;
  }

  const existingByEmail = await findUserByEmail(input.email);
  if (existingByEmail) {
    const rows = (await sql`
      UPDATE users
      SET name = ${input.name}, google_sub = ${input.googleSub}
      WHERE id = ${existingByEmail.id}
      RETURNING id, name, email, google_sub
    `) as UserRow[];
    const user = mapUser(rows[0]);
    await cacheSet(userCacheKey(input.googleSub), user);
    return user;
  }

  const rows = (await sql`
    INSERT INTO users (name, email, google_sub)
    VALUES (${input.name}, ${input.email}, ${input.googleSub})
    RETURNING id, name, email, google_sub
  `) as UserRow[];
  const user = mapUser(rows[0]);
  await cacheSet(userCacheKey(input.googleSub), user);
  return user;
}
