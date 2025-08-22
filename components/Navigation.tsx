'use client';

import Link from 'next/link';
import { useUser } from './UserStateProvider';

export default function Navigation() {
    const { user } = useUser();

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
            window.location.href = '/';
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <header className="sticky top-0 z-40 border-b border-gray-200 bg-white shadow-lg">
            <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-primaryDark rounded-xl flex items-center justify-center shadow-md">
                        <span className="text-white font-bold text-xl">P</span>
                    </div>
                    <span className="text-2xl font-bold text-text">
                        {process.env.NEXT_PUBLIC_APP_NAME || 'POS Billing'}
                    </span>
                </Link>

                {/* Main Navigation */}
                <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold">
                    <Link href="/" className="text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                        🏠 Home
                    </Link>
                    <Link href="/pos" className="text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                        🛒 POS System
                    </Link>
                    <Link href="/products" className="text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                        🏷️ Products
                    </Link>
                    <Link href="/customers" className="text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                        👥 Customers
                    </Link>
                    <Link href="/reports" className="text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                        📊 Reports
                    </Link>
                    {user?.role === 'MANAGER' && (
                        <Link href="/admin" className="text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                            ⚙️ Admin
                        </Link>
                    )}
                </nav>

                {/* Mobile Menu Button */}
                <div className="lg:hidden">
                    <button className="p-2 text-text hover:text-primary transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>

                {/* User Actions */}
                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-textLight hidden md:block">Welcome, {user.email}</span>
                            <Link
                                href="/profile"
                                className="px-4 py-2 text-sm font-medium text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-200 shadow-sm"
                            >
                                👤 Profile
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 text-sm font-medium text-text border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm"
                            >
                                🚪 Logout
                            </button>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-primary to-primaryDark rounded-lg hover:from-primaryDark hover:to-primary transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                            🔐 Login
                        </Link>
                    )}
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <div className="lg:hidden border-t border-gray-200 bg-white">
                <nav className="px-6 py-4 space-y-2">
                    <Link href="/" className="block text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                        🏠 Home
                    </Link>
                    <Link href="/pos" className="block text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                        🛒 POS System
                    </Link>
                    <Link href="/products" className="block text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                        🏷️ Products
                    </Link>
                    <Link href="/customers" className="block text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                        👥 Customers
                    </Link>
                    <Link href="/reports" className="block text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                        📊 Reports
                    </Link>
                    {user?.role === 'MANAGER' && (
                        <Link href="/admin" className="block text-text hover:text-primary transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-surface">
                            ⚙️ Admin
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
}
