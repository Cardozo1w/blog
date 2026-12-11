import { getPosts, excerpt } from "@/sanity/client";
import { SITE_URL, SOCIAL, KNOWS_ABOUT } from "@/lib/seo";

export const revalidate = 3600;

/** llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants. */
export async function GET() {
  const [en, es] = await Promise.all([getPosts("en"), getPosts("es-mx")]);
  const list = (posts: Awaited<ReturnType<typeof getPosts>>) =>
    posts.map((p) => `- [${p.title}](${SITE_URL}/${p.slug.current}): ${excerpt(p.text, 160)}`).join("\n");

  const body = `# Oscar Cardoso

> Oscar Cardoso is a fullstack web developer. He builds websites and applications end to end: Drupal and PHP on the backend, React and Next.js on the frontend, connected through APIs (REST, JSON:API, GraphQL). This site is his blog and portfolio, published in English and Spanish.

- Role: Fullstack Developer
- Skills: ${KNOWS_ABOUT.join(", ")}
- Languages: Spanish, English
- GitHub: ${SOCIAL.github}
- LinkedIn: ${SOCIAL.linkedin}

## Pages

- [Home (English)](${SITE_URL}/en): introduction, latest posts and about
- [Inicio (Español)](${SITE_URL}/es-mx): presentación, últimos posts y sobre mí
- [Portfolio](${SITE_URL}/en/portfolio): selected projects with live sites and source code
- [Portafolio](${SITE_URL}/es-mx/portfolio): proyectos seleccionados

## Blog posts (English)

${list(en) || "- (none yet)"}

## Blog posts (Español)

${list(es) || "- (ninguno aún)"}

## Optional

- [Sitemap](${SITE_URL}/sitemap.xml)
- [RSS (English)](${SITE_URL}/en/feed.xml)
- [RSS (Español)](${SITE_URL}/es-mx/feed.xml)
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
