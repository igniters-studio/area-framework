import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter, SiteHeader } from "@/components/chrome";
import { Doc, docTitle } from "@/components/doc";
import { Home } from "@/components/home";
import { LANG_KEY } from "@/lib/lang-key";
import { en } from "@/dictionaries/en";
import { type Dictionary, fr } from "@/dictionaries/fr";
import { DOC_PAGES, type Lang, pageByRoute, sitePath } from "@/lib/content";
import { areaVersion } from "@/lib/registry";

/**
 * The page bodies, shared by the English routes (`app/(en)`) and the French ones
 * (`app/(fr)/fr`): each route file only says its language.
 */

export const dictionaries: Record<Lang, Dictionary> = { en, fr };

function alternates(route: string): Record<Lang, string> {
  return { en: sitePath("en", route), fr: sitePath("fr", route) };
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Metadata URLs resolve against `metadataBase` without the base path (unlike `next/link`), so the
 * base path is added here.
 */
function languageMetadata(route: string): Metadata["alternates"] {
  const paths = alternates(route);
  return {
    languages: { en: `${BASE_PATH}${paths.en}`, fr: `${BASE_PATH}${paths.fr}` },
  };
}

/**
 * Metadata of one page, with the Open Graph and Twitter tags that link previews read (Teams, Slack,
 * LinkedIn). The share images are static files of `public/`, 1200 × 630: an `opengraph-image.tsx`
 * would be exported without an extension, which GitHub Pages does not serve as an image. Their
 * content is centered because Teams crops the preview to an almost square thumbnail.
 */
function pageMetadata(lang: Lang, route: string, title: string): Metadata {
  const dict = dictionaries[lang];
  const { description } = dict.meta;
  const image = {
    url: `${BASE_PATH}/og-${lang}.png`,
    type: "image/png",
    width: 1200,
    height: 630,
    alt: `AREA — ${dict.hero.title}`,
  };
  return {
    title,
    description,
    alternates: languageMetadata(route),
    openGraph: {
      type: "website",
      siteName: dict.meta.title,
      title,
      description,
      url: `${BASE_PATH}${sitePath(lang, route)}`,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function homeMetadata(lang: Lang): Metadata {
  return pageMetadata(lang, "", dictionaries[lang].meta.title);
}

/**
 * On the English home page (the site's root), a browser that prefers French goes to the French
 * home page, unless the visitor chose a language with the switch. Without storage, no redirect:
 * a visitor who wants English must be able to stay there. Inline, so it runs before the page shows.
 */
const PREFERRED_LANGUAGE = `(function(){try{if(localStorage.getItem(${JSON.stringify(LANG_KEY)}))return;}catch(e){return;}var l=(navigator.languages&&navigator.languages[0])||navigator.language||"";if(/^fr(-|$)/i.test(l))location.replace(${JSON.stringify(`${BASE_PATH}/fr/`)});})();`;

export function HomeRoute({ lang }: { lang: Lang }) {
  const dict = dictionaries[lang];
  return (
    <>
      {lang === "en" && <script dangerouslySetInnerHTML={{ __html: PREFERRED_LANGUAGE }} />}
      <SiteHeader lang={lang} dict={dict} onHome />
      <Home lang={lang} dict={dict} />
      <SiteFooter lang={lang} dict={dict} version={areaVersion()} alternates={alternates("")} />
    </>
  );
}

export function docParams(): { slug: string[] }[] {
  return DOC_PAGES.map((page) => ({ slug: page.route.split("/") }));
}

export function docMetadata(lang: Lang, slug: string[]): Metadata {
  const page = pageByRoute(slug.join("/"));
  if (!page) return {};
  return pageMetadata(lang, page.route, `${docTitle(page, lang)} — ${dictionaries[lang].meta.title}`);
}

export function DocRoute({ lang, slug }: { lang: Lang; slug: string[] }) {
  const page = pageByRoute(slug.join("/"));
  if (!page) notFound();
  const dict = dictionaries[lang];
  return (
    <>
      <SiteHeader lang={lang} dict={dict} onHome={false} />
      <Doc page={page} lang={lang} dict={dict} />
      <SiteFooter lang={lang} dict={dict} version={areaVersion()} alternates={alternates(page.route)} />
    </>
  );
}
