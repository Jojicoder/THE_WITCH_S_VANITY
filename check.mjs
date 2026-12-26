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
    const mine = await p.locator(".charm-link").getAttribute("href");
    assert.match(mine, /^#result\/\d\d$/);
    assert.equal(await p.locator("header nav a").count(), 4);
    await p.getByText("結果の理由").waitFor();
    await p.getByText("今月の運勢", { exact: true }).click();
    await p.waitForURL("**/" + mine + "/monthly");
    await p.getByText("今日の装い", { exact: true }).click();
    await p.waitForSelector(".swatches");
    await p.goto(url + "#object/10/daily");
    await p.locator(".when input").fill("2027-07-05");
    await p.getByText("信頼する一人に送って", { exact: false }).waitFor();
    await p.reload();
    await p.getByText("MY CHARM", { exact: false }).first().click();
    await p.waitForURL("**/" + mine);
    await p
      .locator(".charm-tabs [aria-current]", { hasText: "私の魔女" })
      .waitFor();
    for (const path of [
      "collection",
      "mandala",
      "about",
      ...["01", "10", "27"].flatMap((no) =>
        ["", "/daily", "/monthly", "/outfit"].map((t) => "object/" + no + t),
      ),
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
        ["object/10/daily", "mandala", "collection"].includes(path)
      )
        await p.screenshot({
          path: "/private/tmp/ayanty" + path.replaceAll("/", "") + ".jpg",
        });
    }
  }
  await p.reload();
  await p.waitForSelector(".reading");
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
