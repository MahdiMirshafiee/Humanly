"use client";
import { usePathname } from "next/navigation";
import { Logo } from "../logo";
export default function Missing() {
  const fa = !usePathname()?.startsWith("/en");
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">
      <Logo size={100} />
      <h1>404</h1>
      <p>{fa ? "این مسیر به جایی نمی‌رسد." : "This path hits a dead end."}</p>
      <a className="action" href={fa ? "/fa" : "/en"}>
        {fa ? "بازگشت به نقشه" : "Back to the map"}
      </a>
      <a href={fa ? "/en" : "/fa"}>{fa ? "English" : "فارسی"}</a>
    </main>
  );
}
