'use client';

import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

export default function ReportsPage() {
    const router = useRouter();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-text mb-2">Reports & Analytics</h1>
                <p className="text-textLight">Comprehensive business insights and performance metrics</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => alert('Sales Report - Coming Soon!')}>
                    <CardBody>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-primary to-primaryDark rounded-xl flex items-center justify-center mx-auto mb-3">
                                <span className="text-xl">📊</span>
                            </div>
                            <h3 className="text-lg font-semibold text-text">Sales Report</h3>
                            <p className="text-sm text-textLight mt-2">View sales performance</p>
                        </div>
                    </CardBody>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push('/admin/inventory')}>
                    <CardBody>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-success to-green-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                                <span className="text-xl">📦</span>
                            </div>
                            <h3 className="text-lg font-semibold text-text">Inventory Report</h3>
                            <p className="text-sm text-textLight mt-2">Track stock levels</p>
                        </div>
                    </CardBody>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push('/customers')}>
                    <CardBody>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-warning to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                                <span className="text-xl">👥</span>
                            </div>
                            <h3 className="text-lg font-semibold text-text">Customer Report</h3>
                            <p className="text-sm text-textLight mt-2">Customer insights</p>
                        </div>
                    </CardBody>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => alert('Financial Report - Coming Soon!')}>
                    <CardBody>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-accent to-red-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                                <span className="text-xl">💰</span>
                            </div>
                            <h3 className="text-lg font-semibold text-text">Financial Report</h3>
                            <p className="text-sm text-textLight mt-2">Revenue & expenses</p>
                        </div>
                    </CardBody>
                </Card>
            </div>

            <Card>
                <CardHeader title="Quick Actions" />
                <CardBody>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button
                            variant="primary"
                            onClick={() => router.push('/admin')}
                            className="w-full"
                        >
                            📊 View Dashboard
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={() => router.push('/admin/products')}
                            className="w-full"
                        >
                            🏷️ Product Catalog
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={() => router.push('/admin/inventory')}
                            className="w-full"
                        >
                            📦 Inventory Status
                        </Button>
                    </div>
                </CardBody>
            </Card>

            <Card>
                <CardBody>
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-primary to-primaryDark rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl text-white">📈</span>
                        </div>
                        <h3 className="text-lg font-semibold text-text mb-2">Advanced Analytics Coming Soon</h3>
                        <p className="text-textLight mb-4">We're working on comprehensive analytics and reporting features</p>
                        <div className="flex gap-3 justify-center">
                            <Button
                                variant="primary"
                                onClick={() => router.push('/admin')}
                            >
                                View Admin Dashboard
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => router.push('/pos')}
                            >
                                Go to POS
                            </Button>
                        </div>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
