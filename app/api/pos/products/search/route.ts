import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/lib/auth/withAuth';

export const GET = withAuth(async (_user, req) => {
    try {
        const { searchParams } = new URL(req.url);
        const q = searchParams.get('q')?.trim();
        if (!q) return NextResponse.json({ error: 'q is required' }, { status: 400 });

        const product = await prisma.product.findFirst({
            where: {
                isActive: true,
                OR: [
                    { barcode: q },
                    { sku: q },
                    { name: { contains: q, mode: 'insensitive' } },
                ],
            },
            include: { inventory: true },
            orderBy: { createdAt: 'desc' },
        });

        if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });

        return NextResponse.json({ product });
    } catch {
        return NextResponse.json({ error: 'Search failed' }, { status: 500 });
    }
});



