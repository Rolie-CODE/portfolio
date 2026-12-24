import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_SHARE_IMAGE, SITE_URL, fullTitle, type PageInfo } from "@/data/pages";

type PageMeta = PageInfo & {
  /** Site-relative share image; defaults to the home page image. */
  image?: string;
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

/**
 * Gives each route its own title, description, share image and canonical URL.
 * The same values are written into each page's HTML at build time by
 * scripts/prerender-meta.mjs, so keep the text in src/data/pages.ts.
 */
export function usePageMeta({ title, description, noindex = false, image = DEFAULT_SHARE_IMAGE }: PageMeta) {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const url = SITE_URL + path;
    const pageTitle = fullTitle(title);

    document.title = pageTitle;
    setMeta("name", "description", description);
    setMeta("property", "og:title", pageTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", SITE_URL + image);
    setMeta("name", "twitter:title", pageTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", SITE_URL + image);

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
  }, [title, description, noindex, image, pathname]);
}
