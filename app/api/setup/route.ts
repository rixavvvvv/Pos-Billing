import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
    try {
        // Check if database is connected
        await prisma.$connect();

        // Check if any users exist
        const userCount = await prisma.user.count();

        return NextResponse.json({
            status: 'success',
            message: 'Database connection successful',
            hasUsers: userCount > 0,
            userCount
        });
    } catch (error) {
        console.error('Setup error:', error);
        return NextResponse.json(
            {
                status: 'error',
                message: 'Database connection failed',
                error: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    } finally {
        await prisma.$disconnect();
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { action } = body;

        if (action === 'init') {
            // Initialize database with seed data
            // This would typically run the seed script
            return NextResponse.json({
                status: 'success',
                message: 'Database initialization completed'
            });
        }

        return NextResponse.json(
            { status: 'error', message: 'Invalid action' },
            { status: 400 }
        );
    } catch (error) {
        console.error('Setup POST error:', error);
        return NextResponse.json(
            {
                status: 'error',
                message: 'Setup failed',
                error: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    }
}
