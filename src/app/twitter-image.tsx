import { ogAlt, ogSize, renderShareImage } from "@/lib/og";

export const alt = ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderShareImage();
}
