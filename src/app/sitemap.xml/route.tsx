import { getPosts } from "@/sanity/client";
import { routing } from "@/i18n/routing";

const baseUrl = "https://www.oscar-cardoso.com";

export const revalidate = 3600;

export async function GET() {
  const now = new Date().toISOString();
  const entries: { loc: string; lastmod: string }[] = [];

  for (const locale of routing.locales) {
    entries.push({ loc: `${baseUrl}/${locale}`, lastmod: now });
    entries.push({ loc: `${baseUrl}/${locale}/portfolio`, lastmod: now });
    const posts = await getPosts(locale);
    for (const post of posts) {
      // slug.current already looks like "es-mx/my-post"
      entries.push({ loc: `${baseUrl}/${post.slug.current}`, lastmod: post.publishedAt ?? now });
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${e.loc}</loc><lastmod>${e.lastmod}</lastmod></url>`).join("\n")}
</urlset>`;

  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
