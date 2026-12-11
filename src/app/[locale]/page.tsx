import { getTranslations } from "next-intl/server";
import { getPosts } from "@/sanity/client";
import { Hero } from "@/components/hero";
import { TechMarquee } from "@/components/tech-marquee";
import { PostCard } from "@/components/post-card";
import { ServicesBento } from "@/components/services-bento";
import { AboutSection } from "@/components/about-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { JsonLd } from "@/components/json-ld";
import { AUTHOR_NAME, HREFLANG, SITE_URL, personJsonLd } from "@/lib/seo";

export default async function IndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [posts, t, th, tm] = await Promise.all([
    getPosts(locale),
    getTranslations("Blog"),
    getTranslations("HomePage"),
    getTranslations("Meta"),
  ]);
  const home = `${SITE_URL}/${locale}`;
  const jsonLd = {
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: home,
        name: AUTHOR_NAME,
        description: tm("description"),
        inLanguage: HREFLANG[locale],
        author: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${home}#profile`,
        url: home,
        name: tm("title"),
        inLanguage: HREFLANG[locale],
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      personJsonLd(locale, tm("description")),
      {
        "@type": "Blog",
        "@id": `${home}#blog`,
        url: `${home}#posts`,
        name: t("title"),
        description: t("description"),
        inLanguage: HREFLANG[locale],
        author: { "@id": `${SITE_URL}/#person` },
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: `${SITE_URL}/${p.slug.current}`,
          datePublished: p.publishedAt,
          author: { "@id": `${SITE_URL}/#person` },
        })),
      },
    ],
  };
  const [featured, ...rest] = posts;
  const labels = { minRead: t("minRead"), read: t("read"), featured: t("latest") };

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={jsonLd} />
      <Hero />
      <TechMarquee title={th("stack")} />

      <section id="posts" className="container py-24 sm:py-32">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-sm text-primary">{"// "}{t("eyebrow")}</p>
            <h2 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{t("description")}</p>
          </div>
          {posts.length > 0 && (
            <span className="rounded-full border border-border px-4 py-1.5 font-mono text-sm text-muted-foreground">
              {posts.length} {t("count")}
            </span>
          )}
        </Reveal>

        {featured ? (
          <>
            <Reveal>
              <PostCard post={featured} locale={locale} featured labels={labels} />
            </Reveal>
            {rest.length > 0 && (
              <Stagger as="ul" className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((post) => (
                  <StaggerItem as="li" key={post.slug.current}>
                    <PostCard post={post} locale={locale} labels={labels} />
                  </StaggerItem>
                ))}
              </Stagger>
            )}
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-border p-16 text-center text-muted-foreground">
            {t("empty")}
          </div>
        )}
      </section>

      <ServicesBento />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
