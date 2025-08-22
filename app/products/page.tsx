'use client';

import { Card, CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

export default function ProductsPage() {
    const router = useRouter();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-text mb-2">Product Catalog</h1>
                <p className="text-textLight">Manage your product inventory and catalog</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push('/admin/products/new')}>
                    <CardBody>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-primary to-primaryDark rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">🏷️</span>
                            </div>
                            <h3 className="text-lg font-semibold text-text mb-2">Add Product</h3>
                            <p className="text-textLight mb-4">Create new products with details, pricing, and images</p>
                            <Button variant="primary" className="w-full">Add New Product</Button>
                        </div>
                    </CardBody>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push('/admin/inventory')}>
                    <CardBody>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-success to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">📦</span>
                            </div>
                            <h3 className="text-lg font-semibold text-text mb-2">Inventory</h3>
                            <p className="text-textLight mb-4">Track stock levels and manage inventory</p>
                            <Button variant="secondary" className="w-full">View Inventory</Button>
                        </div>
                    </CardBody>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push('/admin/categories')}>
                    <CardBody>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-warning to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">📊</span>
                            </div>
                            <h3 className="text-lg font-semibold text-text mb-2">Categories</h3>
                            <p className="text-textLight mb-4">Organize products into categories</p>
                            <Button variant="secondary" className="w-full">Manage Categories</Button>
                        </div>
                    </CardBody>
                </Card>
            </div>

            <Card>
                <CardBody>
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-primary to-primaryDark rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl text-white">🚀</span>
                        </div>
                        <h3 className="text-lg font-semibold text-text mb-2">Ready to get started?</h3>
                        <p className="text-textLight mb-4">Begin building your product catalog</p>
                        <Button
                            variant="primary"
                            onClick={() => router.push('/admin/products/new')}
                        >
                            Add Your First Product
                        </Button>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
