'use client';

import { useState, useEffect } from 'react';
import { Card, CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Product {
    id: string;
    name: string;
    sku: string;
    price: number;
    isActive: boolean;
    category?: {
        name: string;
    };
    inventory?: {
        stock: number;
    };
}

export default function ProductsPage() {
    const router = useRouter();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/admin/products')
            .then(res => res.json())
            .then(data => {
                setProducts(data.products || []);
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-text">Product Catalog</h1>
                    <p className="text-textLight mt-2">Manage your product inventory and catalog</p>
                </div>
                <div className="flex gap-3">
                    <Button
                        variant="secondary"
                        onClick={() => router.push('/admin/inventory')}
                    >
                        📦 View Inventory
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={() => router.push('/admin/categories')}
                    >
                        🏷️ Manage Categories
                    </Button>
                    <Button
                        variant="primary"
                        onClick={() => router.push('/admin/products/new')}
                    >
                        ➕ Add New Product
                    </Button>
                </div>
            </div>

            {loading ? (
                <Card>
                    <CardBody>
                        <div className="text-center py-8">
                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                            <p className="mt-2 text-gray-500">Loading products...</p>
                        </div>
                    </CardBody>
                </Card>
            ) : (
                <Card>
                    {products.length === 0 ? (
                        <CardBody>
                            <div className="text-center py-12">
                                <div className="w-16 h-16 bg-gradient-to-r from-primary to-primaryDark rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl text-white">📦</span>
                                </div>
                                <h3 className="text-lg font-semibold text-text mb-2">No products found</h3>
                                <p className="text-textLight mb-4">Start building your product catalog</p>
                                <Button
                                    variant="primary"
                                    onClick={() => router.push('/admin/products/new')}
                                >
                                    Add Your First Product
                                </Button>
                            </div>
                        </CardBody>
                    ) : (
                        <CardBody>
                            <div className="mb-4 flex justify-between items-center">
                                <h3 className="text-lg font-semibold text-text">Product List</h3>
                                <span className="text-sm text-textLight">{products.length} products</span>
                            </div>
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {products.map((product: Product) => (
                                        <tr key={product.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-10 w-10 flex-shrink-0">
                                                        <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                                                            <span className="text-sm text-gray-600">📦</span>
                                                        </div>
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                                        <div className="text-sm text-gray-500">{product.category?.name || 'No category'}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.sku}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{product.price}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${(product.inventory?.stock || 0) > 10 ? 'bg-green-100 text-green-800' :
                                                    (product.inventory?.stock || 0) > 0 ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-red-100 text-red-800'
                                                    }`}>
                                                    {product.inventory?.stock || 0}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${product.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                    }`}>
                                                    {product.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => router.push(`/admin/products/${product.id}/edit`)}
                                                    className="mr-2"
                                                >
                                                    ✏️ Edit
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-red-600 hover:text-red-700"
                                                >
                                                    🗑️ Delete
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </CardBody>
                    )}
                </Card>
            )}
        </div>
    );
}
