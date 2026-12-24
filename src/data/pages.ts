// Titles and descriptions for every page. The site reads them at runtime
// (usePageMeta), and scripts/prerender-meta.mjs writes them into each page's
// HTML after the build so link previews work without JavaScript.

export const SITE_URL = "https://roland-portfolio.onrender.com";
export const SITE_NAME = "Roland Yeboah Tenkorang";
export const DEFAULT_SHARE_IMAGE = "/og-image.jpg";

export type PageInfo = {
  /** Page-specific title; the site name is appended. Omit on the home page. */
  title?: string;
  description: string;
  /** Keep the page out of search results. */
  noindex?: boolean;
};

export const pages = {
  home: {
    description:
      "Roland Yeboah Tenkorang is a computer science student in Accra, Ghana, building backend APIs, machine learning models and data-driven tools with Python, FastAPI and SQL.",
  },
  projects: {
    title: "Projects",
    description:
      "Projects by Roland Yeboah Tenkorang: Pass the Aux, Transfer Window Prediction and ConVex, built with Python, FastAPI, Node.js and React.",
  },
  resume: {
    title: "Resume",
    description:
      "Experience, skills and education of Roland Yeboah Tenkorang: backend developer intern at Nova Create Hub and computer science student at the University of Ghana.",
  },
  notFound: {
    title: "Page not found",
    description: "This page does not exist.",
    noindex: true,
  },
  projectNotFound: {
    title: "Project not found",
    description: "This project does not exist.",
    noindex: true,
  },
} satisfies Record<string, PageInfo>;

export const fullTitle = (title?: string) =>
  title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} - Backend Developer & Data Analyst`;

/** Share image for a project page, in public/og/. */
export const projectShareImage = (id: number | string) => `/og/project-${id}.jpg`;
