import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Knock-knock gate for the admin dashboard.
// /admin and every nested route return 404 for anyone without the unlock cookie,
// so the dashboard's existence is invisible to the public.
// To unlock, visit: /admin?unlock=<ADMIN_UNLOCK_SECRET>
// That one-time URL sets an httpOnly cookie for 90 days and redirects to the
// real login page. The admin bookmarks /admin after that — no secret in the URL.

const UNLOCK_COOKIE = 'flc_admin_unlocked'
const DEFAULT_SECRET = 'flc-unlock-2026-change-me'
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 90 // 90 days

function unlockSecret(): string {
  // ADMIN_UNLOCK_SECRET is read at edge-runtime; set it in production env.
  return process.env.ADMIN_UNLOCK_SECRET || DEFAULT_SECRET
}

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl
  if (!pathname.startsWith('/admin')) return NextResponse.next()

  const secret = unlockSecret()
  const cookieValue = req.cookies.get(UNLOCK_COOKIE)?.value
  const unlocked = cookieValue === secret

  // Already unlocked on this device — let the request through.
  if (unlocked) return NextResponse.next()

  // Explicit unlock attempt in the URL.
  if (searchParams.get('unlock') === secret) {
    const dest = req.nextUrl.clone()
    dest.pathname = '/admin'
    dest.search = '' // strip ?unlock from the browser URL
    const res = NextResponse.redirect(dest)
    res.cookies.set(UNLOCK_COOKIE, secret, {
      httpOnly: true,
      secure: req.nextUrl.protocol === 'https:',
      sameSite: 'lax',
      path: '/',
      maxAge: COOKIE_MAX_AGE_SECONDS,
    })
    return res
  }

  // No cookie, no unlock key — pretend the admin dashboard doesn't exist.
  return new NextResponse(null, { status: 404 })
}

export const config = {
  matcher: ['/admin/:path*'],
}
