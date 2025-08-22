import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/lib/auth/withAuth';

export const GET = withAuth(async () => {
    try {
        const products = await prisma.product.findMany({
            include: {
                inventory: true,
                category: true
            },
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json({ products });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}, 'MANAGER');

export const POST = withAuth(async (user, req) => {
    try {
        const body = await req.json();
        const { name, sku, price, cost, categoryId, taxRate = 0, barcode } = body;

        if (!name || !sku || !price) {
            return NextResponse.json({ error: 'Name, SKU, and price are required' }, { status: 400 });
        }

        const product = await prisma.product.create({
            data: {
                name,
                sku,
                price: parseFloat(price),
                cost: parseFloat(cost || 0),
                categoryId: categoryId || null,
                taxRate: parseFloat(taxRate),
                barcode: barcode || null,
                isActive: true,
                images: [],
                inventory: {
                    create: {
                        stock: 0,
                        reorderPoint: 10,
                        lowStockThreshold: 5,
                    }
                }
            },
            include: {
                inventory: true,
                category: true
            }
        });

        return NextResponse.json({ product }, { status: 201 });
    } catch (error) {
        if (error.code === 'P2002') {
            return NextResponse.json({ error: 'SKU or barcode already exists' }, { status: 400 });
        }
        return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
    }
}, 'MANAGER');
