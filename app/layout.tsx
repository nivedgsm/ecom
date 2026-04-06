import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { CartProvider } from '@/lib/cart-context';
import { Navigation } from '@/components/navigation';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NODE_ENV === 'production'
      ? 'https://aghorafest.in'
      : 'http://localhost:3000'
  ),

  title: {
    default: 'TeeShop - Premium Cotton T-Shirts',
    template: '%s | TeeShop',
  },

  description:
    'Shop high-quality, comfortable cotton t-shirts perfect for everyday wear.',

  openGraph: {
    title: 'TeeShop - Premium Cotton T-Shirts',
    description:
      'Shop high-quality, comfortable cotton t-shirts perfect for everyday wear.',
    url: 'https://aghorafest.in',
    siteName: 'TeeShop',
    images: [
      {
        url: '/og-image.png', // 👉 replace with your own image later
        width: 1200,
        height: 630,
        alt: 'TeeShop',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'TeeShop - Premium Cotton T-Shirts',
    description:
      'Shop high-quality, comfortable cotton t-shirts perfect for everyday wear.',
    images: ['/og-image.png'],
  },

  icons: {
    icon: '/favicon.ico',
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
              <p>
                &copy; {new Date().getFullYear()} TeeShop. All rights reserved.
              </p>
            </div>
            
          </footer>

          <Toaster />
        </CartProvider>

        {/* Razorpay Script */}
        <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
      </body>
    </html>
  );
}