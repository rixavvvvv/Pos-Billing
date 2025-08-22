'use client';

import { useState, useEffect } from 'react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface InventoryItem {
    id: string;
    stock: number;
    reorderPoint: number;
    lowStockThreshold: number;
    product: {
        id: string;
        name: string;
        sku: string;
        price: number;
        category?: {
            name: string;
        };
    };
}

export default function InventoryPage() {
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState<string | null>(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newItem, setNewItem] = useState({
        productId: '',
        stock: '',
        reorderPoint: '10',
        lowStockThreshold: '5'
    });

    useEffect(() => {
        fetchInventory();
    }, []);

    const fetchInventory = async () => {
        try {
            const response = await fetch('/api/admin/inventory');
            if (response.ok) {
                const data = await response.json();
                setInventory(data.inventory || []);
            }
        } catch (error) {
            console.error('Failed to fetch inventory:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateStock = async (itemId: string, newStock: number) => {
        setUpdating(itemId);
        try {
            const response = await fetch(`/api/admin/inventory/${itemId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ stock: newStock })
            });

            if (response.ok) {
                setInventory(prev => prev.map(item =>
                    item.id === itemId ? { ...item, stock: newStock } : item
                ));
            } else {
                alert('Failed to update stock');
            }
        } catch (error) {
            alert('Failed to update stock');
        } finally {
            setUpdating(null);
        }
    };

    const getStockStatus = (stock: number, lowStockThreshold: number) => {
        if (stock === 0) return { status: 'Out of Stock', color: 'bg-red-100 text-red-800' };
        if (stock <= lowStockThreshold) return { status: 'Low Stock', color: 'bg-yellow-100 text-yellow-800' };
        return { status: 'In Stock', color: 'bg-green-100 text-green-800' };
    };

    if (loading) {
        return (
            <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="mt-2 text-gray-500">Loading inventory...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-text">Inventory Management</h1>
                    <p className="text-textLight mt-2">Track stock levels and manage inventory</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    {showAddForm ? 'Cancel' : '➕ Add Inventory Item'}
                </Button>
            </div>

            {showAddForm && (
                <Card>
                    <CardHeader title="Add New Inventory Item" />
                    <CardBody>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Product ID
                                </label>
                                <input
                                    type="text"
                                    value={newItem.productId}
                                    onChange={(e) => setNewItem(prev => ({ ...prev, productId: e.target.value }))}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                    placeholder="Enter product ID"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Initial Stock
                                </label>
                                <input
                                    type="number"
                                    value={newItem.stock}
                                    onChange={(e) => setNewItem(prev => ({ ...prev, stock: e.target.value }))}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Reorder Point
                                </label>
                                <input
                                    type="number"
                                    value={newItem.reorderPoint}
                                    onChange={(e) => setNewItem(prev => ({ ...prev, reorderPoint: e.target.value }))}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                    placeholder="10"
                                />
                            </div>
                            <div className="flex items-end">
                                <Button
                                    variant="primary"
                                    className="w-full"
                                    onClick={() => {
                                        // This would typically create a new inventory item
                                        alert('Add inventory item functionality would be implemented here');
                                        setShowAddForm(false);
                                    }}
                                >
                                    Add Item
                                </Button>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            )}

            <Card>
                <CardHeader title="Inventory Overview" />
                <CardBody>
                    {inventory.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-gradient-to-r from-primary to-primaryDark rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl text-white">📦</span>
                            </div>
                            <h3 className="text-lg font-semibold text-text mb-2">No inventory items found</h3>
                            <p className="text-textLight mb-4">Start by adding products to your inventory</p>
                            <Button
                                variant="primary"
                                onClick={() => setShowAddForm(true)}
                            >
                                Add Inventory Item
                            </Button>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Stock</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reorder Point</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {inventory.map((item: InventoryItem) => {
                                        const stockStatus = getStockStatus(item.stock, item.lowStockThreshold);
                                        return (
                                            <tr key={item.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="h-10 w-10 flex-shrink-0">
                                                            <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                                                                <span className="text-sm text-gray-600">📦</span>
                                                            </div>
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-medium text-gray-900">{item.product.name}</div>
                                                            <div className="text-sm text-gray-500">{item.product.category?.name || 'No category'}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.product.sku}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center space-x-2">
                                                        <span className="text-sm font-medium text-gray-900">{item.stock}</span>
                                                        {updating === item.id ? (
                                                            <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                                                        ) : (
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => {
                                                                    const newStock = prompt(`Enter new stock for ${item.product.name}:`, item.stock.toString());
                                                                    if (newStock !== null && !isNaN(Number(newStock))) {
                                                                        updateStock(item.id, Number(newStock));
                                                                    }
                                                                }}
                                                            >
                                                                ✏️
                                                            </Button>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${stockStatus.color}`}>
                                                        {stockStatus.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.reorderPoint}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => {
                                                            const newReorderPoint = prompt(`Enter new reorder point for ${item.product.name}:`, item.reorderPoint.toString());
                                                            if (newReorderPoint !== null && !isNaN(Number(newReorderPoint))) {
                                                                // Update reorder point logic would go here
                                                                alert('Reorder point update functionality would be implemented here');
                                                            }
                                                        }}
                                                    >
                                                        ⚙️
                                                    </Button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardBody>
            </Card>
        </div>
    );
}
