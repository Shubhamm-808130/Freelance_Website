"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function AuditBanner() {
  const [url, setUrl] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (trimmed) {
      router.push(`/audit?url=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/audit");
    }
  };

  return (
    <section
      id="free-audit"
      className="border-b border-[#E2E0D8] bg-[#F6F5F0] py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 rounded-3xl border border-[#E2E0D8] bg-[#141517] p-8 text-[#F6F5F0] md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-medium tracking-wide text-[#7CC4A5]">
                Free Website Audit Tool
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                Test your website&apos;s SEO, speed &amp; UX score for free.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A3A6AE]">
                Get an instant report on Title Tag, Meta Description, HTTPS,
                Mobile Lighthouse Performance, and Core Web Vitals.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-center"
            >
              <label htmlFor="home-audit-url" className="sr-only">
                Website URL
              </label>
              <input
                id="home-audit-url"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://yourwebsite.com"
                className="w-full flex-1 rounded-full border border-white/15 bg-[#1C1E22] px-5 py-3 text-sm text-[#F6F5F0] placeholder:text-[#A3A6AE] outline-none focus:border-[#7CC4A5]"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-[#0F523A] px-6 py-3 text-sm font-semibold text-[#F6F5F0] transition-colors hover:bg-[#0A3D2B]"
              >
                Free Audit →
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
