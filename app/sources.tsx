import { ExternalLink } from "lucide-react";
export function Sources({ fa }: { fa: boolean }) {
  const sources = [
    [
      "World Economic Forum · Skills Outlook",
      "https://www.weforum.org/publications/the-future-of-jobs-report-2025/3-skills-outlook",
      fa
        ? "در نظرسنجی سال ۲۰۲۵ از کارفرمایان، تفکر تحلیلی رتبهٔ اول و تاب‌آوری، انعطاف و چابکی در کنار هم رتبهٔ دوم مهارت‌های اصلی را دارند."
        : "In the 2025 employer survey, analytical thinking ranks first among core skills. Resilience, flexibility and agility together rank second.",
    ],
    [
      "World Economic Forum · Future of Jobs 2025",
      "https://www.weforum.org/stories/jobs-and-the-future-of-work/future-of-jobs-report-2025-jobs-of-the-future-and-the-skills-you-need-to-get-them",
      fa
        ? "کارفرمایان انتظار دارند اهمیت تفکر خلاق، کنجکاوی و یادگیری مداوم در کنار مهارت‌های فناوری بیشتر شود."
        : "Employers expect creative thinking, curiosity and lifelong learning to grow in importance alongside technical skills.",
    ],
    [
      "LinkedIn News · Skills on the Rise 2025",
      "https://www.linkedin.com/pulse/linkedin-skills-rise-2025-15-fastest-growing-us-linkedin-news-hy0le",
      fa
        ? "در فهرست آمریکا، مدیریت تعارض و سازگاری در جایگاه دوم و سوم‌اند. تفکر نوآورانه و سخنرانی هم بین شش مهارت اول‌اند."
        : "Conflict mitigation and adaptability rank second and third on the US list. Innovative thinking and public speaking also make the top six.",
    ],
  ];
  return (
    <main className="wrap lesson sources">
      <h1>{fa ? "منابع دوره" : "Course sources"}</h1>
      <p>
        {fa
          ? "این گزارش‌ها مبنای انتخاب مهارت‌ها هستند. شخصیت‌ها، اتفاق‌ها و اعداد داخل داستان‌ها ساختگی‌اند."
          : "These reports informed the skill map. The characters, events and numbers inside each story are fictional."}
      </p>
      {sources.map(([name, url, text]) => (
        <a key={url} href={url}>
          <h3 dir="ltr" className="flex items-center gap-3">
            {name}
            <ExternalLink size={18} />
          </h3>
          <p>{text}</p>
        </a>
      ))}
      <a href={fa ? "/fa" : "/en"} className="underline">
        {fa ? "بازگشت به نقشه" : "Back to the map"}
      </a>
    </main>
  );
}
