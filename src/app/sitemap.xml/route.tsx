import { getPosts } from "@/sanity/client";
import { routing } from "@/i18n/routing";
import { HREFLANG, SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

type Entry = { loc: string; lastmod: string; alternates: Record<string, string> };

function alternateLinks(alternates: Record<string, string>) {
  return Object.entries(alternates)
    .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
    .join("\n");
}

export async function GET() {
  const now = new Date().toISOString();
  const locales = routing.locales as readonly string[];
  const entries: Entry[] = [];

  const byLocale = await Promise.all(locales.map((l) => getPosts(l)));
  const latest = byLocale.flat().map((p) => p._updatedAt ?? p.publishedAt).sort().pop() ?? now;

  // Pages that exist in every locale.
  for (const path of ["", "/portfolio"]) {
    const alternates: Record<string, string> = {};
    for (const l of locales) alternates[HREFLANG[l]] = `${SITE_URL}/${l}${path}`;
    alternates["x-default"] = `${SITE_URL}/${routing.defaultLocale}${path}`;
    for (const l of locales) {
      entries.push({ loc: `${SITE_URL}/${l}${path}`, lastmod: path ? now : latest, alternates });
    }
  }

  // Posts: slug.current looks like "es-mx/my-post"; translations share the part after the locale.
  const bySuffix = new Map<string, Record<string, string>>();
  byLocale.forEach((posts, i) => {
    for (const p of posts) {
      const suffix = p.slug.current.replace(/^[^/]+\//, "");
      const alt = bySuffix.get(suffix) ?? {};
      alt[HREFLANG[locales[i]]] = `${SITE_URL}/${p.slug.current}`;
      bySuffix.set(suffix, alt);
    }
  });
  byLocale.forEach((posts) => {
    for (const p of posts) {
      const suffix = p.slug.current.replace(/^[^/]+\//, "");
      entries.push({
        loc: `${SITE_URL}/${p.slug.current}`,
        lastmod: p._updatedAt ?? p.publishedAt ?? now,
        alternates: Object.keys(bySuffix.get(suffix)!).length > 1 ? bySuffix.get(suffix)! : {},
      });
    }
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map((e) =>
    [`  <url>`, `    <loc>${e.loc}</loc>`, `    <lastmod>${e.lastmod}</lastmod>`, alternateLinks(e.alternates), `  </url>`]
      .filter(Boolean)
      .join("\n")
  )
  .join("\n")}
</urlset>`;

  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
