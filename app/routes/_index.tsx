import type { MetaFunction } from "@remix-run/node";
import { Hero } from "~/components/Hero";
import { Services } from "~/components/Services";
import { Projects } from "~/components/Projects";
import { HowIWork } from "~/components/HowIWork";
import { About } from "~/components/About";
import { Experience } from "~/components/Experience";
import { Contact } from "~/components/Contact";
import { selectedWorkCount } from "~/data/portfolio";
import { pageMeta } from "~/utils/meta";
import { homeStructuredData } from "~/utils/structuredData";

const title = "Kyle Combs — Fullstack & Product Engineer, NYC";
const description =
  "Fullstack engineer seeking a full-time role (remote, hybrid or in person in NYC), also open to contracts: React frontends, Node and Rails APIs, Shopify apps, and dbt/Snowflake data pipelines.";

export const meta: MetaFunction = () => [
  ...pageMeta({ title, description, path: "/" }),
  { "script:ld+json": homeStructuredData },
];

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
