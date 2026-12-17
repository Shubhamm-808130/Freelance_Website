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
  title: `${siteConfig.name} — Full-Stack Web Development, SEO & Paid Ads`,
  description:
    "Shubham Kumar & Arvind Kr. Patel build fast Next.js websites and run high-intent SEO, Meta Ads, and Google Ads campaigns for growing businesses.",
  keywords: [
    "Full-Stack Web Development",
    "Next.js Freelance Agency",
    "Technical SEO",
    "Meta Ads Specialist",
    "Google Ads Management",
    "Shubham Kumar",
    "Arvind Kr. Patel",
  ],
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
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrument.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#141517]">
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
