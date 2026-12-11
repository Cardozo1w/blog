import { ImageResponse } from "next/og";
import { getPost } from "@/sanity/client";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "edge";
export const alt = "Oscar Cardoso — blog";

/** Minimal share card: paper, ink, one electric-blue accent. */
export default async function OgImage({ params }: { params: { locale: string; slug: string } }) {
  const post = await getPost(`${params.locale}/${params.slug}`).catch(() => null);
  const title = post?.title ?? "Oscar Cardoso";
  const blue = "#1f4bff";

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
          background: "#f3f2ee",
          color: "#0f0f0f",
          backgroundImage: "radial-gradient(rgba(15,15,15,0.16) 1.5px, transparent 1.5px)",
          backgroundSize: "44px 44px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: 3 }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: blue }} />
          OSCAR CARDOSO — BLOG
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3, maxWidth: 1040 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 2 }}>
          <span>OSCAR-CARDOSO.COM</span>
          <span style={{ color: blue }}>↗</span>
        </div>
      </div>
    ),
    size
  );
}
