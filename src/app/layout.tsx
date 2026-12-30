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

export const metadata: Metadata = {
  metadataBase: new URL("https://www.swasthya.pro"),
  title: "Swasthya - Family Medication & Health Tracker",
  description:
    "Track medications, schedules, and health details for you and your family in one place — keeping daily care calm and organized, not chaotic.",
  icons: {
    icon: "/Swasthya.png",
    shortcut: "/Swasthya.png",
    apple: "/Swasthya.png",
  },
  openGraph: {
    title: "Swasthya - Family Medication & Health Tracker",
    description:
      "Track medications, schedules, and health details for you and your family in one place — keeping daily care calm and organized, not chaotic.",
    url: "https://www.swasthya.pro",
    siteName: "Swasthya",
    images: [
      {
        url: "https://res.cloudinary.com/dvo4tvvgb/image/upload/v1798623063/Swathya_Light_mode_dmo51b.png",
        width: 1200,
        height: 630,
        alt: "Swasthya - Family Medication & Health Tracker",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swasthya - Family Medication & Health Tracker",
    description:
      "Track medications, schedules, and health details for you and your family in one place — keeping daily care calm and organized, not chaotic.",
    images: [
      "https://res.cloudinary.com/dvo4tvvgb/image/upload/v1798623063/Swathya_Light_mode_dmo51b.png",
    ],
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
