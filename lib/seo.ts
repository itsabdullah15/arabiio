import type { Metadata } from "next";
import { locales, type Locale } from "./i18n";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.arabiio.com";

const full = (lang: Locale, path: string) => `${SITE_URL}/${lang}${path === "/" ? "" : path}`;

// Per-page metadata: title, description, canonical, hreflang alternates, Open Graph.
export function pageMeta(lang: Locale, path: string, title: string | undefined, description: string, noindex = false): Metadata {
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, full(l, path)]));
  languages["x-default"] = full("en", path);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: full(lang, path), languages },
    openGraph: {
      title: title ?? undefined,
      description,
      url: full(lang, path),
      locale: lang === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: lang === "ar" ? "en_AE" : "ar_AE",
      type: "website",
      images: [{ url: "/hero.png" }],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export { full as fullUrl };
