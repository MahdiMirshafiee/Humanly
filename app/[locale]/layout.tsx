import "../style.css";
import { locales } from "../../content/stories";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
}) {
  const { locale } = await params;
  if (locale !== "fa" && locale !== "en") notFound();
  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.theme||'light'}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
export const dynamicParams = false;
