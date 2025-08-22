import { prisma } from '@/lib/prisma';
import { readTokensFromCookies, verifyAccessToken, verifyRefreshToken } from './tokens';

export async function getCurrentUser() {
  const { access, refresh } = await readTokensFromCookies();
  if (!access && !refresh) return null;

  const accessPayload = access ? verifyAccessToken(access) : null;
  if (accessPayload) {
    const user = await prisma.user.findUnique({ where: { id: accessPayload.sub } });
    return user && user.isActive ? user : null;
  }

  // Try refresh flow - but don't modify cookies here
  if (refresh) {
    const refreshPayload = verifyRefreshToken(refresh);
    if (!refreshPayload) return null;

    const user = await prisma.user.findUnique({ where: { id: refreshPayload.sub } });
    if (!user || !user.isActive) return null;

    // Return user but don't set new cookies - this will be handled by the refresh API
    return user;
  }

  return null;
}

export function requireRole(userRole: 'CASHIER' | 'MANAGER', required: 'CASHIER' | 'MANAGER') {
  if (required === 'MANAGER' && userRole !== 'MANAGER') {
    return false;
  }
  return true;
}