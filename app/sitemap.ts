import type { MetadataRoute } from "next";
import { showBlog, showCareers, showTeam } from "@/lib/flags";
import { getDict, locales } from "@/lib/i18n";
import { fullUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const en = getDict("en");
  const paths = [
    "/",
    "/about",
    "/services",
    "/portfolio",
    "/case-studies",
    "/contact",
    "/about/brand-assets",
    ...(showCareers ? ["/about/careers"] : []),
    ...(showTeam ? ["/about/team"] : []),
    ...(showBlog ? ["/blog", ...en.blog.posts.map((p) => `/blog/${p.slug}`)] : []),
    ...en.services.groups.flatMap((g) => g.items.map((i) => `/services/${i.slug}`)),
    ...en.cases.items.map((c) => `/case-studies/${c.slug}`),
  ];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: fullUrl(lang, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, fullUrl(l, path)])) },
    })),
  );
}
