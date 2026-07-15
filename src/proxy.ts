import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const SUBAPP_BY_HOST: Record<string, string> = {
  'aioshq.cloud': '/landing-aios',
  'www.aioshq.cloud': '/landing-aios',
  'hub.aioshq.cloud': '/admin-hub',
  'app.aioshq.cloud': '/portal-hub',
}

const APP_FOLDERS = ['/landing-aios-v2', '/landing-aios', '/admin-hub', '/portal-hub']

// Each app folder has a canonical public host. If someone hits the raw
// `/portal-hub/*` URL on the wrong host (e.g. aioshq.cloud/portal-hub) we
// bounce them to the right subdomain so the app only lives where it should.
const CANONICAL_HOST_BY_FOLDER: Record<string, string> = {
  '/portal-hub': 'app.aioshq.cloud',
  '/admin-hub': 'hub.aioshq.cloud',
  '/landing-aios': 'aioshq.cloud',
}

const PROTECTED_HOSTS = new Set(['hub.aioshq.cloud', 'app.aioshq.cloud'])
// ponytail: '/set-password' is a temporary public reset. Remove it when done.
const PUBLIC_AUTH_PATHS = ['/login', '/signup', '/forgot-password', '/auth/callback', '/set-password']
const AUTHED_BOUNCE_PATHS = new Set(['/login', '/signup', '/forgot-password'])

function getPrefix(host: string): string | null {
  if (host === 'localhost' || host.startsWith('127.') || host.endsWith('.local')) return null
  const direct = SUBAPP_BY_HOST[host]
  if (direct) return direct
  if (host.endsWith('.vercel.app')) return '/landing-aios'
  return null
}

function buildTarget(request: NextRequest, prefix: string | null): URL | null {
  if (!prefix) return null
  const { pathname } = request.nextUrl
  if (APP_FOLDERS.some((p) => pathname === p || pathname.startsWith(p + '/'))) return null
  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? prefix : prefix + pathname
  return url
}

function isPublicAuthPath(pathname: string): boolean {
  return PUBLIC_AUTH_PATHS.some((p) => pathname === p || pathname.startsWith(p + '/'))
}

type CookieToSet = { name: string; value: string; options?: Record<string, unknown> }

export async function proxy(request: NextRequest) {
  const host = (request.headers.get('host') ?? '').toLowerCase().split(':')[0]
  const pathname = request.nextUrl.pathname
  const isLocal = host === 'localhost' || host.startsWith('127.') || host.endsWith('.local')

  // Bounce raw app-folder URLs to their canonical subdomain (prod only —
  // local dev uses path-based routing without subdomains).
  if (!isLocal) {
    const folder = APP_FOLDERS.find(
      (f) => pathname === f || pathname.startsWith(f + '/'),
    )
    const canonical = folder ? CANONICAL_HOST_BY_FOLDER[folder] : undefined
    if (folder && canonical && host !== canonical) {
      const dest = request.nextUrl.clone()
      dest.host = canonical
      dest.port = ''
      dest.protocol = 'https:'
      dest.pathname = pathname.slice(folder.length) || '/'
      return NextResponse.redirect(dest, 308)
    }
  }

  const prefix = getPrefix(host)
  const target = buildTarget(request, prefix)
  const internalPath = target ? target.pathname : request.nextUrl.pathname

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', internalPath)
  requestHeaders.set('x-host', host)

  const passthrough = () =>
    target
      ? NextResponse.rewrite(target, { request: { headers: requestHeaders } })
      : NextResponse.next({ request: { headers: requestHeaders } })

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // No supabase env: just rewrite/passthrough.
  if (!supabaseUrl || !supabaseAnon) return passthrough()

  const cookiesToSet: CookieToSet[] = []
  const supabase = createServerClient(supabaseUrl, supabaseAnon, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cs) {
        cookiesToSet.push(...(cs as CookieToSet[]))
      },
    },
  })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Forward any refreshed cookies upstream so the rendered page sees the new session.
  cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))

  let response: NextResponse
  if (PROTECTED_HOSTS.has(host)) {
    const pubPath = request.nextUrl.pathname
    const onAuthPage = isPublicAuthPath(pubPath)
    if (!user && !onAuthPage) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = '/login'
      loginUrl.search = ''
      response = NextResponse.redirect(loginUrl)
    } else if (user && AUTHED_BOUNCE_PATHS.has(pubPath)) {
      const homeUrl = request.nextUrl.clone()
      homeUrl.pathname = '/'
      homeUrl.search = ''
      response = NextResponse.redirect(homeUrl)
    } else {
      response = passthrough()
    }
  } else {
    response = passthrough()
  }

  cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
  return response
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)'],
}
