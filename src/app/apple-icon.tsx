import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f4b942",
          color: "#1a1406",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -4,
        }}
      >
        {profile.initials}
      </div>
    ),
    size,
  );
}
