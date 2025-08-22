import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/lib/auth/withAuth';

type ItemInput = { productId: string; qty: number; unitPrice: number; taxRate: number };
type PaymentInput = { method: 'CASH' | 'CARD' | 'UPI' | 'SPLIT'; amount: number };

export const POST = withAuth(async (user, req) => {
    try {
        const body = await req.json();
        const items = (body.items || []) as ItemInput[];
        const discount = Number(body.discount || 0);
        const customerId = body.customerId || null;
        const payments = (body.payments || []) as PaymentInput[];

        if (!Array.isArray(items) || items.length === 0) {
            return NextResponse.json({ error: 'Items are required' }, { status: 400 });
        }
        if (!Array.isArray(payments) || payments.length === 0) {
            return NextResponse.json({ error: 'Payments are required' }, { status: 400 });
        }
        if (items.some(i => !i.productId || i.qty <= 0 || i.unitPrice < 0 || i.taxRate < 0)) {
            return NextResponse.json({ error: 'Invalid item data' }, { status: 400 });
        }
        if (payments.some(p => !p.method || p.amount <= 0)) {
            return NextResponse.json({ error: 'Invalid payment data' }, { status: 400 });
        }

        const productIds = items.map(i => i.productId);
        const products = await prisma.product.findMany({
            where: { id: { in: productIds }, isActive: true },
            include: { inventory: true },
        });
        if (products.length !== items.length) {
            return NextResponse.json({ error: 'One or more products invalid/inactive' }, { status: 400 });
        }

        let subtotal = 0;
        let tax = 0;
        for (const i of items) {
            subtotal += i.qty * i.unitPrice;
            tax += i.qty * i.unitPrice * (i.taxRate / 100);
        }
        const total = Math.max(0, subtotal + tax - discount);
        const paid = payments.reduce((s, p) => s + p.amount, 0);
        if (Math.abs(paid - total) > 0.01) {
            return NextResponse.json({ error: 'Payments do not sum to total' }, { status: 400 });
        }

        const order = await prisma.$transaction(async (tx) => {
            for (const i of items) {
                const prod = products.find(p => p.id === i.productId)!;
                const current = prod.inventory?.stock ?? 0;
                if (current < i.qty) throw new Error(`Insufficient stock for ${prod.name}`);
                await tx.inventory.update({
                    where: { productId: i.productId },
                    data: { stock: current - i.qty },
                });
            }

            const created = await tx.order.create({
                data: {
                    userId: user.id,
                    customerId,
                    status: 'COMPLETED',
                    subtotal: subtotal.toFixed(2) as any,
                    tax: tax.toFixed(2) as any,
                    discount: discount.toFixed(2) as any,
                    total: total.toFixed(2) as any,
                    items: {
                        create: items.map(i => ({
                            productId: i.productId,
                            quantity: i.qty,
                            unitPrice: i.unitPrice.toFixed(2) as any,
                            taxRate: i.taxRate.toFixed(2) as any,
                            lineTotal: (i.qty * i.unitPrice * (1 + i.taxRate / 100)).toFixed(2) as any,
                        })),
                    },
                    payments: {
                        create: payments.map(p => ({ method: p.method, amount: p.amount.toFixed(2) as any, meta: null })),
                    },
                },
                include: { items: true, payments: true },
            });

            await tx.auditLog.create({
                data: {
                    actorId: user.id,
                    action: 'CREATE',
                    entity: 'Order',
                    entityId: created.id,
                    before: null,
                    after: { order: created },
                },
            });

            return created;
        });

        return NextResponse.json({ order }, { status: 201 });
    } catch (e: any) {
        const msg = e?.message?.includes('Insufficient stock') ? e.message : 'Failed to create order';
        return NextResponse.json({ error: msg }, { status: 400 });
    }
});



