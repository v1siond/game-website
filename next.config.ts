import type { NextConfig } from "next";
import { ENGINE_URL } from "./src/lib/engineLink";
import { securityHeaders } from "./src/lib/securityHeaders";
import { cvPath, defaultLocale, locales } from "./src/i18n/config";
import { worldLinkRedirects } from "./src/lib/worlds/worldLinks";
import { lessonRoutesOnDisk } from "./src/lib/plain/lessonRoutes";

// The lessons are served under /blog beside the posts; this throws, and stops the build, when a lesson and a post
// share a slug.
const lessonRoutes = lessonRoutesOnDisk(process.cwd());

const nextConfig: NextConfig = {
  // No X-Powered-By: the framework name helps nobody but a scanner.
  poweredByHeader: false,
  // CSP, HSTS, referrer and permissions policy for every path (src/lib/securityHeaders.ts).
  async headers() {
    return securityHeaders(process.env.NODE_ENV === "development" ? "development" : "production");
  },
  // Old shared engine links (the engine used to be framed here) go to nebulith with the rest of their path.
  // A language's bare address (/es, /it) has no page of its own (the site is English): it opens that language's CV.
  // An old link to / that names a world or a profession goes on to the worlds at /interactive.
  async redirects() {
    const languageHomes = locales
      .filter((locale) => locale !== defaultLocale)
      .map((locale) => ({ source: `/${locale}`, destination: cvPath(locale), permanent: true }));
    return [
      { source: "/personal-projects/game-engine/:path*", destination: `${ENGINE_URL}/:path*`, permanent: true },
      ...languageHomes,
      ...worldLinkRedirects(),
      ...lessonRoutes.redirects,
    ];
  },
  // Decap's admin is a static page in public/admin; Next serves public files only by their full path,
  // so /admin (where /admin/ redirects) would 404 without this. Each lesson and its markdown copy are built at
  // /lesson/<slug> and served at /blog/<slug> (src/lib/plain/lessonRoutes.ts).
  async rewrites() {
    return [{ source: "/admin", destination: "/admin/index.html" }, ...lessonRoutes.rewrites];
  },
};

export default nextConfig;
