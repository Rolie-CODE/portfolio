import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SITE_URL = "https://roland-portfolio.onrender.com";
export const SITE_NAME = "Roland Yeboah Tenkorang";

type PageMeta = {
  /** Page-specific title; the site name is appended. Omit on the home page. */
  title?: string;
  description: string;
  /** Keep the page out of search results (used by the 404 page). */
  noindex?: boolean;
};

function setMeta(attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/** Gives each route its own title, description and canonical URL. */
export function usePageMeta({ title, description, noindex = false }: PageMeta) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} - Backend Developer & Data Analyst`;
    const url = SITE_URL + pathname;

    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    if (!noindex) return;
    setMeta("name", "robots", "noindex");
    return () => document.head.querySelector('meta[name="robots"]')?.remove();
  }, [title, description, noindex, pathname]);
}
