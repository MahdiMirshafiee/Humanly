import Link from "next/link";
import "./style.css";
import { Logo } from "./logo";
export default function Missing() {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <title>404 | آدمیزاد · Humanly</title>
        <link rel="icon" href="/mark.svg" />
      </head>
      <body>
        <main className="min-h-screen flex flex-col items-center justify-center gap-5">
          <Logo size={100} />
          <h1>404</h1>
          <p>این مسیر به جایی نمی‌رسد.</p>
          <p lang="en" dir="ltr">
            This path hits a dead end.
          </p>
          <Link className="action" href="/fa">
            بازگشت به نقشه
          </Link>
          <Link lang="en" href="/en">
            Back to the map
          </Link>
        </main>
      </body>
    </html>
  );
}
