import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, checkPassword, createSessionToken, isAdmin } from '@/lib/adminAuth';

// POST - Giriş yap, oturum cookie'si ver
export async function POST(request: NextRequest) {
  const { password } = await request.json().catch(() => ({ password: '' }));

  if (typeof password !== 'string' || !checkPassword(password)) {
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}

// GET - Oturum geçerli mi?
export async function GET(request: NextRequest) {
  return NextResponse.json({ authenticated: isAdmin(request) });
}

// DELETE - Çıkış yap
export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(ADMIN_COOKIE);
  return response;
}
