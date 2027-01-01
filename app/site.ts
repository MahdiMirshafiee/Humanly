import { lessons, locales, type Locale } from "../content/stories";
export const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000");
export const labels = (fa: boolean) =>
  fa
    ? {
        name: "آدمیزاد",
        map: "نقشهٔ مهارت‌ها",
        sources: "منابع",
        groups: ["تفکر", "کار با آدم‌ها", "مالکیت و رشد"],
        levels: ["مقدماتی", "متوسط", "پیشرفته"],
        desc: "مهارت‌های نرم را با تصمیم‌گیری در موقعیت‌های واقعی کار تیمی تمرین کن. هر انتخاب، داستان را عوض می‌کند.",
      }
    : {
        name: "Humanly",
        map: "Skill map",
        sources: "Sources",
        groups: ["Thinking", "People", "Ownership & growth"],
        levels: ["Beginner", "Intermediate", "Advanced"],
        desc: "Practice soft skills in real workplace scenarios. Make a choice, see what happens and replay the moment.",
      };
export function meta(locale: Locale, slug = "") {
  const t = labels(locale === "fa"),
    lesson = lessons.find((x) => x.id === slug)?.[locale];
  const title =
    (lesson?.title ||
      (slug === "sources"
        ? t.sources
        : locale === "fa"
          ? "تمرین مهارت‌های نرم"
          : "Soft skills in practice")) +
    " | " +
    t.name;
  const description =
    lesson?.hook ||
    (slug === "sources"
      ? locale === "fa"
        ? "پژوهش‌های مبنای انتخاب مهارت‌های دورهٔ آدمیزاد"
        : "The research behind the Humanly skill map."
      : t.desc);
  const path = (l: string) => origin + "/" + l + (slug ? "/" + slug : "");
  const images = [origin + "/share-" + locale + ".png"];
  return {
    title,
    description,
    alternates: {
      canonical: path(locale),
      languages: Object.fromEntries(locales.map((l) => [l, path(l)])),
    },
    openGraph: {
      title,
      description,
      url: path(locale),
      locale: locale === "fa" ? "fa_IR" : "en_US",
      images,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images,
    },
    icons: { icon: "/mark.svg", apple: "/icon-192.png" },
    manifest: "/manifest.webmanifest",
  };
}
