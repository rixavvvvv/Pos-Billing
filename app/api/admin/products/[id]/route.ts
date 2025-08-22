import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/lib/auth/withAuth';

export const GET = withAuth(async (user, req, { params }) => {
    try {
        const { id } = params;

        const product = await prisma.product.findUnique({
            where: { id },
            include: {
                inventory: true,
                category: true
            }
        });

        if (!product) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        return NextResponse.json({ product });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
    }
}, 'MANAGER');

export const PUT = withAuth(async (user, req, { params }) => {
    try {
        const { id } = params;
        const body = await req.json();
        const { name, sku, price, cost, categoryId, taxRate = 0, barcode, description, isActive } = body;

        if (!name || !sku || !price) {
            return NextResponse.json({ error: 'Name, SKU, and price are required' }, { status: 400 });
        }

        // Check if product exists
        const existingProduct = await prisma.product.findUnique({
            where: { id }
        });

        if (!existingProduct) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        // Check if SKU is already taken by another product
        if (sku !== existingProduct.sku) {
            const skuExists = await prisma.product.findUnique({
                where: { sku }
            });
            if (skuExists) {
                return NextResponse.json({ error: 'SKU already exists' }, { status: 400 });
            }
        }

        // Check if barcode is already taken by another product
        if (barcode && barcode !== existingProduct.barcode) {
            const barcodeExists = await prisma.product.findUnique({
                where: { barcode }
            });
            if (barcodeExists) {
                return NextResponse.json({ error: 'Barcode already exists' }, { status: 400 });
            }
        }

        const updatedProduct = await prisma.product.update({
            where: { id },
            data: {
                name,
                sku,
                price: parseFloat(price),
                cost: parseFloat(cost || 0),
                categoryId: categoryId || null,
                taxRate: parseFloat(taxRate),
                barcode: barcode || null,
                description: description || '',
                isActive
            },
            include: {
                inventory: true,
                category: true
            }
        });

        return NextResponse.json({ product: updatedProduct });
    } catch (error) {
        console.error('Update product error:', error);
        return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
    }
}, 'MANAGER');

export const DELETE = withAuth(async (user, req, { params }) => {
    try {
        const { id } = params;

        // Check if product exists
        const existingProduct = await prisma.product.findUnique({
            where: { id }
        });

        if (!existingProduct) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        // Delete the product (this will also delete related inventory due to cascade)
        await prisma.product.delete({
            where: { id }
        });

        return NextResponse.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Delete product error:', error);
        return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
    }
}, 'MANAGER');
