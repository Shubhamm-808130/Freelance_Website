import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: `Website Development in Varanasi | ${siteConfig.name}`,
  description:
    "Looking for a fast, custom-coded website or desktop software in Varanasi? AS DigitalWeb (Lanka, Varanasi) builds Next.js websites, e-commerce stores, and Electron.js apps.",
  keywords: [
    "Website Development in Varanasi",
    "Website Developer in Varanasi",
    "Web Design Company Varanasi",
    "E-Commerce Website Varanasi",
    "Next.js Developer Varanasi",
    "Desktop Billing Software Varanasi",
    "AS DigitalWeb",
  ],
  alternates: {
    canonical: `${siteConfig.url}/website-development-varanasi`,
  },
  openGraph: {
    title: `Website Development in Varanasi — ${siteConfig.name}`,
    description:
      "Custom Next.js websites, e-commerce stores, and offline desktop apps built in Lanka, Varanasi for local businesses and remote startups.",
    url: `${siteConfig.url}/website-development-varanasi`,
    images: ["/images/og-preview.jpg"],
  },
};

const useCases = [
  {
    title: "Local Business & Clinic Websites",
    detail:
      "Fast, mobile-friendly websites for doctors, dental clinics, coaching institutes, salons, and local service providers in Varanasi.",
  },
  {
    title: "E-Commerce & Online Stores",
    detail:
      "Custom product catalogs, shopping carts, order management, and WhatsApp checkout built for sweets stores, D2C brands, and retail shops.",
  },
  {
    title: "Tour, Hotel & Cab Booking Portals",
    detail:
      "Multi-page booking platforms with interactive Google Maps routes, package inquiries, and protected admin dashboards.",
  },
  {
    title: "Offline Desktop Software (Electron.js)",
    detail:
      "Custom Windows billing, GST invoicing, inventory, and training software that runs reliably even without an internet connection.",
  },
];

export default function WebsiteDevelopmentVaranasiPage() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-[#E2E0D8] py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#0F523A]">
              Lanka, Varanasi, UP · Custom Web Engineering
            </p>
            <h1 className="mt-4 text-4xl leading-[1.1] font-semibold tracking-tight text-[#141517] sm:text-5xl">
              Website Development in{" "}
              <span className="font-serif font-normal italic text-[#0F523A]">
                Varanasi
              </span>{" "}
              built for speed &amp; real leads.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#5A5D64]">
              At <strong className="text-[#141517]">{siteConfig.name}</strong>,
              Shubham Kumar builds custom-coded Next.js, React, Node.js, and
              PHP/MySQL websites that load in under a second—paired with{" "}
              <Link
                href="/seo-meta-ads-agency"
                className="font-semibold text-[#0F523A] underline underline-offset-4"
              >
                SEO, Meta Ads &amp; Google Ads
              </Link>{" "}
              by Arvind Kr. Patel so your website brings daily customer calls.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/#contact"
                className="rounded-full bg-[#0F523A] px-7 py-3.5 text-sm font-semibold text-[#F6F5F0] transition-colors hover:bg-[#0A3D2B]"
              >
                Book Free 15-Min Call →
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#D4D1C7] bg-white px-7 py-3.5 text-sm font-semibold text-[#141517] transition-colors hover:border-[#141517]"
              >
                WhatsApp: +91 80813 05371 ↗
              </a>
            </div>
          </div>
        </section>

        <section className="border-b border-[#E2E0D8] py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-2xl font-semibold text-[#141517] sm:text-3xl">
              What we build for Varanasi &amp; remote businesses
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {useCases.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E2E0D8] bg-white p-6"
                >
                  <h3 className="text-lg font-semibold text-[#141517]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5D64]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl bg-[#141517] p-8 text-[#F6F5F0]">
              <h3 className="text-xl font-semibold">
                Want to see our live websites &amp; software demos?
              </h3>
              <p className="mt-2 text-sm text-[#A3A6AE]">
                Explore our Online Sweets E-Commerce Store, MediBill Pro Pharmacy
                App, AuraType Typing Software, and Varanasi Tour &amp; Travel
                Portal.
              </p>
              <Link
                href="/#work"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F6F5F0] px-6 py-2.5 text-sm font-semibold text-[#141517] hover:bg-[#7CC4A5]"
              >
                View Demo Projects →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
