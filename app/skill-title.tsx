import type { Lesson, Locale } from "../content/stories";
export function SkillTitle({
  lesson,
  locale,
}: {
  lesson: Lesson;
  locale: Locale;
}) {
  return (
    <>
      {lesson[locale].title}
      {locale === "fa" && (
        <>
          {" "}
          <bdi className="term" lang="en" dir="ltr">
            ({lesson.en.title})
          </bdi>
        </>
      )}
    </>
  );
}
