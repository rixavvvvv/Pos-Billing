'use client';

import Link from 'next/link';
import { useUser } from '@/components/UserStateProvider';

export default function HomePage() {
  const { user } = useUser();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-6 bg-gradient-to-br from-surface to-surfaceDark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primaryDark/10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="animate-bounce-in mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-primary to-primaryDark rounded-3xl flex items-center justify-center mx-auto shadow-2xl">
              <span className="text-white font-bold text-4xl">P</span>
            </div>
          </div>

          <h1 className="animate-fade-in-up text-5xl md:text-7xl font-bold text-text mb-6">
            Modern{' '}
            <span className="text-gradient">POS Billing</span>
            <br />
            System
          </h1>

          <p className="animate-fade-in-up text-xl md:text-2xl text-textLight mb-12 max-w-3xl mx-auto leading-relaxed">
            Transform your retail business with our cutting-edge Point of Sale solution.
            Featuring 3D product previews, advanced analytics, and seamless customer management.
          </p>

          <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center items-center">
            {user ? (
              <>
                <Link
                  href="/pos"
                  className="btn-primary text-lg px-8 py-4"
                >
                  🛒 Open POS System
                </Link>
                {user.role === 'MANAGER' && (
                  <Link
                    href="/admin"
                    className="btn-secondary text-lg px-8 py-4"
                  >
                    ⚙️ Admin Panel
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link
                  href="/pos"
                  className="btn-primary text-lg px-8 py-4"
                >
                  🚀 Get Started
                </Link>
                <Link
                  href="/login"
                  className="btn-secondary text-lg px-8 py-4"
                >
                  🔐 Try Demo
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-6">
              Powerful Features for Modern Retail
            </h2>
            <p className="text-xl text-textLight max-w-2xl mx-auto">
              Everything you need to run your business efficiently and profitably
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="animate-scale-in card p-8 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-primaryDark rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">💳</span>
              </div>
              <h3 className="text-xl font-bold text-text mb-4">Smart Billing</h3>
              <p className="text-textLight">
                Lightning-fast checkout with barcode scanning, multiple payment methods, and automatic tax calculation.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="animate-scale-in card p-8 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-success to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📦</span>
              </div>
              <h3 className="text-xl font-bold text-text mb-4">Inventory Management</h3>
              <p className="text-textLight">
                Real-time stock tracking, low-stock alerts, and automated reorder points to keep your business running smoothly.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="animate-scale-in card p-8 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-warning to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-text mb-4">Analytics & Reports</h3>
              <p className="text-textLight">
                Comprehensive business insights with interactive charts, sales trends, and performance metrics.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="animate-scale-in card p-8 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-accent to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-bold text-text mb-4">Secure Access</h3>
              <p className="text-textLight">
                Role-based permissions, JWT authentication, and audit logging to keep your data safe and compliant.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="animate-scale-in card p-8 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-info to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-text mb-4">Lightning Fast</h3>
              <p className="text-textLight">
                Built with Next.js 15 and React 19 for optimal performance and smooth user experience.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="animate-scale-in card p-8 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-bold text-text mb-4">Mobile Ready</h3>
              <p className="text-textLight">
                Fully responsive design that works perfectly on all devices, from desktop to mobile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-primary to-primaryDark">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of retailers who have already upgraded to our modern POS solution
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Link
                href="/pos"
                className="bg-white text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors duration-200 shadow-lg"
              >
                🚀 Open POS System
              </Link>
            ) : (
              <Link
                href="/login"
                className="bg-white text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors duration-200 shadow-lg"
              >
                🚀 Start Free Trial
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-text text-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-primaryDark rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">P</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">POS Billing System</h3>
            <p className="text-gray-300">Modern retail solutions for the digital age</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Smart Billing</li>
                <li>Inventory Management</li>
                <li>Customer Analytics</li>
                <li>3D Product Previews</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Technology</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Next.js 15</li>
                <li>React 19</li>
                <li>Three.js</li>
                <li>PostgreSQL</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Documentation</li>
                <li>API Reference</li>
                <li>Community</li>
                <li>Contact Us</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <p className="text-gray-400">
              © 2024 POS Billing System. Built with modern web technologies for optimal performance.
        </p>
      </div>
        </div>
      </footer>
    </div>
  );
}