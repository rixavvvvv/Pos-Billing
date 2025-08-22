'use client';

import { useState, useEffect } from 'react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

export default function AnalyticsDashboard() {
    const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');

    // Mock data for demonstration
    const salesData = {
        '7d': [1200, 1350, 980, 1450, 1600, 1400, 1750],
        '30d': Array.from({ length: 30 }, () => Math.floor(Math.random() * 1000) + 800),
        '90d': Array.from({ length: 90 }, () => Math.floor(Math.random() * 1000) + 800),
    };

    const labels = {
        '7d': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        '30d': Array.from({ length: 30 }, (_, i) => i + 1),
        '90d': Array.from({ length: 90 }, (_, i) => i + 1),
    };

    const lineChartData = {
        labels: labels[timeRange],
        datasets: [
            {
                label: 'Daily Sales (₹)',
                data: salesData[timeRange],
                borderColor: '#2C3E50',
                backgroundColor: 'rgba(44, 62, 80, 0.1)',
                tension: 0.4,
                fill: true,
            },
        ],
    };

    const barChartData = {
        labels: ['Electronics', 'Clothing', 'Food', 'Books', 'Home'],
        datasets: [
            {
                label: 'Sales by Category (₹)',
                data: [4500, 3200, 2800, 1900, 3600],
                backgroundColor: [
                    '#2C3E50',
                    '#3498DB',
                    '#E74C3C',
                    '#F39C12',
                    '#9B59B6',
                ],
            },
        ],
    };

    const doughnutData = {
        labels: ['Cash', 'Card', 'UPI', 'Split'],
        datasets: [
            {
                data: [35, 40, 20, 5],
                backgroundColor: [
                    '#2C3E50',
                    '#3498DB',
                    '#E74C3C',
                    '#F39C12',
                ],
                borderWidth: 2,
                borderColor: '#ffffff',
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: true,
                text: `Sales Analytics - Last ${timeRange === '7d' ? '7 Days' : timeRange === '30d' ? '30 Days' : '90 Days'}`,
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)',
                },
            },
            x: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)',
                },
            },
        },
    };

    const stats = [
        {
            title: 'Total Sales',
            value: '₹12,450',
            change: '+12.5%',
            changeType: 'positive',
            icon: '💰',
        },
        {
            title: 'Orders',
            value: '156',
            change: '+8.2%',
            changeType: 'positive',
            icon: '📦',
        },
        {
            title: 'Customers',
            value: '89',
            change: '+15.3%',
            changeType: 'positive',
            icon: '👥',
        },
        {
            title: 'Avg. Order',
            value: '₹79.8',
            change: '+5.1%',
            changeType: 'positive',
            icon: '📊',
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
                <div className="flex gap-2">
                    {(['7d', '30d', '90d'] as const).map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${timeRange === range
                                ? 'bg-primary text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : '90 Days'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardBody>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                    <p className={`text-sm font-medium ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                        {stat.change}
                                    </p>
                                </div>
                                <div className="text-3xl">{stat.icon}</div>
                            </div>
                        </CardBody>
                    </Card>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Sales Trend Line Chart */}
                <Card className="lg:col-span-2">
                    <CardHeader title="Sales Trend" />
                    <CardBody>
                        <div className="h-80">
                            <Line data={lineChartData} options={chartOptions} />
                        </div>
                    </CardBody>
                </Card>

                {/* Sales by Category Bar Chart */}
                <Card>
                    <CardHeader title="Sales by Category" />
                    <CardBody>
                        <div className="h-64">
                            <Bar data={barChartData} options={chartOptions} />
                        </div>
                    </CardBody>
                </Card>

                {/* Payment Methods Doughnut Chart */}
                <Card>
                    <CardHeader title="Payment Methods" />
                    <CardBody>
                        <div className="h-64">
                            <Doughnut data={doughnutData} options={chartOptions} />
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Additional Analytics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Top Products */}
                <Card>
                    <CardHeader title="Top Selling Products" />
                    <CardBody>
                        <div className="space-y-3">
                            {[
                                { name: 'Laptop Pro X1', sales: 45, revenue: '₹22,500' },
                                { name: 'Wireless Headphones', sales: 38, revenue: '₹3,800' },
                                { name: 'Smart Watch', sales: 32, revenue: '₹6,400' },
                                { name: 'Gaming Mouse', sales: 28, revenue: '₹1,400' },
                                { name: 'USB Cable', sales: 25, revenue: '₹250' },
                            ].map((product, index) => (
                                <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                                    <div className="flex items-center gap-3">
                                        <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                                            {index + 1}
                                        </span>
                                        <span className="font-medium text-gray-900">{product.name}</span>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-600">{product.sales} sold</p>
                                        <p className="font-medium text-primary">{product.revenue}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardBody>
                </Card>

                {/* Recent Activity */}
                <Card>
                    <CardHeader title="Recent Activity" />
                    <CardBody>
                        <div className="space-y-3">
                            {[
                                { action: 'New order placed', time: '2 min ago', type: 'order' },
                                { action: 'Customer registered', time: '5 min ago', type: 'customer' },
                                { action: 'Payment received', time: '8 min ago', type: 'payment' },
                                { action: 'Low stock alert', time: '15 min ago', type: 'alert' },
                                { action: 'Daily report generated', time: '1 hour ago', type: 'report' },
                            ].map((activity, index) => (
                                <div key={index} className="flex items-center gap-3 py-2">
                                    <div className={`w-2 h-2 rounded-full ${activity.type === 'order' ? 'bg-green-500' :
                                        activity.type === 'customer' ? 'bg-blue-500' :
                                            activity.type === 'payment' ? 'bg-purple-500' :
                                                activity.type === 'alert' ? 'bg-red-500' : 'bg-gray-500'
                                        }`} />
                                    <span className="text-sm text-gray-900">{activity.action}</span>
                                    <span className="text-xs text-gray-500 ml-auto">{activity.time}</span>
                                </div>
                            ))}
                        </div>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
}
