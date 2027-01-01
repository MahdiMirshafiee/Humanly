import { SkillTitle } from "./skill-title";
import { references } from "../content/references";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { labels } from "./site";
import { lessons, type Locale, type Lesson } from "../content/stories";
import { Buddy } from "./buddy";
import type { Run } from "./course";
export function Player({
  locale,
  lesson,
  run,
  write,
  ready,
}: {
  locale: Locale;
  lesson: Lesson;
  run: Run;
  write: (r: Run) => void;
  ready: boolean;
}) {
  const fa = locale === "fa",
    t = labels(fa),
    story = lesson[locale],
    { step, a, b } = run,
    branch = story.branches[a],
    choice = branch.choices[b],
    home = "/" + locale;
  const index = lessons.indexOf(lesson),
    next = lessons[(index + 1) % lessons.length],
    num = (n: number) => n.toLocaleString(locale);
  const forward = fa ? "ArrowLeft" : "ArrowRight",
    Arrow = fa ? ArrowLeft : ArrowRight,
    Back = fa ? ArrowRight : ArrowLeft;
  const swipe = useRef<number[]>([]),
    area = useRef<HTMLDivElement>(null);
  const decision = step === 0 || step === 2;
  function emit(name: string) {
    window.dispatchEvent(
      new CustomEvent("lesson:" + name, {
        detail: {
          id: lesson.id,
          locale,
          ...(name === "complete" ? { a, b } : {}),
        },
      }),
    );
  }
  function move(to: number, answer?: number) {
    if (!ready || to < 0 || to > 4) return;
    if (to === 1 && step === 0) emit("start");
    if (to === 4) emit("complete");
    write({
      step: to,
      a: step === 0 && answer !== undefined ? answer : a,
      b: step === 2 && answer !== undefined ? answer : b,
      done: run.done || to === 4,
    });
    area.current?.focus({ preventScroll: true });
    if ((area.current?.getBoundingClientRect().top ?? 0) < 0)
      area.current?.scrollIntoView({ block: "start" });
  }
  function advance() {
    if (decision) {
      const options =
        area.current?.querySelectorAll<HTMLButtonElement>(".option");
      if (options?.length)
        options[document.activeElement === options[0] ? 1 : 0].focus();
    } else if (step < 4) move(step + 1);
    else area.current?.querySelector<HTMLAnchorElement>(".footstep a")?.click();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (!ready || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
      if (e.key === " " && document.activeElement?.matches("a,button")) return;
      if (e.key === forward || e.key === " ") {
        e.preventDefault();
        advance();
      }
      if (e.key === (fa ? "ArrowRight" : "ArrowLeft")) {
        e.preventDefault();
        if (step) move(step - 1);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  const options =
    step === 0
      ? story.branches.map((x) => x.move)
      : branch.choices.map((x) => x[0]);
  const mood = step === 3 ? (b === 0 ? 1 : -1) : 0;
  return (
    <main className={"wrap lesson c" + lesson.group}>
      <div className="flex justify-between items-center">
        <a href={home + "#map"} className="flex items-center gap-2">
          <Back size={18} />
          {t.map}
        </a>
        <button onClick={() => move(0)} className="flex items-center gap-2">
          <RotateCcw size={17} />
          {fa ? "از اول" : "Restart"}
        </button>
      </div>
      <h1>
        <SkillTitle lesson={lesson} locale={locale} />
      </h1>
      <div className="flex justify-between items-center meta">
        <span>
          {t.groups[lesson.group]} · {num(lesson.level + 3)}{" "}
          {fa ? "دقیقه" : "min"} · {t.levels[lesson.level - 1]}
        </span>
        <span>
          {fa ? "گام" : "Step"} {num(step + 1)} {fa ? "از" : "of"} {num(5)}
        </span>
      </div>
      <progress max={5} value={step + 1} aria-label={story.title} />
      <div
        className="stage"
        aria-live="polite"
        aria-atomic="true"
        ref={area}
        tabIndex={-1}
        onTouchStart={(e) => {
          swipe.current = [e.touches[0].clientX, e.touches[0].clientY];
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - swipe.current[0],
            dy = e.changedTouches[0].clientY - swipe.current[1];
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (dx * (fa ? 1 : -1) > 0) advance();
            else move(step - 1);
          }
        }}
      >
        {ready ? (
          <motion.div
            key={step}
            initial={step === 0 ? false : { opacity: 0, y: 9 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="scene flex items-center">
              <motion.div
                initial={{ rotate: 0 }}
                animate={{
                  rotate: mood < 0 ? [0, -13, 9, -5, 0] : [0, 8, -5, 0],
                  y: mood > 0 ? [0, -14, 0] : [0, 4, 0],
                }}
                transition={{ duration: 0.6 }}
              >
                <Buddy group={lesson.group} mood={mood} />
              </motion.div>
              <div>
                <strong>
                  {step === 4
                    ? fa
                      ? "درس کامل شد"
                      : "Lesson complete"
                    : story.person}
                </strong>
                <h2>
                  {
                    [
                      story.hook,
                      branch.result,
                      branch.result,
                      choice[1],
                      story.idea,
                    ][step]
                  }
                </h2>
              </div>
            </div>
            <div className="panel">
              {decision ? (
                <>
                  <h3>
                    {step === 0
                      ? fa
                        ? "چه کار می‌کنی؟"
                        : "What would you do?"
                      : fa
                        ? "حالا چه تصمیمی می‌گیری؟"
                        : "What’s your next move?"}
                  </h3>
                  {[0, 1].map((n) => {
                    const i = (n + index + (step === 2 ? a : 0)) % 2;
                    return (
                      <button
                        key={i}
                        className="option flex items-center"
                        onClick={() => move(step + 1, i)}
                      >
                        <span>{num(n + 1)}</span>
                        {options[i]}
                        <Arrow size={19} />
                      </button>
                    );
                  })}
                </>
              ) : step === 4 ? (
                <>
                  <h3>{fa ? "تمرین این هفته" : "Try this week"}</h3>
                  <p>{story.task}</p>
                  <h3>{fa ? "مسیر تو" : "Your path"}</h3>
                  <p>
                    {branch.move} {fa ? "←" : "→"} {choice[0]}
                  </p>
                  <p>{choice[1]}</p>
                  <h3>{fa ? "اگر جور دیگری پیش می‌رفتی…" : "What if…"}</h3>
                  <p>
                    <b>{branch.choices[1 - b][0]}</b> —{" "}
                    {branch.choices[1 - b][1]}
                  </p>
                  <p>
                    <b>{story.branches[1 - a].move}</b> —{" "}
                    {story.branches[1 - a].result}
                  </p>
                  <h3>{fa ? "برای مطالعهٔ بیشتر" : "Further reading"}</h3>
                  {references
                    .filter((r) => r.skills.includes(lesson.id))
                    .map((r) => (
                      <a
                        key={r.id}
                        href={home + "/sources#" + r.id}
                        className="block underline underline-offset-4 my-2"
                      >
                        <bdi lang="en" dir="ltr">
                          {r.name}
                        </bdi>
                      </a>
                    ))}
                </>
              ) : (
                <>
                  <small>{fa ? "انتخاب تو" : "Your move"}</small>
                  <h3>{step === 1 ? branch.move : choice[0]}</h3>
                  <div className="outcome flex items-center gap-4">
                    <PathDiagram run={run} fa={fa} />
                    {step === 1
                      ? fa
                        ? "مسیر تازه"
                        : "New branch"
                      : mood > 0
                        ? fa
                          ? "نتیجهٔ تصمیم"
                          : "What worked"
                        : fa
                          ? "پیامد جانبی"
                          : "A trade-off"}
                  </div>
                </>
              )}
              <div className="footstep flex items-center justify-between gap-3 flex-wrap">
                <button
                  disabled={!step}
                  onClick={() => move(step - 1)}
                  className="flex items-center gap-2"
                >
                  <Back size={18} />
                  {fa ? "قبل" : "Back"}
                </button>
                {step === 4 ? (
                  <>
                    <button
                      onClick={() => move(0)}
                      className="flex items-center gap-2"
                    >
                      <RotateCcw size={18} />
                      {fa ? "مسیر دیگر" : "Replay"}
                    </button>
                    <a href={home + "/" + next.id} className="action">
                      {fa ? "درس بعدی" : "Next"} · {next[locale].title}
                      <Arrow size={18} />
                    </a>
                  </>
                ) : (
                  !decision && (
                    <button className="action" onClick={advance}>
                      {step === 3
                        ? fa
                          ? "جمع‌بندی"
                          : "Finish lesson"
                        : fa
                          ? "ادامه"
                          : "Continue"}
                      <Arrow />
                    </button>
                  )
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          <p className="p-10 min-h-96" role="status">
            {fa ? "در حال آماده‌سازی…" : "Loading…"}
          </p>
        )}
      </div>
    </main>
  );
}

function PathDiagram({ run, fa }: { run: Run; fa: boolean }) {
  const { step, a, b } = run;
  const reduce = useReducedMotion();
  const middle = a ? 60 : 20,
    end = middle + (b ? 10 : -10);
  return (
    <svg
      aria-hidden="true"
      width="140"
      height="80"
      viewBox="0 0 140 80"
      style={{ transform: fa ? "scaleX(-1)" : "none" }}
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    >
      {[20, 60].map((y) => (
        <g key={y} stroke="var(--line)">
          <path d={"M10 40 C35 40 35 " + y + " 70 " + y} />
          {[y - 10, y + 10].map((v) => (
            <g key={v}>
              <path d={"M70 " + y + " C100 " + y + " 100 " + v + " 130 " + v} />
              <circle cx={130} cy={v} r={5} fill="var(--paper)" />
            </g>
          ))}
          <circle cx={70} cy={y} r={5} fill="var(--paper)" />
        </g>
      ))}
      <motion.path
        d={
          "M10 40 C35 40 35 " +
          middle +
          " 70 " +
          middle +
          (step === 3 ? " C100 " + middle + " 100 " + end + " 130 " + end : "")
        }
        stroke="currentColor"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.65 }}
      />
      <circle cx={10} cy={40} r={5} fill="currentColor" />
      <motion.circle
        cx={step === 3 ? 130 : 70}
        cy={step === 3 ? end : middle}
        fill="var(--tone)"
        stroke="var(--ink)"
        initial={reduce ? false : { r: 0 }}
        animate={{ r: 7 }}
        transition={{ delay: 0.55 }}
      />
    </svg>
  );
}
