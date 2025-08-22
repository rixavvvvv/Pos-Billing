import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/lib/auth/withAuth';

function startOfDay(date: Date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
}

export const GET = withAuth(async () => {
    try {
        const now = new Date();
        const from = startOfDay(now);

        const [ordersToday, inventories] = await Promise.all([
            prisma.order.findMany({
                where: { createdAt: { gte: from } },
                select: { total: true },
            }),
            prisma.inventory.findMany({
                select: { stock: true, lowStockThreshold: true },
            }),
        ]);

        const totalSales = ordersToday.reduce((sum, o: any) => sum + Number(o.total || 0), 0);
        const ordersCount = ordersToday.length;

        const lowStock = inventories.filter((inv) => {
            const stock = inv.stock ?? 0;
            const thr = inv.lowStockThreshold ?? 0;
            return stock === 0 || (thr > 0 && stock <= thr);
        }).length;

        return NextResponse.json({
            salesToday: Number(totalSales.toFixed(2)),
            ordersToday: ordersCount,
            lowStock,
        });
    } catch (e) {
        return NextResponse.json({ error: 'Failed to load summary' }, { status: 500 });
    }
}, 'MANAGER');


