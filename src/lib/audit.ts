export type AuditSeverity = "pass" | "warning" | "critical";
export type AuditCategory = "SEO" | "Performance" | "Accessibility" | "Security";

export interface AuditCheck {
  id: string;
  title: string;
  category: AuditCategory;
  severity: AuditSeverity;
  metric: string;
  points: number;
  maxPoints: number;
  excerpt?: string;
  actionItem: string;
}

export interface CoreWebVitals {
  performanceScore: number | null;
  seoScore: number | null;
  accessibilityScore: number | null;
  bestPracticesScore: number | null;
  fcp: string | null;
  lcp: string | null;
  cls: string | null;
  speedIndex: string | null;
}

export interface AuditReport {
  url: string;
  analyzedAt: string;
  overallScore: number;
  grade: string;
  ttfbMs: number | null;
  httpStatus: number | null;
  htmlSizeKb: number;
  wordCount: number;
  imageCount: number;
  checks: AuditCheck[];
  vitals: CoreWebVitals;
  counts: {
    all: number;
    critical: number;
    warning: number;
    pass: number;
  };
  source: "server" | "fallback" | "pagespeed-only";
}

export function computeCategoryScore(
  checks: AuditCheck[],
  category: AuditCategory
): number {
  const matching = checks.filter((c) => c.category === category);
  if (matching.length === 0) return 100;
  const pts = matching.reduce((s, c) => s + c.points, 0);
  const max = matching.reduce((s, c) => s + c.maxPoints, 0);
  return max > 0 ? Math.round((pts / max) * 100) : 100;
}

export function buildFixReportMarkdown(report: AuditReport): string {
  const issues = report.checks.filter((c) => c.severity !== "pass");
  const lines: string[] = [
    `# Website Audit Report — ${report.url}`,
    `- **Overall Score:** ${report.overallScore}/100 (Grade ${report.grade})`,
    `- **Audited At:** ${report.analyzedAt}`,
    `- **Summary:** ${report.counts.pass} passed, ${report.counts.warning} warnings, ${report.counts.critical} critical`,
    "",
    "## Category Scores",
    `- Performance: ${report.vitals.performanceScore ?? computeCategoryScore(report.checks, "Performance")}/100`,
    `- SEO: ${report.vitals.seoScore ?? computeCategoryScore(report.checks, "SEO")}/100`,
    `- Accessibility: ${report.vitals.accessibilityScore ?? computeCategoryScore(report.checks, "Accessibility")}/100`,
    `- Best Practices / Security: ${report.vitals.bestPracticesScore ?? computeCategoryScore(report.checks, "Security")}/100`,
    "",
  ];

  if (issues.length === 0) {
    lines.push("## Issues Found", "No critical issues or warnings detected!");
  } else {
    lines.push("## Issues to Fix", "");
    issues.forEach((item, idx) => {
      lines.push(
        `### ${idx + 1}. [${item.severity.toUpperCase()}] ${item.title} (${item.metric})`,
        `- **Category:** ${item.category}`,
        ...(item.excerpt ? [`- **Current Value:** \`${item.excerpt}\``] : []),
        `- **How to Fix:** ${item.actionItem}`,
        ""
      );
    });
  }

  return lines.join("\n");
}

export function normalizeAuditUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const withProto = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const u = new URL(withProto);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    if (!u.hostname.includes(".")) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export function analyzeHtmlDocument(
  html: string,
  finalUrl: string,
  ttfbMs: number | null
): AuditCheck[] {
  const checks: AuditCheck[] = [];
  const doc = new DOMParser().parseFromString(html, "text/html");

  // 1. HTTPS / SSL
  const isHttps = finalUrl.startsWith("https://");
  checks.push({
    id: "https",
    title: "HTTPS Encryption",
    category: "Security",
    severity: isHttps ? "pass" : "critical",
    metric: isHttps ? "Enabled" : "Not HTTPS",
    points: isHttps ? 10 : 0,
    maxPoints: 10,
    excerpt: finalUrl,
    actionItem: isHttps
      ? "Site is served over HTTPS, protecting visitor data and boosting search trust."
      : "Enable SSL/HTTPS and redirect all HTTP traffic to HTTPS immediately.",
  });

  // 2. Title Tag
  const titleText = (doc.querySelector("title")?.textContent || "").trim();
  const titleLen = titleText.length;
  const titleStatus: AuditSeverity =
    titleLen === 0
      ? "critical"
      : titleLen >= 30 && titleLen <= 60
      ? "pass"
      : "warning";
  checks.push({
    id: "title-tag",
    title: "Title Tag",
    category: "SEO",
    severity: titleStatus,
    metric: titleLen === 0 ? "Missing" : `${titleLen} characters`,
    points: titleStatus === "pass" ? 12 : titleStatus === "warning" ? 6 : 0,
    maxPoints: 12,
    excerpt: titleText || undefined,
    actionItem:
      titleLen === 0
        ? "Add a descriptive <title> tag between 30–60 characters."
        : titleLen < 30
        ? "Title is shorter than 30 characters. Expand it with your primary keyword."
        : titleLen > 60
        ? "Title exceeds 60 characters and may truncate in search snippets. Tighten to 30–60 characters."
        : "Title length is optimal for Google search snippets.",
  });

  // 3. Meta Description
  const metaDesc = (
    doc
      .querySelector('meta[name="description"]')
      ?.getAttribute("content") || ""
  ).trim();
  const descLen = metaDesc.length;
  const descStatus: AuditSeverity =
    descLen === 0
      ? "critical"
      : descLen >= 70 && descLen <= 160
      ? "pass"
      : "warning";
  checks.push({
    id: "meta-description",
    title: "Meta Description",
    category: "SEO",
    severity: descStatus,
    metric: descLen === 0 ? "Missing" : `${descLen} characters`,
    points: descStatus === "pass" ? 12 : descStatus === "warning" ? 6 : 0,
    maxPoints: 12,
    excerpt: metaDesc || undefined,
    actionItem:
      descLen === 0
        ? "Add a compelling meta description (120–160 characters) to improve click-through rate."
        : descLen < 70
        ? "Meta description is quite short. Aim for 120–160 characters summarizing your value."
        : descLen > 160
        ? "Meta description exceeds 160 characters and will likely be truncated by search engines."
        : "Meta description is concise and within the ideal 160-character limit.",
  });

  // 4. H1 Heading
  const h1Elements = Array.from(doc.querySelectorAll("h1"));
  const h1Text = (h1Elements[0]?.textContent || "").trim().replace(/\s+/g, " ");
  const h1Status: AuditSeverity =
    h1Elements.length === 1 && h1Text.length > 0
      ? "pass"
      : h1Elements.length === 0
      ? "critical"
      : "warning";
  checks.push({
    id: "h1-heading",
    title: "Primary H1 Heading",
    category: "SEO",
    severity: h1Status,
    metric:
      h1Elements.length === 0
        ? "No H1 found"
        : `${h1Elements.length} H1 tag${h1Elements.length > 1 ? "s" : ""}`,
    points: h1Status === "pass" ? 10 : h1Status === "warning" ? 5 : 0,
    maxPoints: 10,
    excerpt: h1Text || undefined,
    actionItem:
      h1Elements.length === 0
        ? "Add a single clear <h1> headline describing the main offer on the page."
        : h1Elements.length > 1
        ? "Multiple <h1> tags detected. Keep one primary <h1> and use <h2>–<h3> for sub-sections."
        : "Single primary <h1> heading is properly structured.",
  });

  // 5. Canonical Tag
  const canonical = (
    doc.querySelector('link[rel="canonical"]')?.getAttribute("href") || ""
  ).trim();
  checks.push({
    id: "canonical",
    title: "Canonical URL",
    category: "SEO",
    severity: canonical ? "pass" : "warning",
    metric: canonical ? "Configured" : "Missing",
    points: canonical ? 8 : 2,
    maxPoints: 8,
    excerpt: canonical || undefined,
    actionItem: canonical
      ? "Canonical tag helps prevent duplicate-content indexing issues."
      : 'Add <link rel="canonical" href="..."> in <head> to consolidate search ranking signals.',
  });

  // 6. Mobile Viewport
  const viewport = (
    doc.querySelector('meta[name="viewport"]')?.getAttribute("content") || ""
  ).trim();
  const hasViewport = viewport.includes("width=device-width");
  checks.push({
    id: "viewport",
    title: "Mobile Viewport",
    category: "Accessibility",
    severity: hasViewport ? "pass" : "critical",
    metric: hasViewport ? "Responsive" : "Missing",
    points: hasViewport ? 10 : 0,
    maxPoints: 10,
    excerpt: viewport || undefined,
    actionItem: hasViewport
      ? "Viewport meta tag is configured for mobile devices."
      : 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> for mobile responsiveness.',
  });

  // 7. Open Graph Social Tags
  const ogTitle = doc
    .querySelector('meta[property="og:title"]')
    ?.getAttribute("content");
  const ogImage = doc
    .querySelector('meta[property="og:image"]')
    ?.getAttribute("content");
  const ogStatus: AuditSeverity =
    ogTitle && ogImage ? "pass" : ogTitle || ogImage ? "warning" : "critical";
  checks.push({
    id: "open-graph",
    title: "Social Share Preview (Open Graph)",
    category: "SEO",
    severity: ogStatus,
    metric:
      ogStatus === "pass"
        ? "Title & Image set"
        : ogStatus === "warning"
        ? "Partial tags"
        : "Missing",
    points: ogStatus === "pass" ? 10 : ogStatus === "warning" ? 5 : 0,
    maxPoints: 10,
    excerpt: ogImage || ogTitle || undefined,
    actionItem:
      ogStatus === "pass"
        ? "Links shared on WhatsApp, LinkedIn, and Facebook will show a rich preview card."
        : "Add og:title, og:description, and og:image meta tags so shared links look professional.",
  });

  // 8. Structured Data (JSON-LD)
  const jsonLdScripts = doc.querySelectorAll(
    'script[type="application/ld+json"]'
  );
  checks.push({
    id: "schema",
    title: "Structured Data (JSON-LD)",
    category: "SEO",
    severity: jsonLdScripts.length > 0 ? "pass" : "warning",
    metric:
      jsonLdScripts.length > 0
        ? `${jsonLdScripts.length} schema block${jsonLdScripts.length > 1 ? "s" : ""}`
        : "Not detected",
    points: jsonLdScripts.length > 0 ? 8 : 2,
    maxPoints: 8,
    actionItem:
      jsonLdScripts.length > 0
        ? "Structured data helps Google understand your business and rich results."
        : "Add Organization / LocalBusiness JSON-LD schema to boost rich snippet eligibility.",
  });

  // 9. Image Alt Text
  const images = Array.from(doc.querySelectorAll("img"));
  const missingAlt = images.filter((img) => {
    const alt = img.getAttribute("alt");
    return alt === null || alt.trim() === "";
  });
  const altStatus: AuditSeverity =
    images.length === 0 || missingAlt.length === 0
      ? "pass"
      : missingAlt.length <= 2
      ? "warning"
      : "critical";
  checks.push({
    id: "image-alt",
    title: "Image Alt Attributes",
    category: "Accessibility",
    severity: altStatus,
    metric:
      images.length === 0
        ? "No <img> tags"
        : missingAlt.length === 0
        ? `All ${images.length} images have alt`
        : `${missingAlt.length}/${images.length} missing alt`,
    points: altStatus === "pass" ? 10 : altStatus === "warning" ? 5 : 0,
    maxPoints: 10,
    actionItem:
      missingAlt.length === 0
        ? "All images include descriptive alt text for screen readers and image SEO."
        : `Add descriptive alt="..." attributes to ${missingAlt.length} image(s) for accessibility and Google Images SEO.`,
  });

  // 10. Server Response Speed (TTFB)
  if (ttfbMs !== null) {
    const speedStatus: AuditSeverity =
      ttfbMs <= 600 ? "pass" : ttfbMs <= 1400 ? "warning" : "critical";
    checks.push({
      id: "ttfb",
      title: "Server Response Speed (TTFB)",
      category: "Performance",
      severity: speedStatus,
      metric: `${ttfbMs} ms`,
      points: speedStatus === "pass" ? 10 : speedStatus === "warning" ? 5 : 2,
      maxPoints: 10,
      actionItem:
        speedStatus === "pass"
          ? "Fast server response time under 600 ms."
          : "Optimize server caching, CDN edge delivery, or database queries to bring TTFB under 600 ms.",
    });
  }

  return checks;
}

export function computeGrade(score: number): string {
  if (score >= 92) return "A+";
  if (score >= 84) return "A";
  if (score >= 72) return "B";
  if (score >= 58) return "C";
  return "D";
}
