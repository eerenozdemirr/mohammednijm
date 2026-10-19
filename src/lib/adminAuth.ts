import { createHmac, timingSafeEqual } from 'crypto';
import { NextRequest } from 'next/server';

export const ADMIN_COOKIE = 'admin_session';

// ADMIN_PASSWORD env'i tanımlıysa o kullanılır, yoksa eski şifre geçerli kalır
function getPassword() {
  return process.env.ADMIN_PASSWORD || 'alipalastine123';
}

function sign(password: string) {
  return createHmac('sha256', password).update('mohammednijm-admin-session-v1').digest('hex');
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

export function checkPassword(input: string) {
  return safeEqual(sign(input), sign(getPassword()));
}

export function createSessionToken() {
  return sign(getPassword());
}

export function isAdmin(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  return !!token && safeEqual(token, createSessionToken());
}
