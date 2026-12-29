"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import {
  analyzeHtmlDocument,
  buildFixReportMarkdown,
  computeCategoryScore,
  computeGrade,
  normalizeAuditUrl,
  type AuditCheck,
  type AuditReport,
  type AuditSeverity,
  type CoreWebVitals,
} from "@/lib/audit";
import { siteConfig } from "@/data/site";

type FilterTab = "all" | AuditSeverity;

async function fetchHtmlForAudit(targetUrl: string): Promise<{
  html: string;
  finalUrl: string;
  ttfbMs: number | null;
  status: number | null;
  source: "server" | "fallback";
}> {
  // 1. Try Cloudflare Pages Function (/api/audit)
  try {
    const res = await fetch(`/api/audit?url=${encodeURIComponent(targetUrl)}`);
    const contentType = res.headers.get("content-type") || "";
    if (res.ok && contentType.includes("application/json")) {
      const data = await res.json();
      if (data.html) {
        return {
          html: data.html,
          finalUrl: data.finalUrl || targetUrl,
          ttfbMs: typeof data.ttfbMs === "number" ? data.ttfbMs : null,
          status: typeof data.status === "number" ? data.status : null,
          source: "server",
        };
      }
    }
  } catch {
    // Fall through to CORS proxy fallback (useful on local next dev)
  }

  // 2. Fallback for local static dev where /api/audit is not served
  const start = Date.now();
  const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(
    targetUrl
  )}`;
  const fallbackRes = await fetch(proxyUrl);
  if (!fallbackRes.ok) {
    throw new Error("Could not fetch the target website HTML.");
  }
  const html = await fallbackRes.text();
  return {
    html,
    finalUrl: targetUrl,
    ttfbMs: Date.now() - start,
    status: fallbackRes.status,
    source: "fallback",
  };
}

async function fetchGooglePageSpeed(targetUrl: string): Promise<CoreWebVitals> {
  const empty: CoreWebVitals = {
    performanceScore: null,
    seoScore: null,
    accessibilityScore: null,
    bestPracticesScore: null,
    fcp: null,
    lcp: null,
    cls: null,
    speedIndex: null,
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 16000);
    const endpoint = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(
      targetUrl
    )}&strategy=mobile&category=performance&category=seo&category=accessibility&category=best-practices`;

    const res = await fetch(endpoint, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return empty;

    const json = await res.json();
    const cats = json?.lighthouseResult?.categories;
    const audits = json?.lighthouseResult?.audits;

    const toPct = (v: unknown) =>
      typeof v === "number" ? Math.round(v * 100) : null;

    return {
      performanceScore: toPct(cats?.performance?.score),
      seoScore: toPct(cats?.seo?.score),
      accessibilityScore: toPct(cats?.accessibility?.score),
      bestPracticesScore: toPct(cats?.["best-practices"]?.score),
      fcp: audits?.["first-contentful-paint"]?.displayValue || null,
      lcp: audits?.["largest-contentful-paint"]?.displayValue || null,
      cls: audits?.["cumulative-layout-shift"]?.displayValue || null,
      speedIndex: audits?.["speed-index"]?.displayValue || null,
    };
  } catch {
    return empty;
  }
}

export default function WebsiteAuditTool() {
  const searchParams = useSearchParams();
  const initialQueryUrl = searchParams.get("url") || "";

  const [urlInput, setUrlInput] = useState(initialQueryUrl);
  const [loading, setLoading] = useState(false);
  const [stageText, setStageText] = useState("");
  const [error, setError] = useState("");
  const [report, setReport] = useState<AuditReport | null>(null);
  const [filter, setFilter] = useState<FilterTab>("all");
  const [copied, setCopied] = useState(false);

  const runAudit = useCallback(async (rawUrl: string) => {
    const normalized = normalizeAuditUrl(rawUrl);
    if (!normalized) {
      setError("Please enter a valid website URL (e.g., https://example.com).");
      return;
    }

    setError("");
    setLoading(true);
    setFilter("all");
    setStageText("Fetching HTML, SSL & response headers...");

    try {
      const htmlPromise = fetchHtmlForAudit(normalized);
      const psiPromise = fetchGooglePageSpeed(normalized);

      const htmlResult = await htmlPromise;
      setStageText("Analyzing SEO tags, headings & accessibility...");

      const checks: AuditCheck[] = analyzeHtmlDocument(
        htmlResult.html,
        htmlResult.finalUrl,
        htmlResult.ttfbMs
      );

      setStageText("Checking Google Lighthouse & Core Web Vitals...");
      const vitals = await psiPromise;

      if (vitals.performanceScore !== null) {
        const perfSeverity: AuditSeverity =
          vitals.performanceScore >= 85
            ? "pass"
            : vitals.performanceScore >= 55
            ? "warning"
            : "critical";
        checks.push({
          id: "lighthouse-perf",
          title: "Mobile Performance (Google Lighthouse)",
          category: "Performance",
          severity: perfSeverity,
          metric: `${vitals.performanceScore} / 100`,
          points: Math.round((vitals.performanceScore / 100) * 12),
          maxPoints: 12,
          excerpt: vitals.lcp
            ? `LCP: ${vitals.lcp}${vitals.fcp ? ` · FCP: ${vitals.fcp}` : ""}${
                vitals.cls ? ` · CLS: ${vitals.cls}` : ""
              }`
            : undefined,
          actionItem:
            perfSeverity === "pass"
              ? "Strong mobile performance score in Google Lighthouse."
              : "Compress hero images, defer unused JS, and optimize Largest Contentful Paint (LCP).",
        });
      }

      const totalPoints = checks.reduce((acc, c) => acc + c.points, 0);
      const totalMax = checks.reduce((acc, c) => acc + c.maxPoints, 0);
      const overallScore =
        totalMax > 0 ? Math.round((totalPoints / totalMax) * 100) : 0;

      const criticalCount = checks.filter((c) => c.severity === "critical").length;
      const warningCount = checks.filter((c) => c.severity === "warning").length;
      const passCount = checks.filter((c) => c.severity === "pass").length;

      const doc = new DOMParser().parseFromString(htmlResult.html, "text/html");
      const bodyText = (doc.body?.textContent || "").trim();
      const wordCount = bodyText ? bodyText.split(/\s+/).length : 0;
      const imageCount = doc.querySelectorAll("img").length;
      const htmlSizeKb = Math.max(1, Math.round(htmlResult.html.length / 1024));

      setReport({
        url: htmlResult.finalUrl,
        analyzedAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        overallScore,
        grade: computeGrade(overallScore),
        ttfbMs: htmlResult.ttfbMs,
        httpStatus: htmlResult.status,
        htmlSizeKb,
        wordCount,
        imageCount,
        checks,
        vitals,
        counts: {
          all: checks.length,
          critical: criticalCount,
          warning: warningCount,
          pass: passCount,
        },
        source: htmlResult.source,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to audit this URL right now. Please check the URL and try again."
      );
    } finally {
      setLoading(false);
      setStageText("");
    }
  }, []);

  useEffect(() => {
    if (!initialQueryUrl) return;
    const frameId = requestAnimationFrame(() => {
      setUrlInput(initialQueryUrl);
      void runAudit(initialQueryUrl);
    });
    return () => cancelAnimationFrame(frameId);
  }, [initialQueryUrl, runAudit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runAudit(urlInput);
  };

  const severityOrder: Record<AuditSeverity, number> = {
    critical: 0,
    warning: 1,
    pass: 2,
  };

  const filteredChecks = report
    ? (filter === "all"
        ? [...report.checks]
        : report.checks.filter((c) => c.severity === filter)
      ).sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity])
    : [];

  const handleCopyReport = async () => {
    if (!report) return;
    const md = buildFixReportMarkdown(report);
    await navigator.clipboard.writeText(md);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadReport = () => {
    if (!report) return;
    const md = buildFixReportMarkdown(report);
    const hostname = report.url
      .replace(/^https?:\/\//, "")
      .replace(/[^a-z0-9.-]/gi, "-")
      .replace(/-+$/, "");
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `audit-${hostname || "report"}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const whatsappAuditText = report
    ? encodeURIComponent(
        `Hi AS DigitalWeb, I audited my website (${report.url}) and scored ${report.overallScore}/100 (Grade ${report.grade}) with ${report.counts.critical} critical and ${report.counts.warning} warning items. Can you help fix them?`
      )
    : "";

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      {/* Audit Hero & URL Form */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs font-medium tracking-wide text-[#0F523A]">
          Free Instant Website Audit
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#141517] sm:text-5xl">
          Check your site&apos;s{" "}
          <span className="font-serif italic font-normal text-[#0F523A]">
            SEO, speed &amp; UX
          </span>{" "}
          in seconds.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5A5D64]">
          Enter any public website URL to run an instant technical SEO,
          accessibility, security, and Google Lighthouse check — 100% free, no
          sign-up required.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#E2E0D8] bg-white p-2.5 shadow-sm sm:flex-row sm:items-center"
        >
          <label htmlFor="audit-url-input" className="sr-only">
            Website URL to audit
          </label>
          <input
            id="audit-url-input"
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://yourwebsite.com"
            className="w-full flex-1 rounded-xl bg-[#F6F5F0]/60 px-4 py-3 text-sm text-[#141517] placeholder:text-[#5A5D64] outline-none focus:bg-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="shrink-0 rounded-full bg-[#0F523A] px-6 py-3 text-sm font-semibold text-[#F6F5F0] shadow-sm transition-colors hover:bg-[#0A3D2B] disabled:opacity-60"
          >
            {loading ? "Auditing..." : "Run Free Audit →"}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#5A5D64]">
          <span>Try a sample:</span>
          <button
            type="button"
            onClick={() => {
              setUrlInput("https://example.com");
              void runAudit("https://example.com");
            }}
            className="rounded-full border border-[#D4D1C7] bg-white px-4 py-1.5 text-xs font-semibold text-[#141517] transition-colors hover:border-[#141517]"
          >
            example.com
          </button>
          <button
            type="button"
            onClick={() => {
              setUrlInput("https://wikipedia.org");
              void runAudit("https://wikipedia.org");
            }}
            className="rounded-full border border-[#D4D1C7] bg-white px-4 py-1.5 text-xs font-semibold text-[#141517] transition-colors hover:border-[#141517]"
          >
            wikipedia.org
          </button>
        </div>

        {error && (
          <p className="mt-5 rounded-xl border border-[#C8552E]/30 bg-[#C8552E]/10 px-4 py-3 text-sm font-medium text-[#C8552E]">
            {error}
          </p>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-[#E2E0D8] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#E2E0D8] border-t-[#0F523A]" />
          <p className="mt-4 text-sm font-semibold text-[#141517]">
            {stageText || "Running website audit..."}
          </p>
          <p className="mt-1 text-xs text-[#5A5D64]">
            This usually takes 5–12 seconds while Google Lighthouse analyzes
            mobile performance.
          </p>
        </div>
      )}

      {/* Audit Results */}
      {report && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-12 space-y-8"
        >
          {/* Summary Scorecard */}
          <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[#E2E0D8] bg-[#141517] p-7 text-[#F6F5F0] md:grid-cols-12 md:items-center md:p-9">
            <div className="md:col-span-5">
              <p className="font-mono text-xs text-[#7CC4A5]">
                Audit Report · {report.analyzedAt}
              </p>
              <h2 className="mt-2 truncate text-xl font-semibold text-[#F6F5F0]">
                {report.url.replace(/^https?:\/\//, "")}
              </h2>
              <div className="mt-5 flex items-baseline gap-4">
                <span className="text-5xl font-bold tracking-tight text-[#F6F5F0]">
                  {report.overallScore}
                  <span className="text-xl font-normal text-[#A3A6AE]">
                    /100
                  </span>
                </span>
                <span className="rounded-full bg-[#0F523A] px-4 py-1.5 font-mono text-sm font-semibold text-[#F6F5F0]">
                  Grade {report.grade}
                </span>
              </div>
              <p className="mt-3 text-xs text-[#A3A6AE]">
                {report.counts.pass} passed · {report.counts.warning} warnings ·{" "}
                {report.counts.critical} critical
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:col-span-7">
              {[
                {
                  label: "Performance",
                  value:
                    report.vitals.performanceScore ??
                    computeCategoryScore(report.checks, "Performance"),
                },
                {
                  label: "SEO",
                  value:
                    report.vitals.seoScore ??
                    computeCategoryScore(report.checks, "SEO"),
                },
                {
                  label: "Accessibility",
                  value:
                    report.vitals.accessibilityScore ??
                    computeCategoryScore(report.checks, "Accessibility"),
                },
                {
                  label: "Best Practices",
                  value:
                    report.vitals.bestPracticesScore ??
                    computeCategoryScore(report.checks, "Security"),
                },
              ].map((cat) => (
                <div
                  key={cat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-xs text-[#A3A6AE]">{cat.label}</p>
                  <p className="mt-2 text-2xl font-bold text-[#F6F5F0]">
                    {cat.value}
                    <span className="text-xs font-normal text-[#A3A6AE]">
                      /100
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Page Metrics & Core Web Vitals Strip */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              {
                label: "Server TTFB",
                val: report.ttfbMs !== null ? `${report.ttfbMs} ms` : "Checked",
              },
              {
                label: report.vitals.fcp ? "First Contentful Paint" : "HTML Size",
                val: report.vitals.fcp || `${report.htmlSizeKb} KB`,
              },
              {
                label: report.vitals.lcp ? "Largest Contentful Paint" : "Word Count",
                val: report.vitals.lcp || `${report.wordCount} words`,
              },
              {
                label: report.vitals.cls ? "Cumulative Layout Shift" : "Images Checked",
                val: report.vitals.cls || `${report.imageCount} images`,
              },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[#E2E0D8] bg-white p-4"
              >
                <p className="font-mono text-xs text-[#5A5D64]">{m.label}</p>
                <p className="mt-1.5 text-lg font-semibold text-[#141517]">
                  {m.val}
                </p>
              </div>
            ))}
          </div>

          {/* Filter Tabs + Copy / Download Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: `All (${report.counts.all})` },
                  {
                    id: "critical",
                    label: `Critical (${report.counts.critical})`,
                  },
                  {
                    id: "warning",
                    label: `Warnings (${report.counts.warning})`,
                  },
                  { id: "pass", label: `Passed (${report.counts.pass})` },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "bg-[#141517] text-[#F6F5F0]"
                        : "border border-[#D4D1C7] bg-white text-[#141517] hover:border-[#141517]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyReport}
                className="rounded-full border border-[#D4D1C7] bg-white px-4 py-1.5 text-xs font-semibold text-[#141517] transition-colors hover:border-[#141517]"
              >
                {copied ? "Copied Fix Prompt ✓" : "Copy Fix Prompt"}
              </button>
              <button
                type="button"
                onClick={handleDownloadReport}
                className="rounded-full bg-[#141517] px-4 py-1.5 text-xs font-semibold text-[#F6F5F0] transition-colors hover:bg-[#0F523A]"
              >
                Download Report (.md) ↓
              </button>
            </div>
          </div>

          {/* Individual Check Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredChecks.map((check) => {
              const badgeClass =
                check.severity === "pass"
                  ? "bg-[#0F523A]/10 text-[#0F523A]"
                  : check.severity === "warning"
                  ? "bg-[#F59E0B]/15 text-[#141517]"
                  : "bg-[#C8552E]/15 text-[#C8552E]";
              const borderAccent =
                check.severity === "pass"
                  ? "border-t-[#0F523A]"
                  : check.severity === "warning"
                  ? "border-t-[#F59E0B]"
                  : "border-t-[#C8552E]";

              return (
                <article
                  key={check.id}
                  className={`flex flex-col justify-between rounded-2xl border border-[#E2E0D8] border-t-4 ${borderAccent} bg-white p-6 shadow-sm`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${badgeClass}`}
                      >
                        {check.severity === "pass"
                          ? "Passed"
                          : check.severity === "warning"
                          ? "Warning"
                          : "Critical"}
                      </span>
                      <span className="font-mono text-xs text-[#5A5D64]">
                        {check.points} / {check.maxPoints} pts
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-[#141517]">
                      {check.title}
                    </h3>

                    <p className="mt-2 inline-block rounded-lg bg-[#F6F5F0] px-3 py-1 font-mono text-xs text-[#141517]">
                      {check.metric}
                    </p>

                    {check.excerpt && (
                      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#5A5D64]">
                        &ldquo;{check.excerpt}&rdquo;
                      </p>
                    )}
                  </div>

                  <div className="mt-5 rounded-xl bg-[#F6F5F0] p-4">
                    <p className="font-mono text-xs font-semibold text-[#141517]">
                      Recommendation
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5A5D64]">
                      {check.actionItem}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Conversion CTA */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E2E0D8] bg-white p-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-medium text-[#0F523A]">
                Need help fixing these issues?
              </p>
              <h3 className="mt-1.5 text-2xl font-semibold text-[#141517]">
                We can fix your SEO, speed &amp; UX in 48 hours.
              </h3>
              <p className="mt-1.5 text-sm text-[#5A5D64]">
                Send your audit score to Shubham &amp; Arvind for a free custom
                action plan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappAuditText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#0F523A] px-6 py-3 text-sm font-semibold text-[#F6F5F0] transition-colors hover:bg-[#0A3D2B]"
              >
                Send Audit on WhatsApp →
              </a>
              <Link
                href="/#contact"
                className="rounded-full border border-[#D4D1C7] bg-white px-6 py-3 text-sm font-semibold text-[#141517] transition-colors hover:border-[#141517]"
              >
                Book Strategy Call
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
