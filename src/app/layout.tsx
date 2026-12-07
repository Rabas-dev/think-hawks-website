import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { TawkChat } from "@/components/ui/TawkChat";
import { CookieNotice } from "@/components/ui/CookieNotice";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { DEFAULT_OG_IMAGE, organizationGraphJsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Think Hawks | Digital Marketing & E-commerce Agency in Lahore",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Think Hawks is a full-service digital marketing, SEO, web development, and e-commerce growth agency in Lahore, Pakistan serving brands locally and worldwide.",
  keywords: [
    "digital marketing agency Lahore",
    "SEO agency Pakistan",
    "Shopify development Pakistan",
    "e-commerce growth agency",
    "social media marketing Lahore",
    "Google Ads management",
    "web development Lahore",
    "Think Hawks",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Think Hawks | Digital Marketing & E-commerce Agency in Lahore",
    description:
      "Full-service digital marketing, technical SEO, Google & Meta Ads, web development, and Shopify growth for ambitious businesses in Pakistan and globally.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Think Hawks — Digital Marketing & E-commerce Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Think Hawks | Digital Marketing & E-commerce Agency in Lahore",
    description:
      "Full-service digital marketing, technical SEO, paid ads, web development, and Shopify growth.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable} data-scroll-behavior="smooth">
      <body className="min-h-screen flex flex-col antialiased bg-white text-[#222222]">
        <JsonLd data={organizationGraphJsonLd()} />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZYMFXXVK0P"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZYMFXXVK0P');
          `}
        </Script>
        <MotionProvider>{children}</MotionProvider>
        <TawkChat />
        <CookieNotice />
      </body>
    </html>
  );
}
