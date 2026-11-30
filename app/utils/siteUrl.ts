import { projects } from "~/data/portfolio";

// The site's public origin. Canonical URLs, robots.txt and the sitemap all
// use it, so search engines index kyledavidcombs.com and not the fly.dev
// hostname. Route meta functions also run in the browser, so this is a
// constant rather than an environment variable.
export const SITE_URL = "https://kyledavidcombs.com";

// The absolute URL of a path on the site, e.g. canonicalUrl("/projects").
export function canonicalUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

// Pages to list in sitemap.xml. Add a path here when you add a page route;
// project pages are added from the project list.
export const sitemapPaths = [
  "/",
  "/projects",
  ...projects.map((p) => `/projects/${p.slug}`),
];

// The link-preview image for social sites and chat apps (public/og-image.jpg).
export const ogImage = {
  url: canonicalUrl("/og-image.jpg"),
  width: "1200",
  height: "630",
  alt: "KC monogram beside the text Kyle Combs, Fullstack + Product Engineer",
};
