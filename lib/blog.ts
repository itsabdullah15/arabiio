export type PostLike = { date: string; sections: { h: string; p: string[] }[] };

export const readMinutes = (p: PostLike, lang: string) => {
  const words = p.sections.flatMap((s) => [s.h, ...s.p]).join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / (lang === "ar" ? 170 : 200)));
};

export const fmtDate = (iso: string, lang: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString(lang === "ar" ? "ar-AE" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
