import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { ScrollToTop } from '@/components/ui/ScrollToTop';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Premium Sports Wear — Official Store',
    template: '%s | Premium Sports Wear',
  },
  description:
    'Discover the latest collection of premium sportswear, activewear, and sporting goods. Browse the catalogue and shop the newest arrivals.',
  keywords: [
    'premium sportswear',
    'activewear',
    'sports fashion',
    'team wear',
    'custom sportswear',
    'sports kits',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased" suppressHydrationWarning>
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <ScrollToTop />
      </body>
    </html>
  );
}
