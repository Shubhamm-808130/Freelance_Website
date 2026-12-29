// Cloudflare Pages Function: GET /api/audit?url=https://example.com
// Fetches target HTML server-side (bypassing browser CORS) and returns raw HTML + timing metadata.

interface PagesContext {
  request: Request;
}

const PRIVATE_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^172\.(1[6-9]|2\d|3[0-1])\./,
  /^0\.0\.0\.0$/,
  /^::1$/,
  /\.local$/i,
  /\.internal$/i,
];

function isBlockedHost(hostname: string): boolean {
  return PRIVATE_HOST_PATTERNS.some((re) => re.test(hostname));
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const reqUrl = new URL(context.request.url);
  const rawTarget = (reqUrl.searchParams.get("url") || "").trim();

  if (!rawTarget) {
    return Response.json({ error: "Missing url parameter." }, { status: 400 });
  }

  let normalized = rawTarget;
  if (!/^https?:\/\//i.test(normalized)) {
    normalized = `https://${normalized}`;
  }

  let targetUrl: URL;
  try {
    targetUrl = new URL(normalized);
  } catch {
    return Response.json({ error: "Invalid URL format." }, { status: 400 });
  }

  if (targetUrl.protocol !== "http:" && targetUrl.protocol !== "https:") {
    return Response.json(
      { error: "Only http and https URLs are supported." },
      { status: 400 }
    );
  }

  if (isBlockedHost(targetUrl.hostname)) {
    return Response.json(
      { error: "Private or local network URLs cannot be audited." },
      { status: 400 }
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  const start = Date.now();

  try {
    const res = await fetch(targetUrl.toString(), {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; ASDigitalWebAuditBot/1.0; +https://asdigitalweb.pages.dev/audit)",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
    });

    const ttfbMs = Date.now() - start;
    const contentType = res.headers.get("content-type") || "";
    const html = await res.text();
    const trimmedHtml = html.slice(0, 600_000);

    return Response.json(
      {
        finalUrl: res.url || targetUrl.toString(),
        status: res.status,
        ttfbMs,
        contentType,
        html: trimmedHtml,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (err) {
    const message =
      err instanceof Error && err.name === "AbortError"
        ? "Target website timed out after 10 seconds."
        : "Could not reach the target website.";
    return Response.json({ error: message }, { status: 502 });
  } finally {
    clearTimeout(timeout);
  }
}
