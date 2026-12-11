import { createClient, type SanityDocument } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

// The project id is public (it appears in every cdn.sanity.io image URL),
// so falling back to it keeps local dev working without a .env file.
export const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID || "4aa97ikj",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});

const builder = imageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export type PostSummary = {
  title: string;
  slug: { current: string };
  image?: SanityImageSource;
  publishedAt: string;
  _updatedAt?: string;
  text?: string;
};

const POSTS_QUERY = `*[_type == "post" && language == $language] | order(publishedAt desc){
  title,
  slug,
  image,
  publishedAt,
  _updatedAt,
  "text": pt::text(body)
}`;

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  ...,
  "text": pt::text(body)
}`;

const options = { next: { revalidate: 30 } };

export async function getPosts(language: string): Promise<PostSummary[]> {
  try {
    return await client.fetch<PostSummary[]>(POSTS_QUERY, { language }, options);
  } catch (error) {
    console.error("[sanity] getPosts failed", error);
    return [];
  }
}

export async function getPost(slug: string): Promise<SanityDocument | null> {
  return client.fetch<SanityDocument | null>(POST_QUERY, { slug }, options);
}

/** ~200 words per minute, never less than 1. */
export function readingTime(text?: string) {
  if (!text) return 1;
  return Math.max(1, Math.round(text.trim().split(/\s+/).length / 200));
}

export function excerpt(text?: string, max = 150) {
  if (!text) return "";
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? clean.slice(0, max).replace(/\s\S*$/, "") + "…" : clean;
}

/** Locales in which a post with this slug (without locale prefix) exists. */
export async function getPostLocales(slug: string, locales: readonly string[]): Promise<string[]> {
  try {
    const found = await client.fetch<string[]>(
      `*[_type == "post" && slug.current in $slugs].slug.current`,
      { slugs: locales.map((l) => `${l}/${slug}`) },
      options
    );
    return locales.filter((l) => found.includes(`${l}/${slug}`));
  } catch {
    return [];
  }
}
