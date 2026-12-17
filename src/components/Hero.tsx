"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { capabilitiesMarquee } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const heroChecks = [
  "Mobile-First UI",
  "Sub-Second Load Speed",
  "SEO & Ad-Pixel Ready",
];

export default function Hero() {
  return (
    <section className="border-b border-[#E2E0D8] pt-12 pb-16 md:pt-16 md:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Copy, Proof & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E2E0D8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#5A5D64]"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#0F523A]" />
              Varanasi &amp; Worldwide · Engineering + Growth Studio
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="mt-7 text-4xl leading-[1.06] font-semibold tracking-tight text-[#141517] sm:text-5xl xl:text-[3.75rem]"
            >
              Websites that{" "}
              <span className="font-serif font-normal italic text-[#0F523A]">
                actually bring
              </span>{" "}
              you clients — not just visitors.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#5A5D64] sm:text-lg"
            >
              We pair{" "}
              <strong className="font-semibold text-[#141517]">
                custom Full-Stack Engineering
              </strong>{" "}
              with{" "}
              <strong className="font-semibold text-[#141517]">
                SEO, Meta Ads &amp; Google Ads
              </strong>{" "}
              so your website loads in under a second and converts traffic into
              real inquiries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#141517]"
            >
              {heroChecks.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#0F523A]/15 text-[10px] font-bold text-[#0F523A]">
                    ✓
                  </span>
                  {item}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F523A] px-7 py-3.5 text-sm font-semibold text-[#F6F5F0] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0A3D2B] hover:shadow-md"
              >
                Book a Free Strategy Call
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4D1C7] bg-white px-7 py-3.5 text-sm font-semibold text-[#141517] transition-all hover:-translate-y-0.5 hover:border-[#141517]"
              >
                See Demo Work
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-5 font-mono text-xs text-[#5A5D64]"
            >
              • Free 15-min consultation &nbsp;• Reply within 24 hours &nbsp;• Direct founder access
            </motion.p>
          </div>

          {/* Right Column — 3D Multi-Device & Growth Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#E2E0D8] bg-[#F6F5F0] shadow-sm">
              <Image
                src="/images/hero-showcase.jpg"
                alt="Full-Stack Website Development, SEO Analytics, and Paid Ads Multi-Device Showcase"
                width={1024}
                height={768}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Smooth Capabilities Marquee */}
        <div className="mt-14 overflow-hidden border-y border-[#E2E0D8] py-4">
          <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-8">
            {[...capabilitiesMarquee, ...capabilitiesMarquee].map((cap, i) => (
              <span
                key={`${cap}-${i}`}
                className="inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-wider text-[#5A5D64]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F523A]" />
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
