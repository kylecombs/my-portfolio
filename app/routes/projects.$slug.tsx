import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import {
  Link,
  isRouteErrorResponse,
  useLoaderData,
  useRouteError,
} from "@remix-run/react";
import { useEffect, useState } from "react";
import { MediaCarousel } from "~/components/Projects";
import { Tags, smallLabelClass } from "~/components/Tags";
import { companyLogos, isPlaceholder, projects } from "~/data/portfolio";
import { pageMeta } from "~/utils/meta";

export function loader({ params }: LoaderFunctionArgs) {
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) throw new Response("Not found", { status: 404 });
  return { index };
}

// Search results show about 155 characters of a description.
function summary(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  if (!data) return [{ title: "Project not found — Kyle Combs" }];
  const p = projects[data.index];
  const poster = p.media?.[0];
  return pageMeta({
    title: `${p.title} — Kyle Combs`,
    description: summary(p.problem ?? p.built),
    path: `/projects/${p.slug}`,
    image: poster && {
      path: poster.poster,
      width: "1920",
      height: "1080",
      alt: poster.alt,
    },
  });
};

export default function ProjectPage() {
  const { index } = useLoaderData<typeof loader>();
  const p = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  // The carousel picks the phone or desktop cut from the screen size, which
  // the server can't know, so the server renders the poster and the carousel
  // takes over once the page is running in the browser.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const parts = [
    { label: "Problem", text: p.problem },
    { label: "Built", text: p.built },
    { label: "Result", text: p.result },
  ].filter((part): part is { label: string; text: string } => !!part.text);

  return (
    <div className="min-h-screen pb-24 pt-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb">
          <Link
            to="/projects"
            className="inline-flex min-h-11 items-center gap-2 font-neue-haas text-lg text-gray-800 transition-colors hover:text-dark-green"
          >
            <span aria-hidden="true">←</span> All projects
          </Link>
        </nav>

        <article className="mt-10">
          <header className="border-b border-dark-green/20 pb-8">
            <p className="inline-flex items-center gap-2 font-neue-haas text-sm uppercase tracking-widest text-dark-green/70">
              {companyLogos[p.context] && (
                <img
                  src={companyLogos[p.context]}
                  alt=""
                  className="h-5 w-auto"
                />
              )}
              {p.year ? `${p.context} · ${p.year}` : p.context}
            </p>
            <h1 className="mt-4 font-neue-haas text-4xl font-medium text-dark-green sm:text-6xl">
              {p.title}
            </h1>
          </header>

          {p.media && (
            // On phones the carousel bleeds 1.5rem past its parent; this page's
            // gutter is 1rem, so pad 0.5rem to land it on the screen edges.
            <div className="mt-10 px-2 sm:px-0">
              {hydrated ? (
                <MediaCarousel media={p.media} title={p.title} />
              ) : (
                // The carousel's first slide as a still, in the same box, so
                // the layout doesn't shift when the carousel replaces it.
                <div className="-mx-6 sm:mx-0">
                  <div className="border-y border-dark-green/20 sm:border">
                    <picture>
                      {p.media[0].mobile && (
                        <source
                          media="(max-width: 639px)"
                          srcSet={p.media[0].mobile.poster}
                        />
                      )}
                      <img
                        src={p.media[0].poster}
                        alt={p.media[0].alt}
                        className={`block bg-dark-green/10 object-cover ${
                          p.media[0].mobile
                            ? "mx-auto aspect-[9/16] w-[min(100%,calc(94svh*9/16))] sm:aspect-video sm:w-full"
                            : "aspect-video w-full"
                        }`}
                      />
                    </picture>
                  </div>
                </div>
              )}
            </div>
          )}

          <dl className="mt-10 space-y-8">
            {parts.map((part) => (
              <div key={part.label}>
                <dt className={smallLabelClass}>{part.label}</dt>
                <dd className="mt-2 font-neue-haas text-lg leading-relaxed text-gray-800">
                  {part.text}
                </dd>
              </div>
            ))}
          </dl>

          <Tags items={p.tags} />

          {p.link &&
            (isPlaceholder(p.link.href) ? (
              <p className="mt-8 font-neue-haas text-base text-gray-800">
                {p.link.label} {p.link.href}
              </p>
            ) : (
              <a
                href={p.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex min-h-11 items-center gap-2 font-neue-haas text-base font-medium text-dark-green"
              >
                {p.link.label}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
        </article>

        <nav
          aria-label="More projects"
          className="mt-16 grid gap-4 border-t border-dark-green/20 pt-8 font-neue-haas sm:grid-cols-2"
        >
          <Link
            to={`/projects/${prev.slug}`}
            className="group flex min-h-11 flex-col text-gray-800 transition-colors hover:text-dark-green"
          >
            <span className={smallLabelClass}>Previous</span>
            <span className="mt-1 text-lg">
              <span aria-hidden="true">← </span>
              {prev.title}
            </span>
          </Link>
          <Link
            to={`/projects/${next.slug}`}
            className="group flex min-h-11 flex-col text-gray-800 transition-colors hover:text-dark-green sm:items-end sm:text-right"
          >
            <span className={smallLabelClass}>Next</span>
            <span className="mt-1 text-lg">
              {next.title}
              <span aria-hidden="true"> →</span>
            </span>
          </Link>
        </nav>
      </div>
    </div>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <div className="mx-auto min-h-screen max-w-4xl px-4 pt-24 sm:px-6 lg:px-8">
      <h1 className="font-neue-haas text-4xl font-medium text-dark-green">
        {notFound ? "Project not found" : "Something went wrong"}
      </h1>
      <Link
        to="/projects"
        className="mt-6 inline-flex min-h-11 items-center gap-2 font-neue-haas text-lg text-gray-800 hover:text-dark-green"
      >
        <span aria-hidden="true">←</span> All projects
      </Link>
    </div>
  );
}
