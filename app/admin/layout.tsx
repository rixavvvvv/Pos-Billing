import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/guards';
import Link from 'next/link';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const user = await getCurrentUser();
    if (!user || user.role !== 'MANAGER') redirect('/');

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <nav className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">A</span>
                            </div>
                            <h1 className="text-xl font-bold text-gray-900">Admin Panel</h1>
                        </div>

                        <div className="flex items-center space-x-1">
                            <Link
                                href="/admin"
                                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-200"
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/admin/users"
                                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-200"
                            >
                                Users
                            </Link>
                            <Link
                                href="/admin/products"
                                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-200"
                            >
                                Products
                            </Link>
                            <Link
                                href="/admin/categories"
                                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-200"
                            >
                                Categories
                            </Link>
                            <Link
                                href="/admin/inventory"
                                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-200"
                            >
                                Inventory
                            </Link>
                            <Link
                                href="/"
                                className="ml-4 px-4 py-2 text-sm font-medium text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-200"
                            >
                                ← Back to POS
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto p-6">
                {children}
            </div>
        </div>
    );
}
