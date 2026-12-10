"use client";

import { useState, FormEvent } from "react";
import { siteConfig, getWhatsAppUrl } from "@/data/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    if (siteConfig.web3formsAccessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setStatus("error");
      setMessage(
        `Form key abhi set nahi hai. Direct email (${siteConfig.email}) ya WhatsApp par message karein, ya src/data/site.ts mein Web3Forms key add karein.`
      );
      return;
    }

    setStatus("submitting");
    formData.append("access_key", siteConfig.web3formsAccessKey);
    formData.append("subject", `New Project Inquiry — ${siteConfig.name}`);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setMessage("Thanks! We received your project details and will reply within 24 hours.");
        form.reset();
      } else {
        setStatus("error");
        setMessage("Something went wrong. Please email or WhatsApp us directly.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please reach out via email or WhatsApp.");
    }
  }

  const whatsappUrl = getWhatsAppUrl();

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#0F523A]">
              Start a Project
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141517] sm:text-4xl">
              Tell us what you want to build or grow.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5A5D64]">
              Share a quick overview of your project. We&apos;ll reply within 24
              hours with honest feedback, a rough timeline, and next steps.
            </p>

            <div className="mt-8 rounded-2xl border border-[#E2E0D8] bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#0F523A]">
                  15-Min Strategy Call
                </span>
                <span className="rounded-full bg-[#0F523A]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0F523A]">
                  FREE (₹0)
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#5A5D64]">
                <li>✓ Website &amp; speed audit</li>
                <li>✓ SEO &amp; Meta/Google Ads roadmap</li>
                <li>✓ Clear timeline &amp; fixed quote</li>
              </ul>
            </div>

            <div className="mt-6 space-y-4 border-t border-[#E2E0D8] pt-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#5A5D64]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 inline-block text-sm font-semibold text-[#141517] hover:text-[#0F523A]"
                  >
                    {siteConfig.email}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#5A5D64]">
                    Phone / Call
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    {siteConfig.phones.map((p) => (
                      <a
                        key={p.number}
                        href={`tel:${p.number.replace(/\s+/g, "")}`}
                        className="inline-block text-sm font-semibold text-[#141517] hover:text-[#0F523A]"
                      >
                        {p.number}{" "}
                        <span className="font-normal text-[#5A5D64]">({p.label})</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#5A5D64]">
                  Location
                </p>
                <p className="mt-1 text-sm font-semibold text-[#141517]">
                  {siteConfig.location}
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#5A5D64]">
                  Quick Chat
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#D4D1C7] bg-white px-5 py-2.5 text-sm font-semibold text-[#141517] transition-colors hover:border-[#0F523A] hover:text-[#0F523A]"
                >
                  Message on WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#E2E0D8] bg-white p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[#141517]"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Rahul Sharma"
                    className="mt-2 w-full rounded-lg border border-[#D4D1C7] bg-[#F6F5F0]/50 px-4 py-2.5 text-sm text-[#141517] outline-none transition-colors focus:border-[#0F523A] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#141517]"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="rahul@company.com"
                    className="mt-2 w-full rounded-lg border border-[#D4D1C7] bg-[#F6F5F0]/50 px-4 py-2.5 text-sm text-[#141517] outline-none transition-colors focus:border-[#0F523A] focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-[#141517]"
                  >
                    Contact / WhatsApp Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    className="mt-2 w-full rounded-lg border border-[#D4D1C7] bg-[#F6F5F0]/50 px-4 py-2.5 text-sm text-[#141517] outline-none transition-colors focus:border-[#0F523A] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-[#141517]"
                  >
                    What do you need help with?
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="mt-2 w-full rounded-lg border border-[#D4D1C7] bg-[#F6F5F0]/50 px-4 py-2.5 text-sm text-[#141517] outline-none transition-colors focus:border-[#0F523A] focus:bg-white"
                  >
                    <option value="Website + SEO & Ads (Full Package)">
                      Website + SEO &amp; Ads (Full Package)
                    </option>
                    <option value="Full-Stack Website / Web App">
                      Full-Stack Website / Web App
                    </option>
                    <option value="SEO, Meta Ads or Google Ads">
                      SEO, Meta Ads or Google Ads
                    </option>
                    <option value="Landing Page for Paid Ads">
                      Landing Page for Paid Ads
                    </option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="details"
                  className="block text-sm font-medium text-[#141517]"
                >
                  Project Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  required
                  placeholder="Tell us about your business, goals, and timeline..."
                  className="mt-2 w-full rounded-lg border border-[#D4D1C7] bg-[#F6F5F0]/50 px-4 py-2.5 text-sm text-[#141517] outline-none transition-colors focus:border-[#0F523A] focus:bg-white"
                />
              </div>

              {status !== "idle" && message && (
                <p
                  className={`mt-4 rounded-lg px-4 py-3 text-sm ${
                    status === "success"
                      ? "bg-[#0F523A]/10 text-[#0F523A]"
                      : "bg-[#C8552E]/10 text-[#C8552E]"
                  }`}
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-6 w-full rounded-full bg-[#0F523A] px-6 py-3.5 text-sm font-semibold text-[#F6F5F0] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0A3D2B] hover:shadow-md disabled:opacity-60"
              >
                {status === "submitting" ? "Sending..." : "Send Project Inquiry"}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
