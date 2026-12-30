import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/Components/Header";
import Footer from "@/Components/Footer";
import ScrollToTop from "@/Components/ScrollToTop";
import { ThemeProvider } from "@/Utils/ThemeContext";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-roboto",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2563eb",
};

const OG_IMAGE =
  "https://res.cloudinary.com/dvo4tvvgb/image/upload/v1798656641/Swathya_og_gzojos.png";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.swasthya.pro"),
  title: "Swasthya - Family Medication & Health Tracker",
  description:
    "Track medications, schedules, and health details for you and your family in one place — keeping daily care calm and organized, not chaotic.",
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon-32x32.png",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Swasthya - Family Medication & Health Tracker",
    description:
      "Track medications, schedules, and health details for you and your family in one place — keeping daily care calm and organized, not chaotic.",
    url: "https://www.swasthya.pro",
    siteName: "Swasthya",
    images: [
      {
        url: OG_IMAGE,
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
    site: "@360parminder",
    creator: "@360parminder",
    title: "Swasthya - Family Medication & Health Tracker",
    description:
      "Track medications, schedules, and health details for you and your family in one place — keeping daily care calm and organized, not chaotic.",
    images: [OG_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Swasthya",
      url: "https://www.swasthya.pro",
      description:
        "Track medications, schedules, and health details for you and your family in one place — keeping daily care calm and organized, not chaotic.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Swasthya",
      applicationCategory: "HealthApplication",
      operatingSystem: "Android, iOS",
      url: "https://www.swasthya.pro",
      image: OG_IMAGE,
      description:
        "Track medications, schedules, and health details for you and your family in one place — keeping daily care calm and organized, not chaotic.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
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
