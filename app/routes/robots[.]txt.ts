import type { LoaderFunctionArgs } from "@remix-run/node";
import { getSiteUrl } from "~/utils/siteUrl";

export function loader({ request }: LoaderFunctionArgs) {
  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${getSiteUrl(request)}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
