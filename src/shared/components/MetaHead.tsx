import { useEffect } from "react";
import type { PageMeta } from "@/shared/lib/meta-helpers";

export type { PageMeta };

interface MetaHeadProps {
  meta: PageMeta;
}

/**
 * Sets or creates a <meta> element in document.head.
 * Matches by `name` or `property` attribute.
 */
function setMetaTag(attr: "name" | "property", value: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${value}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, value);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Sets or creates the <link rel="canonical"> in document.head.
 */
function setCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * MetaHead — renders metadata into the document head.
 *
 * Includes title, Open Graph, Twitter Card, canonical, and robots meta tags.
 *
 * For prerendered sites, the prerender script injects these as static HTML tags.
 * This component handles client-side navigation by updating the DOM head directly
 * via useEffect, ensuring meta tags stay accurate as users navigate between routes.
 */
export function MetaHead({ meta }: MetaHeadProps) {
  const { title, description, canonicalUrl, ogType, ogImage, ogImageAlt, robots = "index, follow" } = meta;

  useEffect(() => {
    // Update document title
    document.title = title;

    // Standard meta tags
    setMetaTag("name", "description", description);
    setMetaTag("name", "robots", robots);

    // Canonical link
    setCanonical(canonicalUrl);

    // Open Graph tags
    setMetaTag("property", "og:type", ogType);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:image", ogImage);
    setMetaTag("property", "og:image:width", "1200");
    setMetaTag("property", "og:image:height", "630");
    setMetaTag("property", "og:image:alt", ogImageAlt);

    // Twitter Card tags
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", ogImage);
  }, [title, description, canonicalUrl, ogType, ogImage, ogImageAlt, robots]);

  // Return null — all rendering is done via DOM manipulation in useEffect.
  // The prerender script handles static HTML injection separately.
  return null;
}
