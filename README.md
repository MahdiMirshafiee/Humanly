<img src="./public/mark.svg" width="72" alt="Humanly">

# Humanly · آدمیزاد

Practice soft skills inside a software team. What happens if you promise a fix before an engineer has reproduced the bug? Take a path, see how the team reacts, then replay it. Each of the 36 original stories has five steps, two decisions, four endings, a comparison of alternatives and a task to try at work. Durations are estimates including time to reflect. The people and incidents are fictional. See the localized sources page for the research behind the curriculum.

<div dir="rtl" lang="fa">

## دربارهٔ آدمیزاد

آدمیزاد یک دورهٔ تعاملی برای تمرین مهارت‌های نرم در تیم‌های فنی است. هر درس از یک موقعیت کاری شروع می‌شود. دو بار تصمیم می‌گیری، پیامد هر تصمیم را می‌بینی و در پایان می‌توانی مسیر دیگری را امتحان کنی. پیشرفت روی همین مرورگر می‌ماند و با تغییر زبان حفظ می‌شود. برای اجرای محلی با Node.js نسخهٔ ۲۲٫۱۸ یا بالاتر، ابتدا <code>npm ci</code> و بعد <code>npm run dev</code> را اجرا کن. صفحهٔ فارسی در <code>/fa</code> و انگلیسی در <code>/en</code> است. برای انتشار کافی است مخزن را در Vercel وارد کنی.

</div>

![Persian skill map](docs/fa.png)
![English skill map](docs/en.png)

## Run locally

Use Node.js 22.18+ and npm. No accounts, database or environment variables are required.

```sh
npm ci
npm run dev
```

Open [the Persian course](http://localhost:3000/fa) or [the English course](http://localhost:3000/en). The root redirects to Persian on first visit. A language cookie remembers the last locale. Lesson choices, completion, language and theme stay in browser storage. Reset clears lesson history only. Shared devices share progress within a browser profile.

Use Tab to focus controls and Space or Enter to activate them. The forward arrow follows reading direction and cycles choices on decision screens. The reverse arrow goes back. Swipe left to advance in English or right in Persian. Deliberately select an option before proceeding.

## Project layout

Next.js App Router statically generates the localized pages. React, TypeScript, Tailwind, Motion and Lucide drive the interface. Manrope and Vazirmatn ship locally. The terminal prompt in a smiling speech balloon is drawn in [mark.svg](public/mark.svg). [Logo](app/logo.tsx) pairs it with either wordmark. The [illustration](public/friends.svg) adapts to the theme.

- [Stories](content/stories.ts) contains the full bilingual curriculum.
- [Course](app/course.tsx) handles the map, search, settings and browser persistence.
- [Player](app/player.tsx) presents decisions, the animated path, ending and recap.
- [Sources](app/sources.tsx) lists primary research and localized takeaways.
- [Metadata](app/site.ts) generates canonical URLs, localized social tags and alternate links.

Listen for browser events `lesson:start` on the first choice and `lesson:complete` on reaching the recap. Both carry `detail.id` and `detail.locale`. Completion also includes zero-based branch and follow-up indices `a` and `b`. No tracker is installed.

## Add a lesson

1. Append a copy of an object in `content/stories.ts`. Assign a stable unique lowercase URL slug. Keep existing IDs stable for saved progress. Reserve `sources`.
2. Choose group 0 for thinking, 1 for people or 2 for ownership and growth. Levels 1–3 correspond to beginner, intermediate and advanced.
3. Write both languages with matching branch order. Give a named colleague a concrete problem. Each opening move gets a reaction and two follow-ups, each with its own ending. Put the more constructive follow-up first. The player varies display order. End with one principle and one small practice task.
4. Link the lesson ID to relevant evidence in `content/references.ts`. Check the original source, distinguish study findings from practice guidance and write a short summary in both languages. Add optional search aliases for common spellings. Append a Lucide icon to `symbols` in the course component if desired. Routes and sitemap derive from the lesson list.
5. Run the checks below. For contributions, send a focused pull request with a description of the behavior, test results, and desktop and mobile screenshots for visual changes. Review both languages and credit new research on the sources page.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

In a second terminal, run the browser checks against the production server.

```sh
npx playwright install chromium
npm test
```

With Google Chrome installed, use `CHROME=chrome npm test` instead. The test covers every branch in both languages, two viewport sizes, light and dark appearance, persistence, language switching, keyboard and touch controls. To refresh screenshots, app icons and share images, run `node tests/shots.mjs` with the server at port 3000. Rebuild after regenerating assets.

## Deploy on Vercel

Import the repository, keep the Next.js preset and select Deploy. Alternatively run `npx vercel deploy` for a preview and `npx vercel deploy --prod` to publish. Keep Vercel system environment variables enabled so the canonical URLs use the production domain. For a custom domain set `NEXT_PUBLIC_SITE_URL` to the HTTPS origin without a trailing slash, then rebuild.

The GitHub links in the header and footer point to [Humanly](https://github.com/MahdiMirshafiee/Humanly). See [.env.example](.env.example). After publishing, check both languages, the share images and `/sitemap.xml`.

[MIT License](LICENSE)
