import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileWhatsAppCta } from "@/components/layout/MobileWhatsAppCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnalyticsScripts } from "@/components/seo/AnalyticsScripts";
import { business } from "@/data/business";
import {
  getHotelSchema,
  getOrganizationSchema,
  getWebSiteSchema,
} from "@/lib/schema";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const gscVerification =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() ||
  "iJUUL7C6Vx5iFAprejFKaR6B8FQuvMh1RqxUhkQlklo";

const gtmId = (
  process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-5BF74BWF"
).replace(/[^A-Za-z0-9-]/g, "");

export const metadata: Metadata = {
  metadataBase: new URL(business.domain),
  title: {
    default: "Sapthagiri Rest House | Comfortable Stay in Tirumala",
    template: "%s | Sapthagiri Rest House, Tirumala",
  },
  description:
    "Sapthagiri Rest House in Balaji Nagar, Tirumala offers comfortable accommodation for pilgrims, families and groups visiting Sri Venkateswara Swamy Temple.",
  keywords: [
    "Sapthagiri Rest House Tirumala",
    "Accommodation in Tirumala",
    "Rooms in Tirumala",
    "Group accommodation in Tirumala",
    "Family accommodation in Tirumala",
    "Balaji Nagar Tirumala accommodation",
    "Stay near Tirumala Temple",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: business.domain,
    siteName: business.name,
    title: "Sapthagiri Rest House | Comfortable Stay in Tirumala",
    description:
      "Comfortable accommodation in Balaji Nagar, Tirumala for pilgrims, families and groups visiting Sri Venkateswara Swamy Temple.",
    images: [
      {
        url: "/images/exterior/sapthagiri-rest-house-exterior.jpg",
        width: 1672,
        height: 941,
        alt: "Sapthagiri Rest House exterior facade in Balaji Nagar, Tirumala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sapthagiri Rest House | Comfortable Stay in Tirumala",
    description:
      "Comfortable accommodation in Balaji Nagar, Tirumala for pilgrims, families and groups visiting Sri Venkateswara Swamy Temple.",
    images: ["/images/exterior/sapthagiri-rest-house-exterior.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: gscVerification,
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? {
          other: {
            "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION,
          },
        }
      : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-ivory text-ink antialiased">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ivory"
        >
          Skip to main content
        </a>
        <JsonLd
          data={[
            getOrganizationSchema(),
            getWebSiteSchema(),
            getHotelSchema(),
          ]}
        />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileWhatsAppCta />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
