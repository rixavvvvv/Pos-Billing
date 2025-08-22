import type { Metadata } from 'next';
import UserStateProvider from '@/components/UserStateProvider';
import Navigation from '@/components/Navigation';
import BarbaWrapper from '@/components/BarbaWrapper';
import { getCurrentUser } from '@/lib/auth/guards';
import './globals.css';

export const metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME || 'POS Billing',
  description: 'Modern POS billing system module',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Get initial user state without modifying cookies
  const initialUser = await getCurrentUser();

  return (
    <html lang="en">
      <body className="min-h-screen bg-surface text-text">
        <UserStateProvider initialUser={initialUser}>
          <BarbaWrapper>
            <Navigation />
            <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
          </BarbaWrapper>
        </UserStateProvider>
      </body>
    </html>
  );
}
