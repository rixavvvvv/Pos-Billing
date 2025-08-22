import { NextResponse } from 'next/server';
import { getCurrentUser } from './guards';

type Role = 'CASHIER' | 'MANAGER';

export function withAuth<T extends (user: any, req: Request) => Promise<Response>>(
  handler: T,
  requiredRole?: Role,
) {
  return async (req: Request) => {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (requiredRole === 'MANAGER' && user.role !== 'MANAGER') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    return handler(user, req);
  };
}