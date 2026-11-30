import type { MetaFunction } from "@remix-run/node";
import { Hero } from "~/components/Hero";
import { Services } from "~/components/Services";
import { Projects } from "~/components/Projects";
import { HowIWork } from "~/components/HowIWork";
import { About } from "~/components/About";
import { Experience } from "~/components/Experience";
import { Contact } from "~/components/Contact";
import { selectedWorkCount } from "~/data/portfolio";
import { canonicalUrl, ogImage } from "~/utils/siteUrl";

const title = "Kyle Combs — Fullstack & Product Engineer, NYC";
const description =
  "Fullstack engineer seeking a full-time role (remote, hybrid or in person in NYC), also open to contracts: React frontends, Node and Rails APIs, Shopify apps, and dbt/Snowflake data pipelines.";

export const meta: MetaFunction = () => {
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: canonicalUrl("/") },
    { property: "og:type", content: "website" },
    { property: "og:url", content: canonicalUrl("/") },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: ogImage.url },
    { property: "og:image:width", content: ogImage.width },
    { property: "og:image:height", content: ogImage.height },
    { property: "og:image:alt", content: ogImage.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage.url },
    { name: "twitter:image:alt", content: ogImage.alt },
  ];
};

export default function Index() {
  return (
    <div className="min-h-screen bg-transparent">
      <Hero />

      <Services />

      <Projects limit={selectedWorkCount} />

      <HowIWork />

      <About />

      <Experience />

      <Contact />
    </div>
  );
}
