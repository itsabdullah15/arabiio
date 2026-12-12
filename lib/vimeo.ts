// Real videos from https://vimeo.com/arabiio. Titles follow the Vimeo titles, tidied for display.
export const VIMEO_PROFILE = "https://vimeo.com/arabiio";

export type VimeoVideo = { id: string; title: string; vertical?: boolean };
export type VimeoGroup = { slug: string; en: string; ar: string; items: VimeoVideo[] };

export const vimeoGroups: VimeoGroup[] = [
  {
    slug: "healthcare",
    en: "Healthcare",
    ar: "الرعاية الصحية",
    items: [
      { id: "1222785669", title: "FRH Corporate" },
      { id: "1035977064", title: "How to set up a clinic" },
      { id: "1004021718", title: "Hair loss", vertical: true },
      { id: "1004011358", title: "Dental implants", vertical: true },
      { id: "1003971526", title: "Head pain", vertical: true },
      { id: "1003991717", title: "Clinic overview", vertical: true },
    ],
  },
  {
    slug: "products",
    en: "Product films",
    ar: "أفلام المنتجات",
    items: [
      { id: "1161388591", title: "Sh'mellow" },
      { id: "1161382666", title: "Mythical Griphon" },
      { id: "1161380458", title: "Liquid Brun & Vulcan Fuel" },
      { id: "1161362302", title: "Cream of Clouds" },
      { id: "1161348350", title: "Aromatix" },
      { id: "1161392554", title: "Varakh", vertical: true },
      { id: "1161355329", title: "Aromatix, vertical cut", vertical: true },
      { id: "1161000162", title: "Amber Saffroon", vertical: true },
    ],
  },
  {
    slug: "business",
    en: "Business explainers",
    ar: "فيديوهات تعريفية للأعمال",
    items: [
      { id: "1036628158", title: "How to set up a real estate company" },
      { id: "1036269894", title: "How to set up a tourism business in Dubai" },
      { id: "1036267649", title: "How to set up a logistics company" },
      { id: "1035981761", title: "Understanding the jurisdiction, part 1" },
      { id: "1036266995", title: "Understanding the jurisdiction, part 2" },
      { id: "1036259337", title: "How not to approach a consultant" },
      { id: "1036258575", title: "Choose a partner, not a product" },
    ],
  },
];
