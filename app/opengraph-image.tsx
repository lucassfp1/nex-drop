import { renderOgImage } from "@/lib/og-image";
import { ogAlt, ogSize } from "@/lib/og-meta";

export const alt = ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage();
}
