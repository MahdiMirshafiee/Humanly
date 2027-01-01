import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const host = process.env.TEST_URL || "http://localhost:3000";
const browser = await chromium.launch({
  channel: process.env.CHROME || undefined,
});
const p = await browser.newPage({ reducedMotion: "reduce" });
await mkdir("docs", { recursive: true });
for (const locale of ["fa", "en"]) {
  await p.setViewportSize({ width: 1440, height: 980 });
  await p.goto(host + "/" + locale);
  await p.evaluate(() => document.fonts.ready);
  await p.locator(".art").waitFor();
  await p.screenshot({ path: "docs/" + locale + ".png" });
  await p.setViewportSize({ width: 1200, height: 630 });
  await p.addStyleTag({
    content:
      "nav,.tools,.actions,#map,footer{display:none!important}header{border:none}.bar{padding-top:50px}.hero{padding-top:30px}.hero h1{font-size:70px}.hero p{font-size:22px}.logo{font-size:40px}",
  });
  await p.screenshot({ path: "public/share-" + locale + ".png" });
}
for (const size of [192, 512]) {
  await p.setViewportSize({ width: size, height: size });
  await p.goto(host + "/mark.svg");
  await p.screenshot({
    path: "public/icon-" + size + ".png",
    omitBackground: true,
  });
}
await browser.close();
