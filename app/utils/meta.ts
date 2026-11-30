import type { MetaDescriptor } from "@remix-run/node";
import { canonicalUrl, ogImage } from "~/utils/siteUrl";

interface PageMeta {
  title: string;
  description: string;
  // The page's path, e.g. "/projects".
  path: string;
  // The link-preview image, when the page has its own. Defaults to ogImage.
  image?: { path: string; width: string; height: string; alt: string };
}

// The title, description, canonical URL and link-preview tags (Open Graph
// and Twitter) for a page, for use in a route's meta function.
export function pageMeta({ title, description, path, image }: PageMeta) {
  const url = canonicalUrl(path);
  const img = image ? { ...image, url: canonicalUrl(image.path) } : ogImage;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Kyle Combs" },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: img.url },
    { property: "og:image:width", content: img.width },
    { property: "og:image:height", content: img.height },
    { property: "og:image:alt", content: img.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: img.url },
    { name: "twitter:image:alt", content: img.alt },
  ] satisfies MetaDescriptor[];
}
