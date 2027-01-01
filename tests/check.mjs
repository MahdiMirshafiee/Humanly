import { references } from "../content/references.ts";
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
  const ids = new Set(lessons.map((l) => l.id));
  for (const r of references) {
    assert.equal(new URL(r.url).protocol, "https:");
    for (const id of r.skills) assert.ok(ids.has(id), id);
  }
  for (const id of ids)
    assert.ok(
      references.some((r) => r.skills.includes(id)),
      id,
    );
  for (const id of [
    "problem-solving",
    "responsibility",
    "communication",
    "ownership",
    "judgment",
    "decision-making",
    "validation",
    "humility",
    "proactivity",
    "critical-thinking",
    "adaptability",
    "collaboration",
    "teamwork",
    "learning-agility",
    "prioritization",
    "feedback",
    "coachability",
    "emotional-validation",
  ])
    assert.ok(ids.has(id), id);
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  const p = await context.newPage();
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
  for (const [term, id] of [
    ["coachability", "coachability"],
    ["بازخوردپذیری", "coachability"],
    ["Learning Agility", "learning-agility"],
    ["فیدبک", "feedback"],
    ["تفکر انتقادی", "critical-thinking"],
  ]) {
    await p.locator("input").fill(term);
    await p.locator('.row[href="/fa/' + id + '"]').waitFor();
  }
  await p.locator("input").clear();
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

  const other = await p.context().newPage();
  watch(other);
  await other.goto(host + "/en");
  await other.evaluate(() => localStorage.setItem("humanly.1", "bad-json"));
  await p.reload();
  await p.locator(".filters button").last().click();
  assert.equal(
    await p.locator(".row").count(),
    lessons.filter((l) => l.group === 2).length,
  );
  await p.locator(".filters button").nth(2).click();
  assert.equal(
    await p.locator(".row").count(),
    lessons.filter((l) => l.group === 1).length,
  );
  await p.locator("input").fill("never matches");
  await p.locator(".empty button").click();
  assert.equal(await p.locator(".row").count(), lessons.length);
  await p.locator("nav a").last().click();
  await p.locator(".sources").waitFor();
  assert.equal(
    await p.locator('.sources a[href^="https"]').count(),
    references.length,
  );
  await p.locator(".lang").click();
  await p.locator(".sources").waitFor();
  assert.equal(new URL(p.url()).pathname, "/fa/sources");
  await p.locator(".sources a").last().click();
  await p.locator(".row").first().click();
  await p.locator(".option").first().click();
  await other.locator(".reset").waitFor();
  await p.locator("main > div:first-child button").click();
  await p.locator(".option").first().waitFor();
  assert.equal(await p.locator("progress").getAttribute("value"), "1");
  await p.locator(".option").first().click();
  await p.keyboard.press("ArrowLeft");
  await p.locator(".option").first().click();
  await p.locator(".footstep .action").click();
  await p.locator('.panel a[href*="sources#"]').first().click();
  await p.locator(".sources article:target").waitFor();
  await p.goBack();
  await p.locator(".footstep a").click();
  await p.locator(".option").first().waitFor();
  assert.equal(new URL(p.url()).pathname, "/fa/" + lessons[1].id);
  await other.evaluate(
    (ids) =>
      localStorage.setItem(
        "humanly.1",
        JSON.stringify(
          Object.fromEntries(
            ids.map((id) => [id, { step: 4, a: 0, b: 1, done: true }]),
          ),
        ),
      ),
    lessons.map((l) => l.id),
  );
  await p.goto(host + "/en");
  await p.locator('.actions a[href="#map"]').waitFor();
  await p.locator(".actions a").click();
  assert.equal(new URL(p.url()).hash, "#map");
  await other.locator(".tools button").click();
  await p.locator('html[data-theme="light"]').waitFor();
  await other.close();
  await p.evaluate(() => (localStorage.theme = "dark"));
  for (const locale of locales) {
    assert.equal(
      (await p.goto(host + "/" + locale + "/bad-page")).status(),
      404,
    );
    assert.equal(await p.locator("html").getAttribute("lang"), locale);
    assert.equal(await p.locator("html").getAttribute("data-theme"), "dark");
    await p.locator(".missing a:visible").click();
    await p.locator(".row").first().waitFor();
    assert.equal(new URL(p.url()).pathname, "/" + locale);
  }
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
