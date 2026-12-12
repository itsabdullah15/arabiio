import { notFound } from "next/navigation";
import ar from "./ar";
import en, { type Dict } from "./en";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (lang: Locale) => (lang === "ar" ? "rtl" : "ltr");
export const getDict = (lang: Locale): Dict => (lang === "ar" ? ar : en);
export const localePath = (lang: Locale, path = "") => `/${lang}${path === "/" ? "" : path}`;

// Reads and validates the [lang] route param in a page or layout.
export async function getLocale(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, d: getDict(lang), l: (p = "") => localePath(lang, p) };
}

export type MenuGroup = { heading?: string; links: { href: string; label: string }[] };

export function buildMenus(lang: Locale, d: Dict) {
  const l = (p: string) => localePath(lang, p);
  return {
    services: d.services.groups.map<MenuGroup>((g) => ({
      heading: g.title,
      links: g.items.map((i) => ({ href: l(`/services/${i.slug}`), label: i.title })),
    })),
    work: [
      {
        links: [
          ...d.work.categories.map((c) => ({ href: l(`/portfolio#${c.slug}`), label: c.label })),
          { href: l("/case-studies"), label: d.nav.caseStudies },
        ],
      },
    ] as MenuGroup[],
    about: [
      {
        links: [
          { href: l("/about"), label: d.nav.whoWeAre },
          { href: l("/about/team"), label: d.nav.team },
          { href: l("/about/careers"), label: d.nav.careers },
          { href: l("/about/brand-assets"), label: d.nav.brandAssets },
          { href: l("/blog"), label: d.nav.blog },
        ],
      },
    ] as MenuGroup[],
  };
}
