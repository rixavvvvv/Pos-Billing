'use client';

import CustomerManagement from '@/components/CustomerManagement';

export default function CustomersPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-text mb-2">Customer Management</h1>
                <p className="text-textLight">Manage your customer database and loyalty programs</p>
            </div>

            <CustomerManagement />
        </div>
    );
}
