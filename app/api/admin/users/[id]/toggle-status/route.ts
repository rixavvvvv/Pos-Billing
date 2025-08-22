import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { withAuth } from '@/lib/auth/withAuth';

export const PATCH = withAuth(async (user, req, { params }: { params: { id: string } }) => {
    try {
        const { id } = params;

        if (!id) {
            return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
        }

        // Prevent deactivating yourself
        if (id === user.id) {
            return NextResponse.json({ error: 'Cannot deactivate your own account' }, { status: 400 });
        }

        const existingUser = await prisma.user.findUnique({
            where: { id }
        });

        if (!existingUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const updatedUser = await prisma.user.update({
            where: { id },
            data: { isActive: !existingUser.isActive },
            select: {
                id: true,
                email: true,
                role: true,
                isActive: true,
                createdAt: true,
            }
        });

        return NextResponse.json({ user: updatedUser });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update user status' }, { status: 500 });
    }
}, 'MANAGER');
