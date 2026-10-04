import type { Metadata } from "next";
import { SITE } from "@/constants/site";
import { profile } from "@/content";
import { experience } from "@/content";

/**
 * SEO helpers: typed Metadata for the layout and JSON-LD Person
 * injected into the page for rich results.
 */

export function buildMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: SITE.title,
      template: "%s | Rishu Bhardwaj",
    },
    description: profile.headline + " " + profile.bio,
    keywords: [...SITE.keywords],
    authors: [{ name: SITE.author }],
    creator: SITE.author,
    icons: {
      icon: "/favicon.svg",
    },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      url: SITE.url,
      siteName: SITE.title,
      title: SITE.title,
      description: profile.headline,
      // Open Graph image comes from the file convention in
      // src/app/opengraph-image.tsx (same file serves twitter:image).
    },
    twitter: {
      card: "summary_large_image",
      title: SITE.title,
      description: profile.headline,
      creator: SITE.twitterHandle,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

/** JSON-LD Person schema for search engines. */
export function personJsonLd() {
  const sameAs = profile.socials.map((s) => s.href);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE.url,
    email: `mailto:${profile.email}`,
    jobTitle: profile.title,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
    },
    sameAs,
    knowsAbout: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Oracle SQL",
      "REST APIs",
      "JavaScript",
    ],
    worksFor: {
      "@type": "Organization",
      name: experience[0]?.company ?? "GoTrust",
    },
  };
}
