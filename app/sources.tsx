import { ExternalLink } from "lucide-react";
import { references } from "../content/references";
import { lessons } from "../content/stories";

export function Sources({ fa }: { fa: boolean }) {
  const locale = fa ? "fa" : "en";
  const sections = fa
    ? [
        "گزارش‌های بازار کار",
        "تعریف مهارت‌ها و نمونه‌های رفتاری",
        "مقاله‌های پژوهشی",
        "راهنماهای عملی و تجربهٔ تیم‌ها",
      ]
    : [
        "Labor market reports",
        "Skill definitions and examples",
        "Research papers",
        "Field guides and team practices",
      ];
  return (
    <main className="wrap lesson sources">
      <h1>{fa ? "منابع دوره" : "Course sources"}</h1>
      <p>
        {fa
          ? "برای انتخاب مهارت‌ها از گزارش‌های بازار کار و برای طراحی تمرین‌ها از پژوهش‌ها و راهنماهای زیر استفاده کرده‌ایم. داستان‌ها و شخصیت‌ها ساختگی‌اند. پایان هر مسیر یکی از چند نتیجهٔ ممکن است."
          : "Labor market reports informed the skill list. Research and practice guides informed the exercises. The stories are fictional and each ending illustrates one possible outcome."}
      </p>
      {sections.map((section, i) => (
        <section key={section}>
          <h2>{section}</h2>
          {references
            .filter((r) => r.section === i)
            .map((r) => (
              <article key={r.id} id={r.id}>
                <h3>
                  <a href={r.url} lang="en" dir="ltr">
                    {r.name}
                    <ExternalLink size={18} />
                  </a>
                </h3>
                <p>{r[locale]}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
                  {r.skills.map((id) => (
                    <a
                      key={id}
                      href={"/" + locale + "/" + id}
                      className="underline underline-offset-4"
                    >
                      {lessons.find((l) => l.id === id)?.[locale].title}
                    </a>
                  ))}
                </div>
              </article>
            ))}
        </section>
      ))}
      <a href={"/" + locale} className="underline">
        {fa ? "بازگشت به نقشه" : "Back to the map"}
      </a>
    </main>
  );
}
