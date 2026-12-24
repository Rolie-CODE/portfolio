// Makes public/og/project-<id>.jpg (1200x630 link preview) for every project
// in src/data/projects.ts. Run it locally after adding a project:
//   1. start Chrome with --remote-debugging-port=9222 (headless is fine)
//   2. node scripts/make-share-images.mjs
// CHROME_DEBUG_URL overrides http://127.0.0.1:9222.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const chrome = process.env.CHROME_DEBUG_URL || "http://127.0.0.1:9222";

const vite = await createServer({ root, mode: "production", logLevel: "error", server: { middlewareMode: true, hmr: false }, appType: "custom" });
let projects;
try {
  ({ projects } = await vite.ssrLoadModule("/src/data/projects.ts"));
} finally {
  await vite.close();
}

const dataUrl = (file) => {
  const type = file.endsWith(".svg") ? "image/svg+xml" : file.endsWith(".webp") ? "image/webp" : file.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
};
const escape = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const logo = dataUrl(path.join(root, "src/assets/logo.svg"));

const page = (project) => `<!doctype html><html><head><style>
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;overflow:hidden;background:hsl(0 0% 4%);color:hsl(0 0% 95%);
    font-family:"Trebuchet MS",system-ui,sans-serif;position:relative}
  .glow{position:absolute;inset:0;background:radial-gradient(900px 500px at 100% 100%,hsl(45 70% 52%/.22),transparent 60%)}
  .text{position:absolute;left:64px;top:64px;bottom:64px;width:430px;display:flex;flex-direction:column}
  .brand{display:flex;align-items:center;gap:14px;font-size:22px;font-weight:700}
  .brand img{width:34px;height:44px;border-radius:5px}
  .eyebrow{margin-top:auto;color:hsl(45 70% 52%);font:600 15px ui-monospace,Consolas,monospace;letter-spacing:.14em;text-transform:uppercase}
  h1{margin-top:16px;font-size:58px;line-height:1.04;letter-spacing:-.01em}
  .tech{margin-top:22px;color:hsl(0 0% 65%);font-size:20px;line-height:1.4}
  .shot{position:absolute;left:540px;top:70px;width:760px;height:490px;border-radius:14px;overflow:hidden;
    border:1px solid hsl(0 0% 100%/.12);box-shadow:0 30px 80px hsl(0 0% 0%/.55);background:hsl(0 0% 9%)}
  .bar{height:34px;display:flex;align-items:center;gap:8px;padding:0 16px;background:hsl(0 0% 12%)}
  .bar i{width:11px;height:11px;border-radius:50%;background:hsl(0 0% 30%)}
  .shot img{display:block;width:100%;height:calc(100% - 34px);object-fit:cover;object-position:left top}
</style></head><body><div class="glow"></div>
  <div class="text">
    <div class="brand"><img src="${logo}" alt="">Roland Yeboah Tenkorang</div>
    <p class="eyebrow">${escape(project.category)}</p>
    <h1>${escape(project.name)}</h1>
    <p class="tech">${escape(project.keyTechnologies.join(" · "))}</p>
  </div>
  <div class="shot"><div class="bar"><i></i><i></i><i></i></div><img src="${dataUrl(path.join(root, project.images[0]))}" alt=""></div>
</body></html>`;

const list = await (await fetch(`${chrome}/json/list`)).json();
const tab = list.find((t) => t.type === "page") || (await (await fetch(`${chrome}/json/new?about:blank`, { method: "PUT" })).json());
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

await cdp("Page.enable");
await cdp("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
fs.mkdirSync(path.join(root, "public/og"), { recursive: true });
for (const project of projects) {
  const { result } = await cdp("Page.getFrameTree");
  await cdp("Page.setDocumentContent", { frameId: result.frameTree.frame.id, html: page(project) });
  await cdp("Runtime.evaluate", { expression: "Promise.all([...document.images].map(i => i.decode()))", awaitPromise: true });
  const shot = await cdp("Page.captureScreenshot", { format: "jpeg", quality: 86, clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
  const out = path.join(root, `public/og/project-${project.id}.jpg`);
  fs.writeFileSync(out, Buffer.from(shot.result.data, "base64"));
  console.log("wrote", path.relative(root, out));
}
ws.close();
