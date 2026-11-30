import { canonicalUrl, sitemapPaths } from "~/utils/siteUrl";

export function loader() {
  const urls = sitemapPaths
    .map((path) => `  <url>\n    <loc>${canonicalUrl(path)}</loc>\n  </url>`)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
