import type { MetaFunction } from "@remix-run/node";
import { Projects } from "~/components/Projects";
import { pageMeta } from "~/utils/meta";

export const meta: MetaFunction = () =>
  pageMeta({
    title: "Projects — Kyle Combs",
    description:
      "Work by Kyle Combs: Shopify storefronts and extensions, reservations and ticketing, analytics pipelines, AI coding workflows, and more.",
    path: "/projects",
  });

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-8">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          className="inline-flex min-h-11 items-center gap-2 font-neue-haas text-lg text-gray-800 transition-colors hover:text-dark-green"
        >
          <span aria-hidden="true">←</span> Kyle Combs
        </a>
      </nav>
      <Projects title="All projects" headingAs="h1" />
    </div>
  );
}
