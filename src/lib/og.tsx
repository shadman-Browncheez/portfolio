import { ImageResponse } from "next/og";
import { cacheLife } from "next/cache";
import { profile } from "@/content/profile";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = `${profile.name}, ${profile.role.toLowerCase()} in Dhaka`;

/**
 * Loads a static font file from Google Fonts for the share
 * image. Returns null on failure so the image still renders with the default font.
 */
async function loadFont(family: string): Promise<ArrayBuffer | null> {
  "use cache";
  cacheLife("max");
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}`,
      { signal: AbortSignal.timeout(8000) },
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?\.ttf)\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function renderShareImage() {
  const [display, text] = await Promise.all([loadFont("Unbounded:wght@700"), loadFont("Figtree:wght@400")]);
  const fonts = [
    ...(display ? [{ name: "Display", data: display, weight: 700 as const, style: "normal" as const }] : []),
    ...(text ? [{ name: "Text", data: text, weight: 400 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(circle at 88% 12%, rgba(56,182,255,0.32), transparent 45%), radial-gradient(circle at 0% 100%, rgba(40,110,200,0.22), transparent 50%), #050a14",
          color: "#eef4ff",
          fontFamily: "Text",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#38b6ff",
              color: "#03101d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontFamily: "Display",
              fontWeight: 700,
            }}
          >
            {profile.initials}
          </div>
          <div style={{ fontSize: 28, color: "#a3b2cc" }}>sadabshadman.com</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Display",
              fontSize: 112,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1,
            }}
          >
            {profile.name}
          </div>
          <div style={{ marginTop: 30, fontSize: 38, color: "#eef4ff" }}>
            Full-stack web developer: React, Next.js, Node.js, NestJS
          </div>
          <div style={{ marginTop: 12, fontSize: 28, color: "#a3b2cc" }}>
            {profile.location}
          </div>
        </div>
      </div>
    ),
    // An empty list would leave the image without any font, so fall back to the built-in one.
    { ...ogSize, fonts: fonts.length ? fonts : undefined },
  );
}
