import { type NextRequest, NextResponse } from 'next/server'

// Rutas que requieren login
const PROTECTED = ['/perfil', '/chat', '/buscar']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Verificar sesión via cookie de Supabase
  const hasSession = request.cookies.getAll().some(c => c.name.includes('auth-token') || c.name.includes('sb-'))

  const isProtected = PROTECTED.some(p => pathname.startsWith(p))

  if (isProtected && !hasSession) {
    const url = request.nextUrl.clone()
    url.pathname = '/auth/login'
    url.searchParams.set('redirect', pathname)
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
