import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { getPost, getPosts, readingTime, excerpt, urlFor } from "@/sanity/client";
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
  const image = post.image ? urlFor(post.image).width(1200).height(630).url() : undefined;
  return {
    title: `${post.title} | Oscar Cardoso`,
    description,
    openGraph: {
      title: post.title,
      description,
      type: "article",
      publishedTime: post.publishedAt,
      images: image ? [{ url: image, width: 1200, height: 630 }] : undefined,
    },
    twitter: { card: "summary_large_image", title: post.title, description },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  const t = await getTranslations("Post");
  const tb = await getTranslations("Blog");

  const post = await getPost(`${locale}/${slug}`);

  // e.g. after switching language on a post that isn't translated yet
  if (!post) {
    redirect({ href: "/#posts", locale });
    return null;
  }

  const imageUrl = post.image ? urlFor(post.image).width(1600).height(900).url() : null;
  const date = new Intl.DateTimeFormat(locale === "es-mx" ? "es-MX" : "en-US", {
    dateStyle: "long",
  }).format(new Date(post.publishedAt));

  const more = (await getPosts(locale)).filter((p) => p.slug.current !== post.slug.current).slice(0, 2);

  return (
    <div className="min-h-screen">
      <ReadingProgress />

      <header className="relative isolate overflow-hidden pb-12 pt-32 sm:pt-40">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="bg-grid mask-fade-y absolute inset-0" />
          <div className="animate-aurora absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-drop-500/25 blur-[110px]" />
          <div className="animate-aurora-slow absolute right-0 top-0 h-72 w-72 rounded-full bg-lime-400/20 blur-[110px]" />
        </div>
        <div className="container max-w-3xl">
          <Reveal>
            <Link
              href="/#posts"
              className="group mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              {t("backToPosts")}
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Image
                src="/avatar.webp"
                alt="Oscar Cardoso"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover"
              />
              <span className="font-semibold text-foreground">Oscar Cardoso</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              <time dateTime={post.publishedAt}>{date}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {readingTime(post.text)} {tb("minRead")}
            </span>
          </Reveal>
        </div>
      </header>

      {imageUrl && (
        <Reveal delay={0.15} className="container max-w-5xl">
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-border shadow-2xl">
            <Image src={imageUrl} alt={post.title} fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
          </div>
        </Reveal>
      )}

      <main className="container max-w-3xl py-16">
        <article className="article">{Array.isArray(post.body) && <PostBody value={post.body} />}</article>

        <div className="mt-16 flex items-center gap-5 rounded-3xl border border-border bg-muted/40 p-6">
          <Image
            src="/avatar.webp"
            alt="Oscar Cardoso"
            width={64}
            height={64}
            className="h-16 w-16 rounded-2xl object-cover"
          />
          <div>
            <p className="font-display text-lg font-bold">Oscar Cardoso</p>
            <p className="text-sm text-muted-foreground">{t("authorBio")}</p>
          </div>
        </div>
      </main>

      {more.length > 0 && (
        <section className="container max-w-5xl pb-24">
          <h2 className="mb-8 font-display text-3xl font-bold tracking-tight">{t("keepReading")}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {more.map((p) => (
              <PostCard
                key={p.slug.current}
                post={p}
                locale={locale}
                labels={{ minRead: tb("minRead"), read: tb("read") }}
              />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
