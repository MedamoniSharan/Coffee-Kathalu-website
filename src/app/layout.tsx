import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans, Noto_Sans_Telugu } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#09090B',
};

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-telugu',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Coffee Kathalu | Warangal - Tea, Coffee, Fast Food, Milkshakes & Juices',
  description:
    'Welcome to Coffee Kathalu at 19-6-288/1, Rangashaipet, Warangal-506005. Serving authentic South Indian filter kaapi, dum chai, crispy fast food, thick shakes, and fresh juices. Open daily 7:00 AM – 10:00 PM. Call +91 9014891413.',
  keywords: [
    'coffee kathalu',
    'coffee kathalu warangal',
    'cafe in rangashaipet',
    'best filter coffee warangal',
    'tea and coffee warangal',
    'fastfood warangal',
    'milkshakes warangal',
    'juices rangashaipet',
  ],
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
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} ${notoTelugu.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#09090B] text-[#F9FAFB] selection:bg-[#FACC15] selection:text-[#09090B] min-h-screen flex flex-col">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
