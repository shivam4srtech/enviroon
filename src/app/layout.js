import { Montserrat } from 'next/font/google';
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteAssetUrl, siteUrl } from "@/lib/site";
import { indexableRobots } from "@/lib/seo";

const montserrat = Montserrat({ 
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

function backendOrigin() {
  const raw =
    process.env.NEXT_PUBLIC_PUBLIC_ASSET_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    "https://backend.enviroon.com";
  try {
    return new URL(raw).origin;
  } catch {
    return "https://backend.enviroon.com";
  }
}



export const metadata = {
  metadataBase: new URL(siteUrl),
  // 1. Core Titles and Page Descriptions
  title: {
    default: "Enviroon | Smart Coupon Codes That Plant Trees & Save Earth",
    template: "%s"
  },
  description: "Save money while saving the planet. Enviroon brings you verified discount codes, tech deals, and eco-friendly shopping vouchers that automatically fund global reforestation with every checkout.",

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  
  // 2. Fundamental Search Engine Indexing Guidelines
  robots: indexableRobots,

  // 3. Global Discovery & Context Engineering
  keywords: [
    "eco-friendly coupon codes",
    "sustainable tech deals",
    "green shopping vouchers",
    "plant trees while shopping",
    "verified promo codes",
    "carbon neutral discounts",
    "Enviroon deals",
    "circular economy savings"
  ],
  category: "eCommerce & Sustainability",
  classification: "Environmental Shopping Network",
  
  // 4. Open Graph Framework (Optimized for Facebook, LinkedIn, Slack, etc.)
  openGraph: {
    title: "Enviroon | Premium Coupon Codes That Fund Native Forests",
    description: "Shop smart, reduce your footprint. Discover verified discounts on electronics, fashion, and everyday essentials that transform retail commissions into real, verified tree-planting initiatives.",
    url: siteUrl,
    siteName: "Enviroon",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: siteAssetUrl("/og-default.jpg"),
        width: 1200,
        height: 630,
        alt: "Enviroon - Smart Coupon Codes That Plant Trees",
      },
    ],
  },

  // 5. Twitter Card Meta Architecture (Optimized for X / Twitter Feed Engagement)
  twitter: {
    card: "summary_large_image",
    title: "Enviroon | Tree-Planting Eco Coupon Codes",
    description: "Shop your favorite stores, unlock massive premium discount codes, and offset your carbon footprint in real-time. Join the circular retail revolution.",
    site: "@EnviroonOfficial",
    creator: "@EnviroonOfficial",
    images: [siteAssetUrl("/twitter-card.jpg")],
  },

  // 6. Verification Portals for Search Consoles
  verification: {
    google: "your-google-search-console-verification-token", // Replace with active property key token
    yandex: "your-yandex-verification-token",
  },

  // 7. Alternative Application Directives
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} scroll-smooth`}>
      <head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <link rel="preconnect" href={backendOrigin()} />
        <link rel="dns-prefetch" href={backendOrigin()} />
      </head>
      <body className={`${montserrat.className} antialiased selection:bg-[#1F7A4D] selection:text-white`}>
        <Header/>
          {children}
        <Footer/>
      </body>
    </html>
  );
}
