import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // When a human browser opens /sitemap.xml they see raw XML.
  // Redirect them to the styled HTML sitemap instead.
  // Search-engine bots (Googlebot etc.) don't send "text/html" in Accept,
  // so they fall through and receive the proper XML response.
  if (pathname === "/sitemap.xml") {
    const accept = request.headers.get("accept") ?? "";
    const fetchMode = request.headers.get("sec-fetch-mode") ?? "";
    const fetchDest = request.headers.get("sec-fetch-dest") ?? "";
    const isInteractiveBrowserNav =
      fetchMode === "navigate" ||
      fetchDest === "document" ||
      (accept.includes("text/html") && !accept.includes("application/xml") && !accept.includes("text/xml"));

    if (isInteractiveBrowserNav) {
      // 307, not 301: a permanent redirect is cached against the URL alone,
      // so a browser or CDN that stored the human redirect could replay it
      // for a crawler's XML fetch and hide the sitemap. Vary tells caches the
      // response depends on Accept and Sec-Fetch-Mode.
      const res = NextResponse.redirect(new URL("/sitemap", request.url), {
        status: 307,
      });
      res.headers.set("Vary", "Accept, Sec-Fetch-Mode");
      return res;
    }
    const res = NextResponse.next();
    res.headers.set("Vary", "Accept, Sec-Fetch-Mode");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/sitemap.xml"],
};
