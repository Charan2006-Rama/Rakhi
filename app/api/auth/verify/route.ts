import { NextRequest, NextResponse } from 'next/server';
import { verifySisterCredentials } from '@/lib/supabase/data';
import { createSessionToken, getSessionCookieOptions } from '@/lib/auth/session';

// Basic in-memory rate limiting map for brute-force mitigation
const rateLimitMap = new Map<string, { attempts: number; resetAt: number }>();
const MAX_ATTEMPTS = 6;
const WINDOW_MS = 60 * 1000; // 1 minute window

export async function POST(request: NextRequest) {
  try {
    // 1. Check rate limit per IP
    const ip = request.headers.get('x-forwarded-for') || 'local-ip';
    const now = Date.now();
    const rateData = rateLimitMap.get(ip);

    if (rateData) {
      if (now < rateData.resetAt) {
        if (rateData.attempts >= MAX_ATTEMPTS) {
          return NextResponse.json(
            {
              success: false,
              error: 'Too many attempts. Please take a breath and try again in a minute ❤️',
            },
            { status: 429 }
          );
        }
        rateData.attempts += 1;
      } else {
        rateLimitMap.set(ip, { attempts: 1, resetAt: now + WINDOW_MS });
      }
    } else {
      rateLimitMap.set(ip, { attempts: 1, resetAt: now + WINDOW_MS });
    }

    // 2. Parse request
    const body = await request.json();
    const { slug, accessCode } = body;

    if (!slug || !accessCode) {
      return NextResponse.json(
        {
          success: false,
          error: "That doesn't seem to be your secret key ❤️",
        },
        { status: 400 }
      );
    }

    // 3. Verify credentials on server using bcrypt comparison
    const result = await verifySisterCredentials(slug, accessCode);

    if (!result.success || !result.profile) {
      return NextResponse.json(
        {
          success: false,
          error: "That doesn't seem to be your secret key ❤️",
        },
        { status: 401 }
      );
    }

    // 4. Mint signed session token scoped to this sister
    const sessionToken = await createSessionToken({
      sisterId: result.profile.id,
      slug: result.profile.slug,
      displayName: result.profile.display_name,
      themeTone: result.profile.theme_tone,
    });

    // 5. Create response and attach httpOnly secure cookie
    const response = NextResponse.json({
      success: true,
      slug: result.profile.slug,
      displayName: result.profile.display_name,
    });

    const cookieOptions = getSessionCookieOptions();
    response.cookies.set(cookieOptions.name, sessionToken, cookieOptions);

    return response;
  } catch (error) {
    console.error('Verify error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Looks like the Rakhi thread got tangled... Please try again.',
      },
      { status: 500 }
    );
  }
}
