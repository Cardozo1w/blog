import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPost, getPosts, readingTime, excerpt } from "@/sanity/client";
import { Link, redirect } from "@/i18n/navigation";
import Footer from "@/components/footer";
import { PostBody } from "@/components/portable-text";
import { ReadingProgress } from "@/components/reading-progress";
import { PostCard } from "@/components/post-card";
import { Reveal } from "@/components/motion";

type Params = { locale: string; slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(`${locale}/${slug}`).catch(() => null);
  if (!post) return {};
  const description = excerpt(post.text, 160);
  return {
    title: `${post.title} — Oscar Cardoso`,
    description,
    openGraph: { title: post.title, description, type: "article", publishedTime: post.publishedAt },
    twitter: { card: "summary_large_image", title: post.title, description },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  const [t, s] = await Promise.all([getTranslations("Post"), getTranslations("Sections")]);

  const post = await getPost(`${locale}/${slug}`);

  // e.g. after switching language on a post that isn't translated yet
  if (!post) {
    redirect({ href: "/#blog", locale });
    return null;
  }

  const date = new Intl.DateTimeFormat(locale === "es-mx" ? "es-MX" : "en-US", { dateStyle: "long" }).format(
    new Date(post.publishedAt)
  );
  const more = (await getPosts(locale)).filter((p) => p.slug.current !== post.slug.current).slice(0, 3);

  return (
    <main>
      <ReadingProgress />

      <article className="border-b">
        <div className="container grid gap-10 pb-24 pt-32 md:grid-cols-12 md:pt-40">
          <aside className="md:col-span-3">
            <div className="space-y-6 md:sticky md:top-24">
              <Link href="/#blog" className="label text-foreground hover:text-primary">
                ← <span className="link-draw">{t("back")}</span>
              </Link>
              <dl className="hidden space-y-4 md:block">
                <div>
                  <dt className="label">{t("published")}</dt>
                  <dd className="mt-1 text-sm">
                    <time dateTime={post.publishedAt}>{date}</time>
                  </dd>
                </div>
                <div>
                  <dt className="label">{t("reading")}</dt>
                  <dd className="mt-1 text-sm">
                    {readingTime(post.text)} {s("minRead")}
                  </dd>
                </div>
                <div>
                  <dt className="label">{t("author")}</dt>
                  <dd className="mt-1 text-sm">Oscar Cardoso</dd>
                </div>
              </dl>
            </div>
          </aside>

          <div className="md:col-span-9">
            <Reveal>
              <h1 className="max-w-4xl text-[clamp(2.5rem,6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
                {post.title}
              </h1>
              <p className="label mt-6 md:hidden">
                {date} · {readingTime(post.text)} {s("minRead")}
              </p>
            </Reveal>
            <div className="article mt-14 max-w-2xl">
              {Array.isArray(post.body) && <PostBody value={post.body} />}
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-b">
          <div className="container grid gap-10 py-20 md:grid-cols-12">
            <p className="label md:col-span-3">
              <span className="text-primary">(→)</span> {t("keepReading")}
            </p>
            <div className="md:col-span-9">
              <ul className="grid gap-6 sm:grid-cols-2">
                {more.slice(0, 2).map((p) => (
                  <li key={p.slug.current}>
                    <PostCard post={p} locale={locale} labels={{ minRead: s("minRead"), read: s("read") }} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
