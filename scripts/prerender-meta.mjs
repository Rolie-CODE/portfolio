// Runs after `vite build`. Writes a copy of dist/index.html for every route
// with that page's title, description, share image and canonical URL already
// in the HTML, so link previews (WhatsApp, LinkedIn, X), which do not run
// JavaScript, show the right page. Also writes dist/sitemap.xml from the same
// list. Page text lives in src/data/pages.ts and src/data/projects.ts.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

// Let Vite load the TypeScript data files (and their image imports).
const vite = await createServer({
  root,
  mode: "production",
  logLevel: "error",
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
let site, projects;
try {
  site = await vite.ssrLoadModule("/src/data/pages.ts");
  ({ projects } = await vite.ssrLoadModule("/src/data/projects.ts"));
} finally {
  await vite.close();
}
const { SITE_URL, DEFAULT_SHARE_IMAGE, pages, fullTitle, projectShareImage } = site;

const routes = [
  { path: "/", ...pages.home },
  { path: "/projects", ...pages.projects },
  ...projects.map((project) => {
    let image = projectShareImage(project.id);
    if (!fs.existsSync(path.join(root, "public", image))) {
      console.warn(`prerender-meta: no public${image}; using the default share image`);
      image = DEFAULT_SHARE_IMAGE;
    }
    return { path: `/projects/${project.id}`, title: project.name, description: project.description, image };
  }),
  { path: "/resume", ...pages.resume },
];

const escape = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

function replaceOnce(html, pattern, replacement, label) {
  const matches = html.match(new RegExp(pattern.source, "g")) || [];
  if (matches.length !== 1) throw new Error(`prerender-meta: expected one ${label} in index.html, found ${matches.length}`);
  return html.replace(pattern, replacement);
}

function render({ path: route, title, description, image = DEFAULT_SHARE_IMAGE, noindex }) {
  const url = SITE_URL + route;
  const t = escape(fullTitle(title));
  const d = escape(description);
  const img = escape(SITE_URL + image);
  const meta = (attr, key) => new RegExp(`<meta ${attr}="${key}" content="[^"]*" \\/>`);
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`, "<title>");
  html = replaceOnce(html, meta("name", "description"), `<meta name="description" content="${d}" />`, "description");
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, "canonical");
  html = replaceOnce(html, meta("property", "og:title"), `<meta property="og:title" content="${t}" />`, "og:title");
  html = replaceOnce(html, meta("property", "og:description"), `<meta property="og:description" content="${d}" />`, "og:description");
  html = replaceOnce(html, meta("property", "og:url"), `<meta property="og:url" content="${url}" />`, "og:url");
  html = replaceOnce(html, meta("property", "og:image"), `<meta property="og:image" content="${img}" />`, "og:image");
  html = replaceOnce(html, meta("name", "twitter:title"), `<meta name="twitter:title" content="${t}" />`, "twitter:title");
  html = replaceOnce(html, meta("name", "twitter:description"), `<meta name="twitter:description" content="${d}" />`, "twitter:description");
  html = replaceOnce(html, meta("name", "twitter:image"), `<meta name="twitter:image" content="${img}" />`, "twitter:image");
  if (noindex) html = html.replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`);
  return html;
}

for (const route of routes) {
  const file = route.path === "/" ? path.join(dist, "index.html") : path.join(dist, route.path, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(route));
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    routes.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
    `\n</urlset>\n`,
);

// Render only serves these files if render.yaml rewrites each path to them.
const renderYaml = fs.readFileSync(path.join(root, "render.yaml"), "utf8");
for (const r of routes) {
  if (r.path !== "/" && !new RegExp(`source: ${r.path}\\r?\\n`).test(renderYaml)) {
    console.warn(`prerender-meta: render.yaml has no rewrite for ${r.path}; its link preview will show the home page`);
  }
}

console.log(`prerender-meta: wrote ${routes.length} pages and sitemap.xml`);
