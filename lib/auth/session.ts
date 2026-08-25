import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const SESSION_COOKIE_NAME = 'rakhi_sister_session';
const SESSION_SECRET = new TextEncoder().encode(
  process.env.SESSION_SECRET || 'super-secure-rakhi-forever-secret-key-change-in-production-min-32-chars!'
);

export interface SisterSessionPayload {
  sisterId: string;
  slug: string;
  displayName: string;
  themeTone: 'elegant' | 'playful';
}

/**
 * Sign a new JWT session for the authenticated sister
 */
export async function createSessionToken(payload: SisterSessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(SESSION_SECRET);
}

/**
 * Verify and decode an incoming JWT session token
 */
export async function verifySessionToken(token: string): Promise<SisterSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SESSION_SECRET);
    return {
      sisterId: payload.sisterId as string,
      slug: payload.slug as string,
      displayName: payload.displayName as string,
      themeTone: payload.themeTone as 'elegant' | 'playful',
    };
  } catch {
    return null;
  }
}

/**
 * Retrieve and verify the current session from incoming cookies (Server Component / Route Handler)
 */
export async function getSession(): Promise<SisterSessionPayload | null> {
  const cookieStore = cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
  if (!sessionCookie || !sessionCookie.value) {
    return null;
  }
  return verifySessionToken(sessionCookie.value);
}

/**
 * Cookie options helper
 */
export function getSessionCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  };
}
