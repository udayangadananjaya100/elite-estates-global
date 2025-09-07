import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Elite Estates Global | Luxury Real Estate Investment",
  description: "Exclusive luxury real estate investments for discerning visionaries. Hotels, villas, and commercial properties in the world's most prestigious locations.",
  keywords: "luxury real estate, investment properties, hotels, villas, commercial real estate, Monaco, Dubai, London",
  authors: [{ name: "Elite Estates Global" }],
  creator: "Elite Estates Global",
  publisher: "Elite Estates Global",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://eliteestatesglobal.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Elite Estates Global | Luxury Real Estate Investment",
    description: "Exclusive luxury real estate investments for discerning visionaries.",
    url: 'https://eliteestatesglobal.com',
    siteName: 'Elite Estates Global',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Elite Estates Global',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Elite Estates Global | Luxury Real Estate Investment",
    description: "Exclusive luxury real estate investments for discerning visionaries.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
