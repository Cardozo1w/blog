import Link from "next/link";
import { excerpt, readingTime, type PostSummary } from "@/sanity/client";
import { SpaceCover } from "./space-cover";

function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "es-mx" ? "es-MX" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function PostCard({
  post,
  locale,
  labels,
}: {
  post: PostSummary;
  locale: string;
  labels: { minRead: string; read: string };
}) {
  return (
    // slug.current already includes the locale prefix
    <Link
      href={`/${post.slug.current}`}
      className="group flex h-full flex-col border bg-card transition-colors duration-300 hover:border-foreground/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b">
        <SpaceCover
          seed={post.slug.current}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="label">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time> · {readingTime(post.text)}{" "}
          {labels.minRead}
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{excerpt(post.text, 160)}</p>
        <span className="label mt-auto pt-6 text-foreground">
          <span className="link-draw">{labels.read}</span> →
        </span>
      </div>
    </Link>
  );
}
