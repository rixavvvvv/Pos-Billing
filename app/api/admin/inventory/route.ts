import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/lib/auth/withAuth';

export const GET = withAuth(async () => {
    try {
        const inventory = await prisma.inventory.findMany({
            include: {
                product: {
                    include: {
                        category: true
                    }
                }
            },
            orderBy: {
                stock: 'asc' // Show low stock items first
            }
        });
        return NextResponse.json({ inventory });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch inventory' }, { status: 500 });
    }
}, 'MANAGER');
