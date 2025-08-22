'use client';

import { useEffect, useMemo, useState } from 'react';
import Button from '@/components/ui/Button';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import BarcodeScanner from '@/components/BarcodeScanner';
import Product3DPreview from '@/components/Product3DPreview';

type Product = {
    id: string;
    name: string;
    sku: string;
    barcode?: string | null;
    price: number;
    taxRate: number;
    inventory?: { stock: number };
};

type CartLine = {
    product: Product;
    qty: number;
    unitPrice: number;
    taxRate: number;
};

export default function PosPage() {
    const [q, setQ] = useState('');
    const [searching, setSearching] = useState(false);
    const [found, setFound] = useState<Product | null>(null);
    const [cart, setCart] = useState<CartLine[]>([]);
    const [discount, setDiscount] = useState<number>(0);
    const [msg, setMsg] = useState<string | null>(null);
    const [checkingOut, setCheckingOut] = useState(false);
    const [showScanner, setShowScanner] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);

    async function search() {
        setMsg(null);
        setSearching(true);
        setFound(null);
        try {
            const r = await fetch(`/api/pos/products/search?q=${encodeURIComponent(q)}`, { credentials: 'include' });
            const d = await r.json();
            if (r.ok && d.product) setFound(d.product);
            else setMsg(d.error || 'Not found');
        } catch {
            setMsg('Search failed');
        } finally {
            setSearching(false);
        }
    }

    function addToCart(p: Product) {
        setCart((prev) => {
            const idx = prev.findIndex((l) => l.product.id === p.id);
            if (idx >= 0) {
                const copy = [...prev];
                copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
                return copy;
            }
            return [...prev, { product: p, qty: 1, unitPrice: Number(p.price), taxRate: Number(p.taxRate) }];
        });
        setQ('');
        setFound(null);
    }

    function updateQty(id: string, qty: number) {
        if (qty <= 0) {
            setCart((prev) => prev.filter((l) => l.product.id !== id));
        } else {
            setCart((prev) => prev.map((l) => (l.product.id === id ? { ...l, qty } : l)));
        }
    }

    const { subtotal, tax, total } = useMemo(() => {
        const sub = cart.reduce((s, l) => s + l.qty * l.unitPrice, 0);
        const t = cart.reduce((s, l) => s + l.qty * l.unitPrice * (l.taxRate / 100), 0);
        const disc = Math.min(discount, sub + t);
        const tot = sub + t - disc;
        return { subtotal: sub, tax: t, total: tot };
    }, [cart, discount]);

    async function checkoutCash() {
        if (cart.length === 0) return;
        setCheckingOut(true);
        setMsg(null);
        try {
            const payload = {
                items: cart.map((l) => ({
                    productId: l.product.id,
                    qty: l.qty,
                    unitPrice: l.unitPrice,
                    taxRate: l.taxRate,
                })),
                discount,
                customerId: selectedCustomer,
                payments: [{ method: 'CASH', amount: total }],
            };
            const r = await fetch('/api/pos/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(payload),
            });
            const d = await r.json();
            if (r.ok) {
                setMsg(`Order created: ${d.order.id}`);
                setCart([]);
                setDiscount(0);
                setSelectedCustomer(null);
            } else {
                setMsg(d.error || 'Checkout failed');
            }
        } catch {
            setMsg('Checkout failed');
        } finally {
            setCheckingOut(false);
        }
    }

    const handleBarcodeScan = (barcode: string) => {
        setQ(barcode);
        setShowScanner(false);
        search();
    };

    return (
        <div className="animate-fade-in-up pos-header">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader title="POS Billing System" />
                    <CardBody>
                        <div className="flex gap-2 mb-4">
                            <input
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && search()}
                                placeholder="Scan barcode or type SKU/Name and press Enter"
                                className="flex-1 rounded border p-2"
                            />
                            <Button onClick={() => setShowScanner(true)} variant="secondary">
                                📷 Scan
                            </Button>
                            <Button onClick={search} disabled={searching}>
                                {searching ? 'Searching…' : 'Search'}
                            </Button>
                        </div>

                        {found && (
                            <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <div className="font-medium text-lg">{found.name}</div>
                                        <div className="text-sm text-gray-600 mb-2">
                                            SKU: {found.sku} · Stock: {found.inventory?.stock ?? 0}
                                        </div>
                                        <div className="text-lg font-bold text-primary">
                                            ₹{found.price.toFixed(2)}
                                        </div>
                                        <Button
                                            onClick={() => addToCart(found)}
                                            variant="primary"
                                            className="mt-2"
                                        >
                                            Add to Cart
                                        </Button>
                                    </div>
                                    <div className="h-48">
                                        <Product3DPreview
                                            productName={found.name}
                                            className="w-full h-full"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="mt-6">
                            <h3 className="mb-3 font-semibold text-primary text-lg">Shopping Cart</h3>
                            {cart.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                                    </svg>
                                    <p className="text-lg font-medium">Your cart is empty</p>
                                    <p className="text-sm">Start scanning products or searching to add items</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {cart.map((l) => {
                                        const line = l.qty * l.unitPrice * (1 + l.taxRate / 100);
                                        return (
                                            <div key={l.product.id} className="flex items-center justify-between p-3 border rounded-lg bg-white">
                                                <div className="flex-1">
                                                    <div className="font-medium">{l.product.name}</div>
                                                    <div className="text-sm text-gray-600">SKU: {l.product.sku}</div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div className="text-right">
                                                        <div className="text-sm text-gray-600">₹{l.unitPrice.toFixed(2)} each</div>
                                                        <div className="font-medium text-primary">₹{line.toFixed(2)}</div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            type="number"
                                                            min={1}
                                                            value={l.qty}
                                                            onChange={(e) => updateQty(l.product.id, Number(e.target.value))}
                                                            className="w-20 rounded border px-2 py-1 text-right"
                                                        />
                                                        <span className="text-sm text-gray-600">qty</span>
                                                    </div>
                                                    <Button
                                                        onClick={() => updateQty(l.product.id, 0)}
                                                        variant="ghost"
                                                        className="text-red-600 hover:text-red-700"
                                                    >
                                                        Remove
                                                    </Button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </CardBody>
                </Card>

                <div className="space-y-6">
                    {/* Customer Selection */}
                    <Card>
                        <CardHeader title="Customer" />
                        <CardBody>
                            <select
                                value={selectedCustomer || ''}
                                onChange={(e) => setSelectedCustomer(e.target.value || null)}
                                className="w-full p-2 border rounded-lg"
                            >
                                <option value="">Walk-in Customer</option>
                                <option value="1">John Doe (150 pts)</option>
                                <option value="2">Jane Smith (320 pts)</option>
                                <option value="3">Mike Johnson (75 pts)</option>
                            </select>
                        </CardBody>
                    </Card>

                    {/* Order Summary */}
                    <Card>
                        <CardHeader title="Order Summary" />
                        <CardBody>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax</span>
                                    <span>₹{tax.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between items-center border-t pt-2">
                                    <span>Discount</span>
                                    <input
                                        type="number"
                                        min={0}
                                        value={discount}
                                        onChange={(e) => setDiscount(Number(e.target.value || 0))}
                                        className="w-28 rounded border px-2 py-1 text-right"
                                    />
                                </div>
                                <div className="flex justify-between font-semibold text-primary text-lg border-t pt-2">
                                    <span>Total</span>
                                    <span>₹{total.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="mt-4 space-y-2">
                                <Button
                                    onClick={checkoutCash}
                                    disabled={checkingOut || cart.length === 0}
                                    variant="primary"
                                    className="w-full"
                                >
                                    {checkingOut ? 'Processing…' : 'Checkout (Cash)'}
                                </Button>

                                <Button
                                    variant="secondary"
                                    className="w-full"
                                    disabled={cart.length === 0}
                                >
                                    Checkout (Card)
                                </Button>

                                <Button
                                    variant="ghost"
                                    className="w-full"
                                    disabled={cart.length === 0}
                                >
                                    Checkout (UPI)
                                </Button>
                            </div>

                            {msg && (
                                <div className="mt-3 p-2 text-sm text-center rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
                                    {msg}
                                </div>
                            )}
                        </CardBody>
                    </Card>

                    {/* Quick Actions */}
                    <Card>
                        <CardHeader title="Quick Actions" />
                        <CardBody>
                            <div className="space-y-2">
                                <Button
                                    onClick={() => setShowScanner(true)}
                                    variant="ghost"
                                    className="w-full justify-start"
                                >
                                    📷 Barcode Scanner
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="w-full justify-start"
                                >
                                    📊 View Reports
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="w-full justify-start"
                                >
                                    👥 Manage Customers
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="w-full justify-start"
                                >
                                    📦 Inventory Check
                                </Button>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>

            {/* Barcode Scanner Modal */}
            <BarcodeScanner
                isOpen={showScanner}
                onClose={() => setShowScanner(false)}
                onScan={handleBarcodeScan}
            />
        </div>
    );
}


