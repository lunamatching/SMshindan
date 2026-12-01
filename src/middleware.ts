import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const REDIRECT_HOSTS = ['smshindan.vercel.app', 'smshindankari.vercel.app']
const CANONICAL = 'https://lunadeeptype.vercel.app'

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') ?? ''
  if (REDIRECT_HOSTS.some(h => host.includes(h))) {
    const url = CANONICAL + request.nextUrl.pathname + request.nextUrl.search
    return NextResponse.redirect(url, { status: 301 })
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|api|favicon).*)'],
}
