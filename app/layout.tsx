import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { CartProvider } from '@/lib/cart-context';
import { Navigation } from '@/components/navigation';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TeeShop - Premium Cotton T-Shirts',
  description: 'Shop high-quality, comfortable cotton t-shirts perfect for everyday wear.',
  openGraph: {
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <footer className="border-t bg-gray-50 py-8 mt-16">
            <div className="container mx-auto px-4 text-center text-sm text-gray-600">
              <p>&copy; {new Date().getFullYear()} TeeShop. All rights reserved.</p>
            </div>
          </footer>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
