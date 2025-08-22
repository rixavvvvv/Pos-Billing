import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const ACCESS_TOKEN_NAME = 'pos_access';
const REFRESH_TOKEN_NAME = 'pos_refresh';

const ACCESS_EXPIRES_SECONDS = 60 * 15; // 15 minutes
const REFRESH_EXPIRES_SECONDS = 60 * 60 * 24 * 7; // 7 days

type JwtPayload = {
  sub: string; // user id
  role: 'CASHIER' | 'MANAGER';
};

export function signAccessToken(payload: JwtPayload) {
  const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: ACCESS_EXPIRES_SECONDS,
  });
  return token;
}

export function signRefreshToken(payload: JwtPayload) {
  const token = jwt.sign(payload, process.env.JWT_REFRESH_SECRET as string, {
    expiresIn: REFRESH_EXPIRES_SECONDS,
  });
  return token;
}

export function verifyAccessToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
  } catch {
    return null;
  }
}

export function verifyRefreshToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET as string) as JwtPayload;
  } catch {
    return null;
  }
}

export async function setAuthCookies(access: string, refresh: string) {
  const c = await cookies();
  const secure = process.env.NODE_ENV === 'production';
  c.set(ACCESS_TOKEN_NAME, access, {
    httpOnly: true,
    sameSite: 'lax',
    secure,
    path: '/',
    maxAge: ACCESS_EXPIRES_SECONDS,
  });
  c.set(REFRESH_TOKEN_NAME, refresh, {
    httpOnly: true,
    sameSite: 'lax',
    secure,
    path: '/',
    maxAge: REFRESH_EXPIRES_SECONDS,
  });
}

export async function clearAuthCookies() {
  const c = await cookies();
  c.delete(ACCESS_TOKEN_NAME);
  c.delete(REFRESH_TOKEN_NAME);
}

export async function readTokensFromCookies(): Promise<{ access?: string; refresh?: string }> {
  const c = await cookies();
  const access = c.get(ACCESS_TOKEN_NAME)?.value;
  const refresh = c.get(REFRESH_TOKEN_NAME)?.value;
  return { access, refresh };
}