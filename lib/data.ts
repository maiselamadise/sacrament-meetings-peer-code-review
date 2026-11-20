import bcrypt from 'bcryptjs';
import { ensureSchema, getSql } from '@/lib/sql';

export type OwnerUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

const ownerEmail = (process.env.OWNER_EMAIL ?? 'admin@example.com').toLowerCase();
const rawOwnerHash = process.env.OWNER_PASSWORD_HASH_BASE64
  ? Buffer.from(process.env.OWNER_PASSWORD_HASH_BASE64, 'base64').toString('utf8')
  : process.env.OWNER_PASSWORD_HASH;
const ownerPasswordHash = rawOwnerHash?.replace(/^["']|["']$/g, '').trim();

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

/** Looks up a saved account in the database, then falls back to the optional env-configured owner. */
export async function getUserByEmail(email: string): Promise<OwnerUser | null> {
  const normalized = normalizeEmail(email);

  try {
    await ensureSchema();
    const rows = await getSql().query(
      'SELECT id, name, email, password_hash FROM users WHERE email = $1 LIMIT 1',
      [normalized],
    );
    if (rows[0]) {
      return {
        id: String(rows[0].id),
        name: String(rows[0].name),
        email: String(rows[0].email),
        passwordHash: String(rows[0].password_hash),
      };
    }
  } catch (error) {
    console.error('[auth] user lookup failed', error);
  }

  if (ownerPasswordHash && normalized === ownerEmail) {
    return { id: 'owner', name: 'Portfolio Owner', email: normalized, passwordHash: ownerPasswordHash };
  }
  return null;
}

export async function createUser(name: string, email: string, password: string) {
  await ensureSchema();
  const passwordHash = await bcrypt.hash(password, 10);
  const rows = await getSql().query(
    'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id',
    [name.trim(), normalizeEmail(email), passwordHash],
  );
  return String(rows[0].id);
}
