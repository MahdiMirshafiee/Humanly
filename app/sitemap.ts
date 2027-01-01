import { origin } from "./site";
import { lessons, locales } from "../content/stories";
export default function sitemap() {
  return locales.flatMap((l) =>
    ["", "/sources", ...lessons.map((x) => "/" + x.id)].map((s) => ({
      url: origin + "/" + l + s,
    })),
  );
}
