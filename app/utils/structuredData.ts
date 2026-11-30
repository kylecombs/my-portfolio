import { contact } from "~/data/portfolio";
import { canonicalUrl, SITE_URL } from "~/utils/siteUrl";

const personId = `${SITE_URL}/#person`;

// Schema.org data for the home page, which helps search engines connect
// kyledavidcombs.com with Kyle's LinkedIn and GitHub profiles.
// Check changes at https://search.google.com/test/rich-results.
export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Kyle Combs",
      url: canonicalUrl("/"),
      jobTitle: "Fullstack & Product Engineer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Brooklyn",
        addressRegion: "NY",
        addressCountry: "US",
      },
      sameAs: contact.links
        .map((link) => link.href)
        .filter((href) => href.startsWith("https://")),
      knowsAbout: [
        "React",
        "TypeScript",
        "Node.js",
        "Ruby on Rails",
        "Shopify app development",
        "dbt",
        "Snowflake",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Kyle Combs",
      url: canonicalUrl("/"),
      author: { "@id": personId },
    },
  ],
};
