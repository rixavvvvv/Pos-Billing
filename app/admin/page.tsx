import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';
import CustomerManagement from '@/components/CustomerManagement';

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
                <p className="text-gray-600">Manage your POS system, view analytics, and monitor business performance.</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="hover:shadow-lg transition-shadow">
                    <CardBody>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Total Sales</p>
                                <p className="text-2xl font-bold text-gray-900">₹45,230</p>
                                <p className="text-sm text-green-600">+12.5% from last month</p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">💰</span>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                    <CardBody>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Orders</p>
                                <p className="text-2xl font-bold text-gray-900">1,234</p>
                                <p className="text-sm text-green-600">+8.2% from last month</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📦</span>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                    <CardBody>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Customers</p>
                                <p className="text-2xl font-bold text-gray-900">567</p>
                                <p className="text-sm text-green-600">+15.3% from last month</p>
                            </div>
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">👥</span>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                    <CardBody>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Products</p>
                                <p className="text-2xl font-bold text-gray-900">89</p>
                                <p className="text-sm text-orange-600">3 low stock alerts</p>
                            </div>
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">🏷️</span>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Analytics Dashboard */}
            <Card>
                <CardBody>
                    <AnalyticsDashboard />
                </CardBody>
            </Card>

            {/* Customer Management */}
            <Card>
                <CardBody>
                    <CustomerManagement />
                </CardBody>
            </Card>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader title="Recent Orders" />
                    <CardBody>
                        <div className="space-y-3">
                            {[
                                { id: '#ORD-001', customer: 'John Doe', amount: '₹125.50', status: 'Completed', time: '2 min ago' },
                                { id: '#ORD-002', customer: 'Jane Smith', amount: '₹89.99', status: 'Processing', time: '5 min ago' },
                                { id: '#ORD-003', customer: 'Mike Johnson', amount: '₹234.75', status: 'Completed', time: '12 min ago' },
                                { id: '#ORD-004', customer: 'Sarah Wilson', amount: '₹67.25', status: 'Pending', time: '18 min ago' },
                                { id: '#ORD-005', customer: 'David Brown', amount: '₹189.99', status: 'Completed', time: '25 min ago' },
                            ].map((order) => (
                                <div key={order.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                                    <div>
                                        <div className="font-medium text-gray-900">{order.id}</div>
                                        <div className="text-sm text-gray-600">{order.customer}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-medium text-primary">{order.amount}</div>
                                        <div className="text-sm text-gray-600">{order.time}</div>
                                    </div>
                                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                        order.status === 'Processing' ? 'bg-blue-100 text-blue-800' :
                                            'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {order.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardBody>
                </Card>

                <Card>
                    <CardHeader title="System Alerts" />
                    <CardBody>
                        <div className="space-y-3">
                            {[
                                { type: 'warning', message: 'Low stock alert: USB Cable (5 remaining)', time: '5 min ago' },
                                { type: 'info', message: 'Daily backup completed successfully', time: '1 hour ago' },
                                { type: 'success', message: 'New user registered: cashier@store.com', time: '2 hours ago' },
                                { type: 'warning', message: 'Payment gateway maintenance scheduled', time: '4 hours ago' },
                                { type: 'info', message: 'Monthly report generated and sent', time: '1 day ago' },
                            ].map((alert, index) => (
                                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                                    <div className={`w-2 h-2 rounded-full mt-2 ${alert.type === 'warning' ? 'bg-yellow-500' :
                                        alert.type === 'info' ? 'bg-blue-500' :
                                            alert.type === 'success' ? 'bg-green-500' :
                                                'bg-red-500'
                                        }`} />
                                    <div className="flex-1">
                                        <p className="text-sm text-gray-900">{alert.message}</p>
                                        <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader title="Quick Actions" />
                <CardBody>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <button className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center">
                            <div className="text-2xl mb-2">📊</div>
                            <div className="text-sm font-medium">Generate Report</div>
                        </button>
                        <button className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center">
                            <div className="text-2xl mb-2">👥</div>
                            <div className="text-sm font-medium">Add User</div>
                        </button>
                        <button className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center">
                            <div className="text-2xl mb-2">🏷️</div>
                            <div className="text-sm font-medium">Add Product</div>
                        </button>
                        <button className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center">
                            <div className="text-2xl mb-2">⚙️</div>
                            <div className="text-sm font-medium">Settings</div>
                        </button>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
