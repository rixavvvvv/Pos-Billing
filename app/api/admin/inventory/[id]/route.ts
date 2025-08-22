import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/lib/auth/withAuth';

export const PATCH = withAuth(async (user, req, { params }: { params: { id: string } }) => {
    try {
        const { id } = params;
        const { stock, reorderPoint, lowStockThreshold } = await req.json();

        if (!id) {
            return NextResponse.json({ error: 'Inventory ID is required' }, { status: 400 });
        }

        const updateData: any = {};
        if (stock !== undefined) updateData.stock = parseInt(stock);
        if (reorderPoint !== undefined) updateData.reorderPoint = parseInt(reorderPoint);
        if (lowStockThreshold !== undefined) updateData.lowStockThreshold = parseInt(lowStockThreshold);

        if (Object.keys(updateData).length === 0) {
            return NextResponse.json({ error: 'No update data provided' }, { status: 400 });
        }

        // Prevent negative stock
        if (updateData.stock !== undefined && updateData.stock < 0) {
            return NextResponse.json({ error: 'Stock cannot be negative' }, { status: 400 });
        }

        const updatedInventory = await prisma.inventory.update({
            where: { id },
            data: updateData,
            include: {
                product: {
                    include: {
                        category: true
                    }
                }
            }
        });

        return NextResponse.json({ inventory: updatedInventory });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update inventory' }, { status: 500 });
    }
}, 'MANAGER');
