import { routing } from "@/i18n/routing";

export const SITE_URL = "https://www.oscar-cardoso.com";
export const AUTHOR_NAME = "Oscar Cardoso";

export const SOCIAL = {
  github: "https://github.com/Cardozo1w",
  linkedin: "https://www.linkedin.com/in/oscar2so/",
};

/** hreflang codes for each route locale. */
export const HREFLANG: Record<string, string> = { en: "en", "es-mx": "es-MX" };
export const OG_LOCALE: Record<string, string> = { en: "en_US", "es-mx": "es_MX" };

/**
 * canonical + hreflang for a path that exists in every locale.
 * `path` is without the locale prefix: "" for home, "/portfolio", ...
 */
export function alternatesFor(locale: string, path: string, available = routing.locales as readonly string[]) {
  const languages: Record<string, string> = {};
  for (const l of available) languages[HREFLANG[l] ?? l] = `${SITE_URL}/${l}${path}`;
  if (available.includes(routing.defaultLocale)) {
    languages["x-default"] = `${SITE_URL}/${routing.defaultLocale}${path}`;
  }
  return {
    canonical: `${SITE_URL}/${locale}${path}`,
    languages,
    types: { "application/rss+xml": `${SITE_URL}/${locale}/feed.xml` },
  };
}

export const KNOWS_ABOUT = [
  "Fullstack development",
  "Drupal",
  "Headless Drupal",
  "PHP",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "GraphQL",
  "REST APIs",
  "Tailwind CSS",
];

export function personJsonLd(locale: string, description: string) {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: AUTHOR_NAME,
    url: `${SITE_URL}/${locale}`,
    image: `${SITE_URL}/avatar.webp`,
    jobTitle: "Fullstack Developer",
    description,
    knowsAbout: KNOWS_ABOUT,
    knowsLanguage: ["es", "en"],
    sameAs: [SOCIAL.github, SOCIAL.linkedin],
  };
}

/** Renders a JSON-LD <script>. `<` is escaped so content can't close the tag. */
export function jsonLdString(data: unknown) {
  return JSON.stringify({ "@context": "https://schema.org", ...(data as object) }).replace(/</g, "\\u003c");
}
