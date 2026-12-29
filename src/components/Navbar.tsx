"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { siteConfig } from "@/data/site";

const navLinks = [
  { id: "services", label: "Services", href: "/#services" },
  { id: "work", label: "Project", href: "/#work" },
  { id: "clients", label: "Work", href: "/#clients" },
  { id: "process", label: "Process", href: "/#process" },
  { id: "team", label: "Team", href: "/#team" },
  { id: "why-us", label: "Why Us", href: "/#why-us" },
  { id: "faq", label: "FAQ", href: "/#faq" },
  { id: "contact", label: "Contact Us", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const updateActiveSection = () => {
      if (window.scrollY < 160) {
        setActiveId(null);
        return;
      }

      const triggerY = window.innerHeight * 0.35;
      let current: string | null = null;

      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = link.id;
        }
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  return (
    <header className="sticky top-3 z-50 px-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#141517]/95 px-4 py-2 text-[#F6F5F0] shadow-lg backdrop-blur-md sm:px-6">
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
        </Link>

        <nav className="hidden items-center gap-0.5 lg:gap-1.5 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors lg:px-3 lg:text-sm ${
                  isActive ? "text-[#F6F5F0]" : "text-[#A3A6AE] hover:text-[#F6F5F0]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-glass-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/20 bg-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/audit"
            className="ml-1 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-[#7CC4A5] transition-colors hover:text-[#F6F5F0]"
          >
            Free Audit
          </Link>
          <a
            href={siteConfig.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-[#A3A6AE] transition-colors hover:text-[#F6F5F0]"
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
          className="inline-flex items-center justify-center rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold text-[#F6F5F0] md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-[#141517] p-5 text-[#F6F5F0] shadow-xl md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.id);
                    setOpen(false);
                  }}
                  className={`rounded-xl px-3 py-2 text-base font-medium transition-colors ${
                    isActive
                      ? "border border-white/20 bg-white/12 text-[#F6F5F0] backdrop-blur-md"
                      : "text-[#F6F5F0]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/audit"
              onClick={() => setOpen(false)}
              className="px-3 py-2 text-base font-medium text-[#7CC4A5]"
            >
              Free Audit
            </Link>
            <a
              href={siteConfig.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="px-3 py-2 text-base font-medium text-[#A3A6AE]"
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
