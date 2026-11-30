// The site's public origin, e.g. "https://kylecombs.com".
//
// SITE_URL wins when it's set. Otherwise the origin comes from the request,
// using the X-Forwarded-* headers that Fly's proxy adds: remix-serve sees
// plain http:// behind the proxy even though visitors use https://.
export function getSiteUrl(request: Request): string {
  const fromEnv = process.env.SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/+$/, "");

  const url = new URL(request.url);
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0].trim();
  const host = request.headers.get("x-forwarded-host") ?? url.host;
  return `${proto || url.protocol.replace(":", "")}://${host}`;
}

// Pages to list in sitemap.xml. Add a path here when you add a page route.
export const sitemapPaths = ["/", "/projects"];
