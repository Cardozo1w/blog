import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { excerpt, readingTime, type PostSummary } from "@/sanity/client";
import { PostCover } from "./post-cover";
import { Spotlight } from "./motion";
import { cn } from "@/utils/cn";

function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "es-mx" ? "es-MX" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

type Props = {
  post: PostSummary;
  locale: string;
  featured?: boolean;
  labels: { minRead: string; read: string; featured?: string };
};

export function PostCard({ post, locale, featured = false, labels }: Props) {
  const href = `/${post.slug.current}`; // slug already includes the locale prefix

  return (
    <Spotlight className="group h-full rounded-3xl border border-border bg-card transition-transform duration-500 hover:-translate-y-1">
      <Link
        href={href}
        className={cn(
          "flex h-full flex-col overflow-hidden rounded-3xl",
          featured && "lg:grid lg:grid-cols-[1.25fr_1fr]"
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden bg-muted",
            featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]" : "aspect-[16/10]"
          )}
        >
          <PostCover
            seed={post.slug.current}
            title={post.title}
            size={featured ? "lg" : "md"}
            className="absolute inset-0"
          />
          {featured && labels.featured && (
            <span className="absolute left-4 top-4 rounded-full bg-lime-400 px-3 py-1 text-xs font-bold text-black">
              {labels.featured}
            </span>
          )}
        </div>

        <div className={cn("flex flex-1 flex-col p-6", featured && "lg:p-10")}>
          <div className="mb-3 flex items-center gap-3 text-xs text-muted-foreground">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
            <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {readingTime(post.text)} {labels.minRead}
            </span>
          </div>

          <h3
            className={cn(
              "font-display font-bold tracking-tight text-balance transition-colors group-hover:text-primary",
              featured ? "text-3xl lg:text-4xl" : "text-xl"
            )}
          >
            {post.title}
          </h3>

          <p className={cn("mt-3 text-muted-foreground", featured ? "text-lg" : "line-clamp-3 text-sm")}>
            {excerpt(post.text, featured ? 220 : 140)}
          </p>

          <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-primary">
            <span className="relative">
              {labels.read}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300" />
          </span>
        </div>
      </Link>
    </Spotlight>
  );
}
