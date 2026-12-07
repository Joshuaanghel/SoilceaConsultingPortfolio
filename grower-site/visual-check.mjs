import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/josh/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");

const viewports = [
  { name: "desktop", width: 1440, height: 1100 },
  { name: "tablet", width: 900, height: 1100 },
  { name: "mobile", width: 390, height: 900 }
];

const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = [];

for (const viewport of viewports) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  const runtimeErrors = [];
  const failedRequests = [];

  page.on("pageerror", (error) => runtimeErrors.push(error.message));
  page.on("requestfailed", (request) => {
    failedRequests.push({
      url: request.url(),
      failure: request.failure()?.errorText || "unknown"
    });
  });

  const port = process.env.PORT || "4174";
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(3500);

  const metrics = await page.evaluate(() => {
    const hero = document.querySelector(".hero-slice .slice-art");
    const slices = Array.from(document.querySelectorAll(".slice-art"));
    const calculator = document.querySelector(".calc-live");
    const packetForm = document.querySelector(".packet-form");
    const body = document.body;
    const html = document.documentElement;
    const elements = Array.from(document.querySelectorAll("body *"));
    const overflow = elements
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName.toLowerCase(),
          className: element.className || "",
          text: element.textContent?.trim().slice(0, 80) || "",
          left: rect.left,
          right: rect.right,
          width: rect.width
        };
      })
      .filter((item) => item.width > 1 && (item.left < -1 || item.right > window.innerWidth + 1))
      .slice(0, 12);

    return {
      title: document.title,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      scrollWidth: Math.max(body.scrollWidth, html.scrollWidth),
      clientWidth: html.clientWidth,
      sliceCount: slices.length,
      hasHero: Boolean(hero),
      heroRendered: hero
        ? `${Math.round(hero.getBoundingClientRect().width)}x${Math.round(hero.getBoundingClientRect().height)}`
        : null,
      hasCalculator: Boolean(calculator),
      inputCount: document.querySelectorAll("input, select, textarea").length,
      hasPacketForm: Boolean(packetForm),
      overflow
    };
  });

  await page.screenshot({ path: `screenshots/${viewport.name}.png`, fullPage: true });
  await page.close();
  results.push({
    name: viewport.name,
    metrics,
    runtimeErrors,
    failedRequests: failedRequests.slice(0, 12)
  });
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
