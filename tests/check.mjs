import assert from "node:assert/strict";
import { chromium } from "playwright";
import { lessons, locales } from "../content/stories.ts";
const host = process.env.TEST_URL || "http://localhost:3000";
const browser = await chromium.launch({
  channel: process.env.CHROME || undefined,
});
const errors = [];
function watch(p) {
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(15000);
}
try {
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length);
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  watch(p);
  assert.equal((await p.goto(host + "/fa/bad-page")).status(), 404);
  for (const locale of ["en", "fa"]) {
    await p.goto(host + "/" + locale);
    for (const section of ["header", "footer"]) {
      assert.equal(
        await p
          .locator(section + ' a[aria-label="GitHub"]')
          .getAttribute("href"),
        "https://github.com/MahdiMirshafiee/Humanly",
      );
    }
    assert.doesNotMatch(
      await p.locator("footer").textContent(),
      /Mahdi Mirshafiee|مهدی میرشفیعی/i,
    );
  }
  await p.locator(".filters button").nth(1).click();
  await p.locator("input").fill("zzz");
  await p.locator(".empty").waitFor();
  await p.locator("input").fill("نقادانه");
  assert.equal(await p.locator(".row").count(), 1);
  await p.locator(".row").click();
  await p.locator(".option").first().click();
  await p.locator(".tools button").click();
  await p.locator(".lang").click();
  await p.locator(".outcome").waitFor();
  assert.equal(await p.locator("html").getAttribute("dir"), "ltr");
  assert.equal(await p.locator("html").getAttribute("data-theme"), "dark");
  await p.keyboard.press("ArrowRight");
  await p.locator(".option").last().click();
  await p.keyboard.press("Space");
  await p.locator(".footstep a").waitFor();
  await p.reload();
  await p.locator(".footstep a").waitFor();
  await p.locator(".footstep button").last().click();
  await p.locator(".option").last().click();
  await p.locator(".stage").dispatchEvent("touchstart", {
    touches: [{ clientX: 310, clientY: 200, identifier: 1 }],
  });
  await p.locator(".stage").dispatchEvent("touchend", {
    changedTouches: [{ clientX: 80, clientY: 204, identifier: 1 }],
  });
  await p.locator(".option").first().waitFor();
  await p.goto(host + "/");
  await p.locator(".reset").waitFor();
  assert.equal(new URL(p.url()).pathname, "/en");
  assert.match(await p.locator(".progress strong").innerText(), /1 of/);
  await p.locator(".actions a").click();
  await p.locator(".option").first().waitFor();
  assert.equal(await p.locator("progress").getAttribute("value"), "3");
  await p.goto(host + "/en");
  p.on("dialog", (d) => d.accept());
  await p.locator(".reset").click();
  await p.locator(".reset").waitFor({ state: "detached" });
  await p.close();
  console.log(
    "Search, filter, resume, replay, theme, locale, keyboard, swipe and reset passed",
  );
  await Promise.all(
    locales.flatMap((locale) =>
      [0, 1].map(async (a) => {
        const page = await browser.newPage({
          reducedMotion: "reduce",
          viewport: { width: a ? 360 : 1280, height: 850 },
        });
        watch(page);
        await page.addInitScript((dark) => {
          localStorage.theme = dark ? "dark" : "light";
        }, a);
        for (const [idx, lesson] of lessons.entries()) {
          const story = lesson[locale];
          await page.goto(host + "/" + locale + "/" + lesson.id);
          const click = async (label) =>
            page
              .getByRole("button", { name: label, exact: false })
              .first()
              .evaluate((b) => b.click());
          const check = async (text) => {
            await page
              .locator(".scene")
              .getByText(text, { exact: true })
              .waitFor();
          };
          const branch = story.branches[a];
          await check(story.hook);
          await click(branch.move);
          await check(branch.result);
          await page.locator(".footstep .action").evaluate((b) => b.click());
          for (const b of [0, 1]) {
            const [act, result] = branch.choices[b];
            await click(act);
            await check(result);
            assert.ok(
              await page.evaluate(
                () => document.documentElement.scrollWidth <= innerWidth,
              ),
              lesson.id,
            );

            await page
              .locator(".footstep .action")
              .evaluate((el) => el.click());
            await check(story.idea);
            const recap = await page.locator(".panel").textContent();
            assert.ok(
              recap.includes(story.task) &&
                recap.includes(result) &&
                recap.includes(branch.choices[1 - b][1]),
              idx,
            );
            if (!b) {
              for (let j = 0; j < 2; j++)
                await page
                  .locator(".footstep button")
                  .first()
                  .evaluate((el) => el.click());
            }
          }
        }
        await page.close();
      }),
    ),
  );
  assert.deepEqual(errors, []);
  console.log(lessons.length * 8 + " localized paths passed");
} finally {
  await browser.close();
}
