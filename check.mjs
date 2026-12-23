import { preview } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const server = await preview({
  base: "/vanity/",
  preview: { host: "127.0.0.1", port: 4178, strictPort: true },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  p.on("console", (msg) => {
    if (msg.type() === "error") errors.push([msg.text(), msg.location()]);
  });
  p.on("pageerror", (err) => errors.push(err.message));
  const url = process.env.URL || "http://127.0.0.1:4178/vanity/";
  await p.goto(url);
  await p.waitForSelector(".portrait img");
  await p.evaluate(() => document.fonts.ready);
  for (const width of [1440, 390, 768, 320]) {
    await p.setViewportSize({ width, height: 900 });
    await p.goto(url + "#home");
    await p.waitForSelector(".headline");
    await p.screenshot({ path: "/private/tmp/ayanty" + width + ".jpg" });
    await p.locator(".headline a").click();
    for (const [index, v] of ["2000", "2", "30"].entries())
      await p.locator("select").nth(index).selectOption(v);
    await p.locator("form button").click();
    await p.waitForSelector("[role=alert]:not(:empty)");
    await p.locator("select").last().selectOption("29");
    await p.locator("form button").click();
    await p.waitForSelector(".reading");
    await p.locator(".links a").first().click();
    await p.waitForSelector(".tip");
    await p.locator(".links a").last().click();
    await p.waitForURL("**/#monthly/*");
    for (const path of [
      "collection",
      "mandala",
      "about",
      ...Array.from({ length: 6 }, (_, i) => "object/" + i),
    ]) {
      await p.goto(url + "#" + path);
      await p.waitForTimeout(80);
      if (
        await p.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        errors.push([width, path]);
      if (
        width === 1440 &&
        ["object/2", "mandala", "collection"].includes(path)
      )
        await p.screenshot({
          path: "/private/tmp/ayanty" + path.replace("/", "") + ".jpg",
        });
    }
  }
  await p.reload();
  await p.waitForSelector(".cross");
  await p.locator(".menu").focus();
  await p.keyboard.press("Enter");
  await p.keyboard.press("Tab");
  await p.keyboard.press("Enter");
  await p.waitForSelector(".headline");
  assert.deepEqual(errors, []);
  console.log("OK");
} finally {
  await browser.close();
  server.httpServer.close();
}
