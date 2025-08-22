'use client';

import { useState, useEffect } from 'react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface Category {
    id: string;
    name: string;
    isActive: boolean;
    _count: {
        products: number;
    };
}

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newCategory, setNewCategory] = useState({ name: '' });
    const [adding, setAdding] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await fetch('/api/admin/categories');
            if (response.ok) {
                const data = await response.json();
                setCategories(data.categories || []);
            }
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCategory.name.trim()) return;

        setAdding(true);
        try {
            const response = await fetch('/api/admin/categories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: newCategory.name.trim() })
            });

            if (response.ok) {
                const data = await response.json();
                setCategories(prev => [...prev, data.category]);
                setNewCategory({ name: '' });
                setShowAddForm(false);
            } else {
                const error = await response.json();
                alert(error.error || 'Failed to create category');
            }
        } catch (error) {
            alert('Failed to create category');
        } finally {
            setAdding(false);
        }
    };

    const toggleCategoryStatus = async (categoryId: string, currentStatus: boolean) => {
        try {
            const response = await fetch(`/api/admin/categories/${categoryId}/toggle-status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isActive: !currentStatus })
            });

            if (response.ok) {
                setCategories(prev => prev.map(cat =>
                    cat.id === categoryId ? { ...cat, isActive: !currentStatus } : cat
                ));
            } else {
                alert('Failed to update category status');
            }
        } catch (error) {
            alert('Failed to update category status');
        }
    };

    if (loading) {
        return (
            <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="mt-2 text-gray-500">Loading categories...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-text">Category Management</h1>
                    <p className="text-textLight mt-2">Organize your products into categories</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    {showAddForm ? 'Cancel' : '➕ Add Category'}
                </Button>
            </div>

            {showAddForm && (
                <Card>
                    <CardHeader title="Add New Category" />
                    <CardBody>
                        <form onSubmit={handleAddCategory} className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Category Name
                                </label>
                                <input
                                    type="text"
                                    value={newCategory.name}
                                    onChange={(e) => setNewCategory({ name: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                    placeholder="Enter category name"
                                    required
                                />
                            </div>
                            <div className="flex items-end">
                                <Button
                                    type="submit"
                                    variant="primary"
                                    disabled={adding || !newCategory.name.trim()}
                                >
                                    {adding ? 'Adding...' : 'Add Category'}
                                </Button>
                            </div>
                        </form>
                    </CardBody>
                </Card>
            )}

            <Card>
                <CardHeader title="Categories Overview" />
                <CardBody>
                    {categories.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-gradient-to-r from-primary to-primaryDark rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl text-white">🏷️</span>
                            </div>
                            <h3 className="text-lg font-semibold text-text mb-2">No categories found</h3>
                            <p className="text-textLight mb-4">Start organizing your products</p>
                            <Button
                                variant="primary"
                                onClick={() => setShowAddForm(true)}
                            >
                                Add Your First Category
                            </Button>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Products</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {categories.map((category: Category) => (
                                        <tr key={category.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-10 w-10 flex-shrink-0">
                                                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-primary to-primaryDark flex items-center justify-center">
                                                            <span className="text-sm text-white font-semibold">
                                                                {category.name.charAt(0).toUpperCase()}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{category.name}</div>
                                                        <div className="text-sm text-gray-500">ID: {category.id}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                    {category._count.products} products
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${category.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {category.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => toggleCategoryStatus(category.id, category.isActive)}
                                                    className="mr-2"
                                                >
                                                    {category.isActive ? '🔄 Deactivate' : '✅ Activate'}
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-red-600 hover:text-red-700"
                                                    onClick={() => {
                                                        if (category._count.products > 0) {
                                                            alert(`Cannot delete category with ${category._count.products} products. Remove all products first.`);
                                                        } else {
                                                            if (confirm(`Are you sure you want to delete "${category.name}"?`)) {
                                                                // Delete category logic would go here
                                                                alert('Delete category functionality would be implemented here');
                                                            }
                                                        }
                                                    }}
                                                >
                                                    🗑️ Delete
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardBody>
            </Card>
        </div>
    );
}
