import Link from "next/link";
import "./style.css";
import { Logo } from "./logo";

export default function Missing() {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <title>404 | آدمیزاد · Humanly</title>
        <link rel="icon" href="/mark.svg" />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `
          const root = document.documentElement;
          if (location.pathname.split('/')[1] === 'en') {
            root.lang='en';
            root.dir='ltr';
          }
          try { root.dataset.theme = localStorage.theme || 'light' } catch {}
        `,
          }}
        />
        <main className="missing min-h-screen flex flex-col items-center justify-center gap-5">
          <Logo size={100} />
          <h1>404</h1>
          <p lang="fa">این مسیر به جایی نمی‌رسد.</p>
          <p lang="en">This path hits a dead end.</p>
          <Link lang="fa" className="action" href="/fa">
            بازگشت به نقشه
          </Link>
          <Link lang="en" className="action" href="/en">
            Back to the map
          </Link>
        </main>
      </body>
    </html>
  );
}
