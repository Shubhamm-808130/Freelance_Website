import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import WebsiteAuditTool from "@/components/WebsiteAuditTool";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Free Website SEO & Speed Audit | ${siteConfig.name}`,
  description:
    "Run a free instant SEO, performance, accessibility, and Core Web Vitals audit on any website. Built by AS DigitalWeb.",
  alternates: {
    canonical: `${siteConfig.url}/audit`,
  },
};

export default function AuditPage() {
  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#141517]">
      <Navbar />
      <main className="pt-20 md:pt-24">
        <Suspense
          fallback={
            <div className="mx-auto max-w-6xl px-6 py-20 text-center text-sm text-[#5A5D64]">
              Loading Free Website Audit tool...
            </div>
          }
        >
          <WebsiteAuditTool />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
