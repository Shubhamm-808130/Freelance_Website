import Link from "next/link";
import { siteConfig } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E0D8] bg-[#F6F5F0] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold text-[#141517]">
            {siteConfig.name} — {siteConfig.tagline}
          </p>
          <p className="mt-1 text-xs text-[#5A5D64]">
            Built by Shubham Kumar &amp; Arvind Kr. Patel · © {year}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#5A5D64]">
          <Link href="/website-development-varanasi" className="hover:text-[#0F523A]">
            Web Development Varanasi
          </Link>
          <Link href="/seo-meta-ads-agency" className="hover:text-[#0F523A]">
            SEO &amp; Meta/Google Ads
          </Link>
          <Link href="/#work" className="hover:text-[#141517]">
            Work
          </Link>
          <Link href="/#team" className="hover:text-[#141517]">
            Team
          </Link>
          <Link href="/#contact" className="hover:text-[#141517]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
