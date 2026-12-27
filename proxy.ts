import { NextResponse, type NextRequest } from "next/server";
import { MERGED_POSTS } from "./data/blogOverrides";
import { LEGACY_REDIRECTS } from "./data/legacyRedirects";

const STATIC_REDIRECTS: Record<string, string> = {
  "/من-نحن": "/about-us",
  "/عن-الشركة": "/about-us",
  "/اتصل-بنا": "/contact-us",
  "/فروعنا": "/branches",
  "/المقالات": "/blog",
  ...LEGACY_REDIRECTS,
  // Both the old and the current URL of a merged post go straight to its new page.
  ...Object.fromEntries(
    Object.entries(MERGED_POSTS).flatMap(([slug, target]) => [
      [`/blog/${slug}`, target],
      [`/المقالات/${slug}`, target],
    ])
  ),
};

// Archive pages of the old WordPress blog (tags, pagination, feeds, categories,
// authors). The new blog has no such pages, so they all go to the blog index.
const LEGACY_ARCHIVE = /^\/(?:(?:المقالات|blog)\/)?(?:tag|-?page|feed|category|author)(?:\/|$)/;

// Decodes each segment on its own, so a malformed escape (e.g. a URL cut off in the
// middle of a character) leaves only that segment encoded instead of crashing.
function safeDecode(path: string) {
  return path
    .split("/")
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    })
    .join("/");
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const decodedPath = safeDecode(pathname).replace(/\/+$/, "") || "/";

  if (STATIC_REDIRECTS[decodedPath]) {
    const url = request.nextUrl.clone();
    url.pathname = STATIC_REDIRECTS[decodedPath];
    return NextResponse.redirect(url, 301);
  }

  if (LEGACY_ARCHIVE.test(decodedPath)) {
    const url = request.nextUrl.clone();
    url.pathname = "/blog";
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  if (decodedPath.startsWith("/فروعنا/")) {
    const slug = decodedPath.slice("/فروعنا/".length);
    const url = request.nextUrl.clone();
    url.pathname = `/branches/${slug}`;
    return NextResponse.redirect(url, 301);
  }

  if (decodedPath.startsWith("/الفريق/")) {
    const slug = decodedPath.slice("/الفريق/".length);
    const url = request.nextUrl.clone();
    url.pathname = `/team/${slug}`;
    return NextResponse.redirect(url, 301);
  }

  if (decodedPath.startsWith("/المقالات/")) {
    const slug = decodedPath.slice("/المقالات/".length);
    const url = request.nextUrl.clone();
    url.pathname = `/blog/${slug}`;
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|studio|.*\\..*).*)"],
};