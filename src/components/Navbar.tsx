"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/data/site";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Team", href: "/#team" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 px-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#141517]/95 px-4 py-2.5 text-[#F6F5F0] shadow-lg backdrop-blur-md sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-base font-bold tracking-tight"
        >
          <Image
            src="/images/logo.jpg"
            alt={`${siteConfig.name} logo`}
            width={28}
            height={28}
            className="h-7 w-7 rounded-full object-cover"
          />
          <span>{siteConfig.name}</span>
          <span className="hidden items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#7CC4A5] sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22C55E]" />
            AVAILABLE
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A3A6AE] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={siteConfig.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#7CC4A5] transition-colors hover:text-white"
          >
            Portfolio <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#contact"
            className="rounded-full bg-[#F6F5F0] px-5 py-2 text-sm font-semibold text-[#141517] transition-all hover:bg-[#7CC4A5] hover:text-[#141517]"
          >
            Let&apos;s Discuss →
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#F6F5F0] md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-[#141517] p-5 text-[#F6F5F0] shadow-xl md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-base font-medium text-[#E2E0D8]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={siteConfig.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="py-1.5 text-base font-medium text-[#7CC4A5]"
            >
              Portfolio ↗
            </a>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-[#0F523A] px-5 py-2.5 text-sm font-semibold text-[#F6F5F0]"
            >
              Let&apos;s Discuss →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
