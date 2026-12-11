import { getPosts, excerpt } from "@/sanity/client";
import { routing } from "@/i18n/routing";
import { AUTHOR_NAME, HREFLANG, SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

const copy: Record<string, { title: string; description: string }> = {
  en: { title: "Oscar Cardoso — Blog", description: "Notes on fullstack web development: Drupal, PHP, React and Next.js." },
  "es-mx": { title: "Oscar Cardoso — Blog", description: "Notas sobre desarrollo web fullstack: Drupal, PHP, React y Next.js." },
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET(_req: Request, { params }: { params: { locale: string } }) {
  const { locale } = params;
  if (!(routing.locales as readonly string[]).includes(locale)) return new Response("Not found", { status: 404 });

  const posts = await getPosts(locale);
  const home = `${SITE_URL}/${locale}`;
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/${p.slug.current}`;
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>
      <dc:creator>${AUTHOR_NAME}</dc:creator>
      <description>${esc(excerpt(p.text, 300))}</description>
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(copy[locale].title)}</title>
    <link>${home}</link>
    <description>${esc(copy[locale].description)}</description>
    <language>${HREFLANG[locale]}</language>
    <atom:link href="${home}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
