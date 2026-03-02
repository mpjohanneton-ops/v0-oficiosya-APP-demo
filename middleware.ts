import { type NextRequest, NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  // Allow all routes through - auth protection can be added later with Supabase
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
