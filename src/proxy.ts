import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const SUBAPP_BY_HOST: Record<string, string> = {
  'aioshq.cloud': '/landing-aios',
  'www.aioshq.cloud': '/landing-aios',
  'hub.aioshq.cloud': '/admin-hub',
  'app.aioshq.cloud': '/portal-hub',
}

const APP_FOLDERS = ['/landing-aios-v2', '/landing-aios', '/admin-hub', '/portal-hub']

export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') ?? '').toLowerCase().split(':')[0]
  const { pathname } = request.nextUrl

  if (host === 'localhost' || host.startsWith('127.') || host.endsWith('.local')) {
    return NextResponse.next()
  }

  let prefix = SUBAPP_BY_HOST[host]
  if (!prefix && host.endsWith('.vercel.app')) {
    prefix = '/landing-aios'
  }
  if (!prefix) return NextResponse.next()

  if (APP_FOLDERS.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? prefix : prefix + pathname
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)'],
}
