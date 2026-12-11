import Link from "next/link";
import { excerpt, readingTime, type PostSummary } from "@/sanity/client";

function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "es-mx" ? "es-MX" : "en-US", {
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

/** Posts as a typographic index — no cards, no thumbnails. */
export function PostList({
  posts,
  locale,
  minRead,
  showExcerpt = true,
}: {
  posts: PostSummary[];
  locale: string;
  minRead: string;
  showExcerpt?: boolean;
}) {
  return (
    <ul className="border-b">
      {posts.map((post) => (
        <li key={post.slug.current} className="border-t">
          {/* slug.current already includes the locale prefix */}
          <Link href={`/${post.slug.current}`} className="group grid gap-x-6 gap-y-2 py-8 sm:grid-cols-12">
            <span className="label pt-2 sm:col-span-2">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
            </span>
            <div className="sm:col-span-8">
              <h3 className="text-2xl font-medium tracking-tight transition-colors duration-300 group-hover:text-primary sm:text-[2rem] sm:leading-[1.15]">
                <span className="link-draw">{post.title}</span>
              </h3>
              {showExcerpt && (
                <p className="mt-3 line-clamp-2 max-w-2xl text-muted-foreground">{excerpt(post.text, 170)}</p>
              )}
            </div>
            <span className="label flex items-start justify-between pt-2 sm:col-span-2 sm:justify-end sm:gap-3">
              <span>
                {readingTime(post.text)} {minRead}
              </span>
              <span className="text-base leading-none transition-colors group-hover:text-primary">↗</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
