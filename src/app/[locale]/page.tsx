import { getTranslations } from "next-intl/server";
import { getPosts } from "@/sanity/client";
import { projects } from "@/lib/projects";
import { Link } from "@/i18n/navigation";
import { Hero } from "@/components/hero";
import { Section } from "@/components/section";
import { PostList } from "@/components/post-list";
import { WorkList } from "@/components/work-list";
import { AboutSection } from "@/components/about-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default async function IndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [posts, t, tp] = await Promise.all([
    getPosts(locale),
    getTranslations("Sections"),
    getTranslations("Projects"),
  ]);

  const featured = projects
    .filter((p) => p.featured)
    .map((p) => ({ ...p, title: tp(`${p.key}Title`), description: tp(`${p.key}Description`) }));

  return (
    <main>
      <Hero latest={posts[0] && { title: posts[0].title, href: `/${posts[0].slug.current}` }} />

      <Section
        id="blog"
        index="01"
        label={t("writing")}
        aside={<p className="max-w-[16rem] text-sm text-muted-foreground">{t("writingIntro")}</p>}
      >
        {posts.length ? (
          <PostList posts={posts} locale={locale} minRead={t("minRead")} />
        ) : (
          <p className="text-muted-foreground">{t("empty")}</p>
        )}
      </Section>

      <Section
        id="projects"
        index="02"
        label={t("work")}
        aside={
          <Link href="/portfolio" className="label text-foreground hover:text-primary">
            <span className="link-draw">{t("allWork")}</span> →
          </Link>
        }
      >
        <WorkList items={featured} labels={{ live: t("live"), code: t("code") }} />
      </Section>

      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
