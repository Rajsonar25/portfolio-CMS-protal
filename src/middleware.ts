import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'super-secret-key-change-me-in-production-123456789'
);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('session')?.value;

  let isVerified = false;
  if (token) {
    try {
      await jwtVerify(token, JWT_SECRET);
      isVerified = true;
    } catch (e) {
      isVerified = false;
    }
  }

  // Protected Routes: /editor/*
  if (pathname.startsWith('/editor')) {
    if (!isVerified) {
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Auth Routes: /login, /signup
  if (pathname === '/login' || pathname === '/signup') {
    if (isVerified) {
      const editorUrl = new URL('/editor/personal', request.url);
      return NextResponse.redirect(editorUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/editor/:path*', '/login', '/signup'],
};
