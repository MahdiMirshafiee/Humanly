import { lessons, type Locale } from "../../content/stories";
import { meta, labels, origin } from "../site";
import { Course } from "../course";
type Props = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: Props) {
  return meta((await params).locale);
}
export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = labels(locale === "fa");
  const data = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: t.name,
    description: t.desc,
    inLanguage: locale,
    url: origin + "/" + locale,
    provider: {
      "@type": "Person",
      name: "Mahdi Mirshafiee",
      url: "https://MahdiMirshafiee.ir",
    },
    hasPart: lessons.map((x) => ({
      "@type": "LearningResource",
      name: x[locale].title,
      url: origin + "/" + locale + "/" + x.id,
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
      />
      <Course locale={locale} />
    </>
  );
}
