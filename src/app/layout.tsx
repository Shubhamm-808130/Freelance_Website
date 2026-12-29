import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/data/site";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { MotionProvider, ScrollProgressBar } from "@/components/motion/MotionPrimitives";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} — Web Development, SEO & Paid Ads Agency`,
  description:
    "AS DigitalWeb (Varanasi) builds fast Next.js websites, e-commerce stores, desktop software, and high-ROAS SEO, Meta Ads & Google Ads.",
  keywords: [
    "AS DigitalWeb",
    "Website Developer in Varanasi",
    "Web Development Agency Varanasi",
    "Full-Stack Web Development India",
    "Next.js Freelance Developer",
    "React and Node.js Developer",
    "E-Commerce Website Development",
    "Desktop App Development Electron.js",
    "Technical SEO Services",
    "Local SEO Varanasi",
    "Meta Ads Specialist India",
    "Facebook and Instagram Ads Agency",
    "Google Ads Management",
    "GA4 and Meta Pixel Setup",
    "High Converting Landing Pages",
    "Shubham Kumar",
    "Arvind Kr. Patel",
  ],
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: `${siteConfig.name} — Web Engineering & Performance Growth`,
    description:
      "Fast custom-coded websites paired with SEO, Meta Ads, and Google Ads to turn visitors into customers.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 675,
        alt: `${siteConfig.name} — Freelance Full-Stack Web Development, SEO & Paid Ads`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Web Engineering & Performance Growth`,
    description:
      "Full-stack websites + SEO + Meta & Google Ads by Shubham Kumar and Arvind Kr. Patel.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.name,
        alternateName: ["AS Digital Web", "asdigitalweb"],
        url: `${siteConfig.url}/`,
      },
      {
        "@type": "ProfessionalService",
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/images/logo.jpg`,
        image: `${siteConfig.url}/images/og-preview.jpg`,
        email: siteConfig.email,
        telephone: "+91-80813-05371",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Lanka",
          addressLocality: "Varanasi",
          addressRegion: "UP",
          addressCountry: "IN",
        },
        founder: [
          { "@type": "Person", name: "Shubham Kumar" },
          { "@type": "Person", name: "Arvind Kr. Patel" },
        ],
        serviceType: [
          "Full-Stack Web Development",
          "E-Commerce Website Development",
          "Desktop Application Development",
          "Technical & Local SEO",
          "Meta Ads Management",
          "Google Ads Management",
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrument.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#141517]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <SmoothScrollProvider>
            <ScrollProgressBar />
            {children}
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
