import { ImageResponse } from "next/og";
import { getPost } from "@/sanity/client";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "edge";
export const alt = "Oscar Cardoso — blog";

// Same palette order as components/post-cover.tsx
const palettes = [
  ["#3396fb", "#0a5f99", "#0b2742", "#67e8f9"],
  ["#8b5cf6", "#4338ca", "#020617", "#e879f9"],
  ["#2dd4bf", "#0e7490", "#020617", "#bef264"],
  ["#fb923c", "#f43f5e", "#581c87", "#fde68a"],
  ["#1e293b", "#0f172a", "#000000", "#a3e635"],
];

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export default async function OgImage({ params }: { params: { locale: string; slug: string } }) {
  const post = await getPost(`${params.locale}/${params.slug}`).catch(() => null);
  const title = post?.title ?? "Oscar Cardoso";
  const [from, via, to, glow] = palettes[hash(params.slug) % palettes.length];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "white",
          backgroundImage: `radial-gradient(circle at 85% 10%, ${glow}88, transparent 45%), linear-gradient(135deg, ${from}, ${via} 50%, ${to})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 18,
              background: "rgba(255,255,255,0.18)",
              border: "1px solid rgba(255,255,255,0.35)",
              fontSize: 22,
            }}
          >
            OC
          </div>
          oscar.cardoso
        </div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 26, opacity: 0.8 }}>oscar-cardoso.com · Blog</div>
      </div>
    ),
    size
  );
}
