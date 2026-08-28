import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Stamps the resolved locale onto a request header so the root layout
 * (which wraps every route, including /en/*) can set <html lang> and pass
 * the right locale down to the Navbar/Footer without needing a dynamic
 * [locale] route segment — the two locales use different URL slugs
 * (/tjanster vs /en/services), so a single [locale]/... segment wouldn't
 * fit cleanly anyway.
 *
 * Swedish is the default locale and lives at the root; only /en and /en/*
 * are English.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "sv";

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", locale);

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ["/((?!_next/|api/|favicon.ico|icon|apple-icon|opengraph-image|twitter-image|.*\\..*).*)"],
};
