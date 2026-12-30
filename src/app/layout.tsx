import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';
import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import ScrollToTop from '@/Components/ScrollToTop';
import { ThemeProvider } from '@/Utils/ThemeContext';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-roboto',
  display: 'swap',
});

const OG_IMAGE =
  'https://res.cloudinary.com/dvo4tvvgb/image/upload/w_1200,h_630,c_fill/v1798623063/Swathya_Light_mode_dmo51b.png';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.swasthya.pro'),
  title: {
    default: 'Swasthya - Smart Health Monitoring Powered by AI',
    template: '%s | Swasthya',
  },
  description:
    'Swasthya transforms your health tracking with AI-powered insights. Monitor vitals, track nutrition, analyze sleep, and achieve your wellness goals.',
  icons: {
    icon: '/Swasthya.png',
    shortcut: '/Swasthya.png',
    apple: '/Swasthya.png',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Swasthya - Smart Health Monitoring Powered by AI',
    description:
      'Swasthya transforms your health tracking with AI-powered insights. Monitor vitals, track nutrition, analyze sleep, and achieve your wellness goals.',
    url: 'https://www.swasthya.pro',
    siteName: 'Swasthya',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Swasthya - Smart Health Monitoring Powered by AI',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swasthya - Smart Health Monitoring Powered by AI',
    description:
      'Swasthya transforms your health tracking with AI-powered insights. Monitor vitals, track nutrition, analyze sleep, and achieve your wellness goals.',
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className="font-sans">
        <ThemeProvider>
          <div className="min-h-screen flex flex-col bg-white text-gray-900 selection:bg-brand-100 selection:text-brand-600 font-sans">
            <ScrollToTop />
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
