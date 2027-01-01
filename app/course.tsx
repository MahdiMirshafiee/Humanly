"use client";
import { useEffect, useState } from "react";
import { Player } from "./player";
import { Buddy } from "./buddy";
import Image from "next/image";
import {
  FlaskConical,
  HandHeart,
  HeartPulse,
  ListChecks,
  BrainCircuit,
  MessageSquarePlus,
  Map as MapIcon,
  BookOpen,
  Moon,
  Sun,
  Languages,
  ArrowLeft,
  ArrowRight,
  Search,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Check,
  Clock3,
  Layers,
  ScanEye,
  ChartNoAxesColumn,
  Puzzle,
  Split,
  Scale,
  Lightbulb,
  Telescope,
  SearchCheck,
  MessagesSquare,
  Ear,
  Heart,
  Users,
  Handshake,
  MessageCircleMore,
  GraduationCap,
  Swords,
  Coins,
  Link2,
  Mic,
  Vote,
  Flag,
  ClipboardCheck,
  Zap,
  RefreshCw,
  Shield,
  Shuffle,
  BookOpenCheck,
  Compass,
  Timer,
  HeartHandshake,
  X,
  Route,
} from "lucide-react";
import { MotionConfig } from "motion/react";
import { labels } from "./site";
import { lessons, type Locale } from "../content/stories";
import { Sources } from "./sources";
import { Logo } from "./logo";

import { SkillTitle } from "./skill-title";
const symbols = [
  ScanEye,
  ChartNoAxesColumn,
  Puzzle,
  Split,
  Scale,
  Lightbulb,
  Telescope,
  SearchCheck,
  FlaskConical,
  MessagesSquare,
  Ear,
  Heart,
  Users,
  Handshake,
  MessageCircleMore,
  GraduationCap,
  Swords,
  Coins,
  Link2,
  Mic,
  Vote,
  HandHeart,
  HeartPulse,
  Flag,
  ClipboardCheck,
  Zap,
  RefreshCw,
  Shield,
  Shuffle,
  BookOpenCheck,
  Compass,
  Timer,
  HeartHandshake,
  ListChecks,
  BrainCircuit,
  MessageSquarePlus,
];
const repo = "https://github.com/MahdiMirshafiee/Humanly";
export type Run = { step: number; a: number; b: number; done: boolean };
type Saved = Record<string, Run>;
const start = { step: 0, a: 0, b: 0, done: false };
const key = "humanly.1";
function read() {
  let parsed;
  try {
    parsed = JSON.parse(localStorage.getItem(key) || "{}");
  } catch (error) {
    if (error instanceof SyntaxError) return {};
    throw error;
  }
  const saved: Saved = {};
  for (const id of Object.keys(parsed || {})) {
    if (!lessons.some((l) => l.id === id)) continue;
    const r = parsed[id];
    if (
      r &&
      [0, 1, 2, 3, 4].includes(r.step) &&
      [0, 1].includes(r.a) &&
      [0, 1].includes(r.b) &&
      typeof r.done === "boolean" &&
      (r.step !== 4 || r.done)
    )
      saved[id] = r;
  }
  return saved;
}
function Social() {
  return (
    <div className="social flex items-center gap-4" dir="ltr">
      <a href={repo} aria-label="GitHub">
        <svg viewBox="0 0 24 24" width="22" fill="currentColor">
          <path d="M12 .7a11.6 11.6 0 0 0-3.7 22.6c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.1 0 0 1-.4 3.2 1.2a11 11 0 0 1 5.9 0c2.2-1.6 3.2-1.2 3.2-1.2.7 1.6.3 2.8.2 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.5.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a href="https://x.com/mirpoker" aria-label="X">
        <svg width="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1 1h6.8l5.9 8L21 1h2l-8.4 9.4L23.8 23h-6.7l-6.5-8.8L2.7 23H.4l9.2-10.2Zm3.4 1.7 13.5 18.6h2.5L6.9 2.7Z" />
        </svg>
      </a>
    </div>
  );
}

export function Course({
  locale,
  slug = "",
}: {
  locale: Locale;
  slug?: string;
}) {
  const fa = locale === "fa",
    t = labels(fa),
    home = "/" + locale,
    item = lessons.find((l) => l.id === slug);
  const [saved, setSaved] = useState<Saved>({}),
    [dark, setDark] = useState(false),
    [failed, fail] = useState(false),
    [ready, setReady] = useState(false);
  const [query, search] = useState(""),
    [filter, select] = useState(-1);
  const num = (n: number) => n.toLocaleString(locale);
  useEffect(() => {
    function restore() {
      try {
        const dark = localStorage.theme === "dark";
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        setDark(dark);
        setSaved(read());
        localStorage.language = locale;
        document.cookie =
          "language=" + locale + "; Path=/; Max-Age=31536000; SameSite=Lax";
      } catch {
        fail(true);
      }
      setReady(true);
    }
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) setSaved(read());
      if (event.key === "theme" || event.key === null) {
        const dark = event.newValue === "dark";
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        setDark(dark);
      }
    }
    window.addEventListener("storage", sync);
    const f = requestAnimationFrame(restore);
    window.addEventListener("pageshow", restore);
    return () => {
      cancelAnimationFrame(f);
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", restore);
    };
  }, [locale]);
  function write(run?: Run) {
    let all = saved;
    try {
      all = read();
    } catch {
      fail(true);
    }
    const previous = { ...all };
    delete previous[slug];
    const next = run ? { ...previous, [slug]: run } : {};
    setSaved(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      fail(true);
    }
  }
  function theme() {
    const value = dark ? "light" : "dark";
    setDark(!dark);
    document.documentElement.dataset.theme = value;
    try {
      localStorage.theme = value;
    } catch {
      fail(true);
    }
  }
  const count = lessons.filter((l) => saved[l.id]?.done).length;
  const last = Object.keys(saved)
    .reverse()
    .find((k) => saved[k].step < 4);
  const finished = !last && count === lessons.length;
  const target =
    last || lessons.find((l) => !saved[l.id]?.done)?.id || lessons[0].id;
  const Arrow = fa ? ArrowLeft : ArrowRight,
    Chevron = fa ? ChevronLeft : ChevronRight;
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replaceAll("ي", "ی")
      .replaceAll("ك", "ک")
      .replace(/[-()\s‌\u064b-\u065f]/g, "");
  const found = lessons.filter(
    (l) =>
      (filter === -1 || l.group === filter) &&
      [
        l.fa.title,
        l.en.title,
        l[locale].hook,
        t.groups[l.group],
        ...(l.aliases || []),
      ].some((s) => normalize(s).includes(normalize(query))),
  );
  return (
    <MotionConfig reducedMotion="user">
      <header>
        <div className="wrap bar flex items-center">
          <a href={home}>
            <Logo name={t.name} />
          </a>
          <nav className="flex items-center">
            <a aria-current={!slug ? "page" : undefined} href={home + "#map"}>
              <MapIcon />
              {t.map}
            </a>
            <a
              aria-current={slug === "sources" ? "page" : undefined}
              href={home + "/sources"}
            >
              <BookOpen />
              {t.sources}
            </a>
          </nav>
          <div className="tools flex items-center">
            <a
              className="lang"
              href={(fa ? "/en" : "/fa") + (slug ? "/" + slug : "")}
              hrefLang={fa ? "en" : "fa"}
            >
              <Languages size={19} />
              {fa ? "EN" : "فارسی"}
            </a>
            <button
              onClick={theme}
              aria-label={
                fa
                  ? dark
                    ? "حالت روشن"
                    : "حالت تاریک"
                  : dark
                    ? "Light mode"
                    : "Dark mode"
              }
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <Social />
          </div>
        </div>
      </header>
      {failed && (
        <p role="alert" className="wrap">
          {fa
            ? "مرورگر نتوانست پیشرفتت را ذخیره کند."
            : "Browser storage unavailable. Progress may be lost."}
        </p>
      )}
      {item ? (
        <Player
          locale={locale}
          lesson={item}
          run={saved[slug] || start}
          write={write}
          ready={ready}
        />
      ) : slug === "sources" ? (
        <Sources fa={fa} />
      ) : (
        <main>
          <section className="hero wrap">
            <div>
              <h1>
                {fa ? "مهارت‌های نرم برای" : "Soft skills for"}
                <br />
                {fa ? "دنیای " : "the "}
                <span>
                  {fa ? "واقعی" : "real world"}
                  <svg
                    viewBox="0 0 200 18"
                    preserveAspectRatio="none"
                    aria-hidden
                  >
                    <path
                      d="M4 13Q80 -2 196 9Q122 5 32 16"
                      stroke="#ff6438"
                      strokeWidth="5"
                      fill="#ff6438"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p>
                {fa
                  ? "خودت را جای آدم‌های یک تیم فنی بگذار، تصمیم بگیر و ببین هر انتخاب چه تغییری در داستان می‌دهد."
                  : "Step into a tech team’s toughest moments. Make a call, see how it plays out, then try another way."}
              </p>
              <div className="flex items-center actions">
                <a
                  href={finished ? "#map" : home + "/" + target}
                  className="action"
                >
                  {last || (count > 0 && count < lessons.length)
                    ? fa
                      ? "ادامهٔ یادگیری"
                      : "Keep learning"
                    : count
                      ? fa
                        ? "مرور درس‌ها"
                        : "Review lessons"
                      : fa
                        ? "شروع یادگیری"
                        : "Start learning"}
                  <Arrow />
                </a>
                <div className="flex items-center gap-3 progress">
                  <svg
                    width="42"
                    height="42"
                    viewBox="0 0 42 42"
                    fill="none"
                    strokeWidth="5"
                  >
                    <circle cx="21" cy="21" r="18" stroke="var(--line)" />
                    <circle
                      cx="21"
                      cy="21"
                      r="18"
                      pathLength={lessons.length}
                      stroke="#ff6438"
                      strokeDasharray={count + " " + lessons.length}
                      transform="rotate(-90 21 21)"
                    />
                  </svg>
                  <div>
                    <strong>
                      {num(count)} {fa ? "از" : "of"} {num(lessons.length)}{" "}
                      {fa ? "درس" : "lessons"}
                    </strong>
                    <small>{fa ? "تکمیل شده" : "completed"}</small>
                  </div>
                </div>
              </div>
            </div>
            <Image
              src="/friends.svg"
              className="art"
              width={600}
              height={400}
              alt=""
              priority
            />
          </section>
          <section id="map" className="wrap">
            <div className="mapbar flex items-center">
              <h2 className="flex items-center gap-3">
                <Route size={30} />
                {t.map}
              </h2>
              <div
                className="filters flex"
                role="group"
                aria-label={fa ? "دسته‌بندی" : "Category"}
              >
                {[fa ? "همه" : "All", ...t.groups].map((g, i) => (
                  <button
                    key={g}
                    aria-pressed={filter === i - 1}
                    onClick={() => select(i - 1)}
                  >
                    {i > 0 && <i className={"c" + (i - 1)} />}
                    {g}
                  </button>
                ))}
              </div>
              <label className="search flex items-center gap-2">
                <Search size={21} />
                <input
                  value={query}
                  onChange={(e) => search(e.target.value)}
                  aria-label={fa ? "جست‌وجوی مهارت" : "Search skills"}
                  placeholder={fa ? "جست‌وجوی مهارت…" : "Search skills…"}
                />
                {query && (
                  <button
                    aria-label={fa ? "پاک کردن" : "Clear"}
                    onClick={() => search("")}
                  >
                    <X size={18} />
                  </button>
                )}
              </label>
            </div>
            {!found.length && (
              <div className="empty text-center py-20" role="status">
                <p>
                  {fa
                    ? "با این جست‌وجو مهارتی پیدا نشد."
                    : "No matching skills."}
                </p>
                <button
                  className="underline"
                  onClick={() => {
                    select(-1);
                    search("");
                  }}
                >
                  {fa ? "همهٔ مهارت‌ها" : "Show all skills"}
                </button>
              </div>
            )}
            <div className={"columns grid " + (filter !== -1 ? "single" : "")}>
              {t.groups.map((g, i) => {
                const list = found.filter((l) => l.group === i);
                if (!list.length) return null;
                return (
                  <section className={"group c" + i} key={g}>
                    <div className="grouphead flex items-center">
                      <Buddy group={i} />
                      <h3>{g}</h3>
                      <span>
                        {num(list.length)}{" "}
                        {fa ? "درس" : list.length === 1 ? "lesson" : "lessons"}
                      </span>
                    </div>
                    <div>
                      {list.map((l) => {
                        const Icon = symbols[lessons.indexOf(l)] || Layers,
                          r = saved[l.id];
                        return (
                          <a
                            key={l.id}
                            className="row flex items-center"
                            href={home + "/" + l.id}
                          >
                            <div className="tile">
                              {r?.done ? <Check /> : <Icon />}
                            </div>
                            <div className="flex-1">
                              <strong>
                                <SkillTitle lesson={l} locale={locale} />
                              </strong>
                              <small className="flex items-center gap-1">
                                <Clock3 size={14} />
                                {num(l.level + 3)} {fa ? "دقیقه" : "min"} ·{" "}
                                {r?.step === 4
                                  ? fa
                                    ? "تکمیل شده"
                                    : "Completed"
                                  : r
                                    ? (fa ? "گام " : "Step ") +
                                      num(r.step + 1) +
                                      "/‌" +
                                      num(5)
                                    : t.levels[l.level - 1]}
                              </small>
                            </div>
                            <Chevron size={20} />
                          </a>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
            {Object.keys(saved).length > 0 && (
              <button
                className="reset flex items-center gap-2"
                onClick={() => {
                  if (
                    confirm(
                      fa
                        ? "پیشرفت تمام درس‌ها پاک شود؟"
                        : "Clear all lesson progress?",
                    )
                  )
                    write();
                }}
              >
                <RotateCcw size={17} />
                {fa ? "پاک کردن پیشرفت" : "Reset progress"}
              </button>
            )}
          </section>
        </main>
      )}
      <footer className="wrap flex items-center justify-between">
        <a href={home}>
          <Logo name={t.name} size={32} />
        </a>
        <Social />
      </footer>
    </MotionConfig>
  );
}
