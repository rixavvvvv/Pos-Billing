import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/lib/auth/withAuth';

export const PUT = withAuth(async (user, req, { params }) => {
    try {
        const { id } = params;
        const { isActive } = await req.json();

        if (typeof isActive !== 'boolean') {
            return NextResponse.json({ error: 'isActive must be a boolean' }, { status: 400 });
        }

        // Check if category exists
        const existingCategory = await prisma.category.findUnique({
            where: { id }
        });

        if (!existingCategory) {
            return NextResponse.json({ error: 'Category not found' }, { status: 404 });
        }

        // Update the category status
        const updatedCategory = await prisma.category.update({
            where: { id },
            data: { isActive },
            include: {
                _count: {
                    select: { products: true }
                }
            }
        });

        return NextResponse.json({ category: updatedCategory });
    } catch (error) {
        console.error('Toggle category status error:', error);
        return NextResponse.json({ error: 'Failed to update category status' }, { status: 500 });
    }
}, 'MANAGER');
