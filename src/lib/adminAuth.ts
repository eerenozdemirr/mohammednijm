import { createHmac, timingSafeEqual } from 'crypto';
import { NextRequest } from 'next/server';

export const ADMIN_COOKIE = 'admin_session';

// Şifre sadece env'den okunur; tanımlı değilse hiç kimse giriş yapamaz
function getPassword() {
  return process.env.ADMIN_PASSWORD || '';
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
  if (!getPassword()) return false;
  return safeEqual(sign(input), sign(getPassword()));
}

export function createSessionToken() {
  return sign(getPassword());
}

export function isAdmin(request: NextRequest) {
  if (!getPassword()) return false;
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  return !!token && safeEqual(token, createSessionToken());
}
