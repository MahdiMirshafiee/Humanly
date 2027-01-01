import { lessons, type Locale } from "../../../content/stories";
import { meta } from "../../site";
import { Course } from "../../course";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return ["sources", ...lessons.map((x) => x.id)].map((slug) => ({ slug }));
}
type Props = { params: Promise<{ locale: Locale; slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  return meta(locale, slug);
}
export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (slug !== "sources" && !lessons.some((l) => l.id === slug)) notFound();
  return <Course locale={locale} slug={slug} />;
}
export const dynamicParams = false;
