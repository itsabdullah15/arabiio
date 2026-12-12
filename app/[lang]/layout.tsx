import type { Metadata } from "next";
import { Changa, Poppins } from "next/font/google";
import "../globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import StartProject from "@/components/StartProject";
import { socials } from "@/lib/social";
import Intro from "@/components/Intro";
import CursorRing from "@/components/CursorRing";
import PageTransition from "@/components/PageTransition";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { buildMenus, dirOf, getDict, getLocale, isLocale, locales } from "@/lib/i18n";
import { SITE_URL, fullUrl, pageMeta } from "@/lib/seo";

const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const changa = Changa({ variable: "--font-changa", subsets: ["latin", "arabic"], weight: ["400", "500", "600", "700"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: d.meta.title, template: `%s | ${d.site.name}` },
    ...pageMeta(lang, "/", undefined, d.meta.description),
    // Child pages override title/description/alternates via their own generateMetadata.
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang, d } = await getLocale(params);
  const menus = buildMenus(lang, d);

  const org = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${SITE_URL}/#org`,
        name: "Arabiio",
        alternateName: "عربيو",
        description: getDict("en").meta.description,
        url: SITE_URL,
        sameAs: socials.map((s) => s.href),
        logo: `${SITE_URL}/brand/arabiio-logo-color.png`,
        image: `${SITE_URL}/hero.png`,
        email: d.site.email,
        telephone: d.site.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Office Number 1407, Donna Towers, Dubai Silicon Oasis",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
        areaServed: "AE",
        knowsLanguage: ["en", "ar"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: fullUrl(lang, "/"),
        name: "Arabiio",
        inLanguage: lang,
        publisher: { "@id": `${SITE_URL}/#org` },
      },
    ],
  };

  return (
    <html suppressHydrationWarning lang={lang} dir={dirOf(lang)} style={{ "--plus-you": `"${d.common.plusYou}"` } as React.CSSProperties} className={`${poppins.variable} ${changa.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-on")}catch(e){}`,
          }}
        />
        <Intro />
        <div className="scroll-progress" aria-hidden />
        <JsonLd data={org} />
        <Header lang={lang} menus={menus} labels={d.nav} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} d={d} menus={menus} />
        <StartProject
          label={d.common.startProject}
          title={d.project.title}
          text={d.project.text}
          close={d.project.close}
          chips={d.contact.chips}
          copy={d.project}
          services={d.services.groups.flatMap((g) => g.items.map((i) => i.title))}
        />
        <WhatsAppWidget copy={d.whatsapp} />
        <CursorRing />
        <PageTransition />
      </body>
    </html>
  );
}
