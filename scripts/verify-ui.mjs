// Run against a local Vite server and Chrome started with --remote-debugging-port=9222.
// Requires Node 22+. Only reads pages and exercises local UI; never posts guestbook data.
import fs from "node:fs/promises";
const base = process.env.PORTFOLIO_URL || "http://localhost:8081";
const debug = process.env.CHROME_DEBUG_URL || "http://127.0.0.1:9222";
const tabs = await (await fetch(`${debug}/json/list`)).json();
const tab = tabs.find((tab) => tab.type === "page");
if (!tab) throw new Error("No Chrome page available");
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = reject;
});
let seq = 0;
const pending = new Map();
const runtimeErrors = [];
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.method === "Runtime.exceptionThrown")
    runtimeErrors.push(message.params.exceptionDetails.text);
  if (message.id) {
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  }
};
const cdp = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    const timeout = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`${method} timed out`));
    }, 12000);
    pending.set(id, (message) => {
      clearTimeout(timeout);
      message.error
        ? reject(new Error(JSON.stringify(message.error)))
        : resolve(message.result);
    });
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) => {
  const result = await cdp("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
};
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const assert = (condition, description) => {
  if (!condition) throw new Error(description);
  console.log(`PASS ${description}`);
};
const navigate = async (path) => {
  await cdp("Page.navigate", { url: `${base}${path}` });
  await pause(850);
};
const screenshot = async (name) => {
  const shot = await cdp("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
  });
  await fs.writeFile(
    `/tmp/portfolio-${name}.png`,
    Buffer.from(shot.data, "base64"),
  );
};
try {
  await cdp("Page.enable");
  await cdp("Runtime.enable");
  await cdp("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  for (const width of [1440, 390, 320]) {
    await cdp("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 700,
    });
    for (const route of [
      "/",
      "/projects",
      "/projects/1",
      "/projects/2",
      "/projects/3",
      "/projects/4",
      "/resume",
      "/wall",
      "/missing",
    ]) {
      await navigate(route);
      assert(
        await evaluate("document.documentElement.scrollWidth <= innerWidth"),
        `${width}px ${route}: no horizontal overflow`,
      );
      assert(
        await evaluate('!!document.querySelector("h1")'),
        `${width}px ${route}: heading visible`,
      );
      assert(
        await evaluate(
          '[...document.querySelectorAll(".site-nav a")].every(a => a.getBoundingClientRect().width > 0)',
        ),
        `${width}px ${route}: navigation available`,
      );
      if (width !== 320 && ["/", "/projects"].includes(route))
        await screenshot(`${width}-${route.slice(1) || "home"}`);
    }
  }
  await navigate("/projects?q=zznonexistent");
  assert(
    await evaluate('document.body.innerText.includes("No projects found")'),
    "Project search empty state",
  );
  await evaluate(
    `document.querySelector('[aria-label="Clear project search"]').click()`,
  );
  await pause(150);
  assert(
    await evaluate(
      'document.querySelectorAll(".collection-card").length === 4 && !location.search',
    ),
    "Clear search restores projects and URL",
  );
  await navigate("/projects?q=swift");
  assert(
    await evaluate(
      'document.querySelectorAll(".collection-card").length === 1',
    ),
    "Technology search filters correctly",
  );
  await evaluate('document.querySelector(".collection-title a").click()');
  await pause(350);
  assert(
    await evaluate('location.pathname === "/projects/1"'),
    "Project card opens its detail route",
  );
  await navigate("/");
  const isDark = 'document.documentElement.classList.contains("dark")';
  const startedDark = await evaluate(isDark);
  await evaluate('document.querySelector(".theme-toggle").click()');
  await pause(150);
  assert(
    (await evaluate(isDark)) !== startedDark,
    "Theme toggle switches between light and dark",
  );
  await navigate("/projects");
  assert(
    (await evaluate(isDark)) !== startedDark,
    "Theme choice persists after reload",
  );
  await evaluate('document.querySelector(".theme-toggle").click()');
  await navigate("/");
  await evaluate(
    'document.querySelector(".portrait-button").focus(); document.querySelector(".portrait-button").click()',
  );
  await pause(300);
  assert(
    await evaluate('!!document.querySelector("[role=dialog]")'),
    "Gallery opens a semantic dialog",
  );
  await evaluate(`document.querySelector('[aria-label="Next media"]').click()`);
  await pause(100);
  assert(
    await evaluate(
      'document.querySelector(".gallery-controls").textContent.includes("2 / 8")',
    ),
    "Gallery advances media",
  );
  for (let i = 0; i < 16; i++)
    await cdp("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: "Tab",
      code: "Tab",
      windowsVirtualKeyCode: 9,
    });
  assert(
    await evaluate('!!document.activeElement.closest("[role=dialog]")'),
    "Gallery traps keyboard focus",
  );
  await cdp("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Escape",
    code: "Escape",
    windowsVirtualKeyCode: 27,
  });
  await pause(300);
  assert(
    await evaluate(
      '!document.querySelector("[role=dialog]") && document.activeElement.classList.contains("portrait-button")',
    ),
    "Escape closes gallery and restores focus",
  );
  await navigate("/projects/1");
  await evaluate(
    `document.querySelector('[aria-label="Enlarge OsXLand screenshot"]').click()`,
  );
  await pause(200);
  assert(
    await evaluate('!!document.querySelector("[role=dialog]")'),
    "Project screenshots open accessibly",
  );
  await cdp("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Escape",
    code: "Escape",
    windowsVirtualKeyCode: 27,
  });
  await pause(250);
  assert(
    await evaluate(
      'document.activeElement.getAttribute("aria-label") === "Enlarge OsXLand screenshot"',
    ),
    "Project gallery restores focus",
  );
  await navigate("/wall");
  await pause(1200);
  console.log(
    "Guestbook state:",
    await evaluate(
      'document.querySelector("[role=alert]")?.innerText || "Messages loaded or loading"',
    ),
  );
  await navigate("/resume");
  // Dev servers answer missing files with index.html, so check the type too.
  const cv = await fetch(
    await evaluate('document.querySelector("a[download]").href'),
  );
  assert(
    cv.ok && cv.headers.get("content-type")?.includes("application/pdf"),
    "Resume PDF is available",
  );
  await cdp("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "no-preference" }],
  });
  await cdp("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await navigate("/");
  // Lazy images below the fold only load once they are scrolled near.
  await evaluate(`(async () => {
    for (const image of document.images) {
      image.scrollIntoView({ behavior: "instant" });
      await Promise.race([
        image.decode().catch(() => {}),
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ]);
    }
    scrollTo({ top: 0, behavior: "instant" });
  })()`);
  assert(
    await evaluate(
      "[...document.images].every(image => image.complete && image.naturalWidth > 0)",
    ),
    "Homepage imagery loads with normal motion",
  );
  await screenshot("final-desktop");
  assert(
    runtimeErrors.length === 0,
    `No uncaught browser exceptions (${runtimeErrors.length})`,
  );
  console.log(
    "All portfolio browser checks passed. Screenshots: /tmp/portfolio-*.png",
  );
} finally {
  ws.close();
}
