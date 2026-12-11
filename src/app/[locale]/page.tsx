import { getTranslations } from "next-intl/server";
import { getPosts } from "@/sanity/client";
import { projects } from "@/lib/projects";
import { Link } from "@/i18n/navigation";
import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { PostCard } from "@/components/post-card";
import { ProjectGrid } from "@/components/project-grid";
import { AboutSection } from "@/components/about-section";
import { Reveal } from "@/components/motion";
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
    .slice(0, 3)
    .map((p) => ({ ...p, title: tp(`${p.key}Title`), description: tp(`${p.key}Description`) }));

  return (
    <main>
      <Hero />

      <section id="blog" className="container py-20 md:py-28">
        <SectionHeader index="01" label={t("writing")} title={t("writingTitle")} />
        {posts.length ? (
          <Reveal>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <li key={post.slug.current}>
                  <PostCard post={post} locale={locale} labels={{ minRead: t("minRead"), read: t("read") }} />
                </li>
              ))}
            </ul>
          </Reveal>
        ) : (
          <p className="text-muted-foreground">{t("empty")}</p>
        )}
      </section>

      <section id="projects" className="border-t">
        <div className="container py-20 md:py-28">
          <SectionHeader
            index="02"
            label={t("work")}
            title={t("workTitle")}
            action={
              <Link href="/portfolio" className="label text-foreground hover:text-primary">
                <span className="link-draw">{t("allWork")}</span> →
              </Link>
            }
          />
          <Reveal>
            <ProjectGrid items={featured} labels={{ live: t("live"), code: t("code") }} />
          </Reveal>
        </div>
      </section>

      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
