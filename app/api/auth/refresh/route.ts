import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { readTokensFromCookies, verifyRefreshToken, signAccessToken, setAuthCookies } from '@/lib/auth/tokens';

export async function POST() {
  const { refresh } = await readTokensFromCookies();
  if (!refresh) {
    return NextResponse.json({ error: 'No refresh token' }, { status: 401 });
  }
  const payload = verifyRefreshToken(refresh);
  if (!payload) {
    return NextResponse.json({ error: 'Invalid refresh token' }, { status: 401 });
  }
  const user = await prisma.user.findUnique({ where: { id: payload.sub } });
  if (!user || !user.isActive) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }
  const access = signAccessToken({ sub: user.id, role: user.role });
  await setAuthCookies(access, refresh);
  return NextResponse.json({ ok: true });
}