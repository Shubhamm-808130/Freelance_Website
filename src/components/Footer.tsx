import { siteConfig } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E0D8] bg-[#F6F5F0] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-[#141517]">
            {siteConfig.name} — {siteConfig.tagline}
          </p>
          <p className="mt-1 text-xs text-[#5A5D64]">
            Built by Shubham Kumar &amp; Arvind Kr. Patel · © {year}
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs font-medium text-[#5A5D64]">
          <a href="#services" className="hover:text-[#141517]">
            Services
          </a>
          <a href="#work" className="hover:text-[#141517]">
            Work
          </a>
          <a href="#team" className="hover:text-[#141517]">
            Team
          </a>
          <a href="#contact" className="hover:text-[#141517]">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
