import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: `SEO, Meta Ads & Google Ads Agency | ${siteConfig.name}`,
  description:
    "Grow your business with Technical SEO, Local Google Maps SEO, Meta Ads (Facebook & Instagram), and Google Search Ads managed by Arvind Kr. Patel at AS DigitalWeb.",
  keywords: [
    "SEO Agency in Varanasi",
    "Meta Ads Expert India",
    "Facebook and Instagram Ads Management",
    "Google Ads Agency Varanasi",
    "Local SEO Services UP",
    "GA4 and Meta Pixel Setup",
    "AS DigitalWeb",
  ],
  alternates: {
    canonical: `${siteConfig.url}/seo-meta-ads-agency`,
  },
  openGraph: {
    title: `SEO, Meta Ads & Google Ads Agency — ${siteConfig.name}`,
    description:
      "Data-driven SEO, Meta Ads, and Google Search Ads paired with fast landing pages so every click counts.",
    url: `${siteConfig.url}/seo-meta-ads-agency`,
    images: ["/images/og-preview.jpg"],
  },
};

const growthServices = [
  {
    title: "Technical & Local SEO",
    detail:
      "Google Business Profile optimization, schema markup, clean URLs, sitemaps, and keyword-focused landing pages to rank on Google Search & Maps.",
  },
  {
    title: "Meta Ads (Facebook & Instagram)",
    detail:
      "Targeted local and pan-India ad campaigns, creative testing, retargeting audiences, and instant WhatsApp / lead-form funnels.",
  },
  {
    title: "Google Search & Lead Ads",
    detail:
      "Capture high-intent buyers actively searching for your product or service with tightly structured keyword groups and negative keyword filtering.",
  },
  {
    title: "GA4, GTM & Meta Pixel Tracking",
    detail:
      "Clean event tracking wired directly into your website code so you know exactly which ad or keyword generated each lead.",
  },
];

export default function SeoMetaAdsAgencyPage() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-[#E2E0D8] py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C8552E]">
              Performance Marketing · Varanasi &amp; Pan-India
            </p>
            <h1 className="mt-4 text-4xl leading-[1.1] font-semibold tracking-tight text-[#141517] sm:text-5xl">
              SEO, Meta Ads &amp;{" "}
              <span className="font-serif font-normal italic text-[#0F523A]">
                Google Ads
              </span>{" "}
              that turn clicks into inquiries.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#5A5D64]">
              Running ads to a slow website wastes budget. At{" "}
              <strong className="text-[#141517]">{siteConfig.name}</strong>,
              Arvind Kr. Patel manages your SEO and paid ad campaigns while{" "}
              <Link
                href="/website-development-varanasi"
                className="font-semibold text-[#0F523A] underline underline-offset-4"
              >
                fast custom landing pages
              </Link>{" "}
              ensure visitors convert into WhatsApp messages and calls.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/#contact"
                className="rounded-full bg-[#0F523A] px-7 py-3.5 text-sm font-semibold text-[#F6F5F0] transition-colors hover:bg-[#0A3D2B]"
              >
                Get Free Ads &amp; SEO Audit →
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
              Growth systems we set up for your business
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {growthServices.map((item) => (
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
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
