'use client';

import { useState, useEffect } from 'react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface Customer {
    id: string;
    name: string;
    phone?: string;
    email?: string;
    loyaltyPoints: number;
    createdAt: string;
}

export default function CustomerManagement() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isAddingCustomer, setIsAddingCustomer] = useState(false);
    const [newCustomer, setNewCustomer] = useState({
        name: '',
        phone: '',
        email: '',
    });

    // Mock data for demonstration
    useEffect(() => {
        setCustomers([
            {
                id: '1',
                name: 'Rishabh Shrivastav',
                phone: '9682852240',
                email: 'shrivastavrishabh003@gmail.com',
                loyaltyPoints: 150,
                createdAt: '2024-01-15',
            },
        ]);
    }, []);

    const filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone?.includes(searchTerm) ||
        customer.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAddCustomer = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCustomer.name.trim()) return;

        const customer: Customer = {
            id: Date.now().toString(),
            name: newCustomer.name,
            phone: newCustomer.phone || undefined,
            email: newCustomer.email || undefined,
            loyaltyPoints: 0,
            createdAt: new Date().toISOString().split('T')[0],
        };

        setCustomers([...customers, customer]);
        setNewCustomer({ name: '', phone: '', email: '' });
        setIsAddingCustomer(false);
    };

    const updateLoyaltyPoints = (customerId: string, points: number) => {
        setCustomers(customers.map(customer =>
            customer.id === customerId
                ? { ...customer, loyaltyPoints: Math.max(0, customer.loyaltyPoints + points) }
                : customer
        ));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Customer Management</h2>
                <Button
                    onClick={() => setIsAddingCustomer(true)}
                    variant="primary"
                >
                    Add Customer
                </Button>
            </div>

            {/* Search */}
            <div className="relative">
                <input
                    type="text"
                    placeholder="Search customers by name, phone, or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                />
                <svg
                    className="absolute left-3 top-3.5 h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>

            {/* Add Customer Modal */}
            {isAddingCustomer && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Customer</h3>
                        <form onSubmit={handleAddCustomer} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                                <input
                                    type="text"
                                    required
                                    value={newCustomer.name}
                                    onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                <input
                                    type="tel"
                                    value={newCustomer.phone}
                                    onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    value={newCustomer.email}
                                    onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                />
                            </div>
                            <div className="flex gap-3">
                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="flex-1"
                                >
                                    Add Customer
                                </Button>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => setIsAddingCustomer(false)}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Customers List */}
            <div className="grid gap-4">
                {filteredCustomers.map((customer) => (
                    <Card key={customer.id} className="hover:shadow-lg transition-shadow">
                        <CardBody>
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold text-gray-900">{customer.name}</h3>
                                    <div className="text-sm text-gray-600 space-y-1 mt-1">
                                        {customer.phone && <p>📞 {customer.phone}</p>}
                                        {customer.email && <p>✉️ {customer.email}</p>}
                                        <p>🎯 Loyalty Points: <span className="font-semibold text-primary">{customer.loyaltyPoints}</span></p>
                                        <p>📅 Member since: {customer.createdAt}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <Button
                                        onClick={() => updateLoyaltyPoints(customer.id, 10)}
                                        variant="ghost"
                                        className="text-green-600 hover:text-green-700"
                                    >
                                        +10 Points
                                    </Button>
                                    <Button
                                        onClick={() => updateLoyaltyPoints(customer.id, -10)}
                                        variant="ghost"
                                        className="text-red-600 hover:text-red-700"
                                    >
                                        -10 Points
                                    </Button>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                ))}
            </div>

            {filteredCustomers.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <p className="text-lg font-medium">No customers found</p>
                    <p className="text-sm">Try adjusting your search terms or add a new customer.</p>
                </div>
            )}
        </div>
    );
}
