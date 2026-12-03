import type { Metadata } from "next";
import { ogAlt, ogSize } from "@/lib/og-meta";
import { siteConfig, siteUrl } from "@/lib/site";

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
};

// Sem "image", usa a imagem gerada por app/opengraph-image.tsx e app/twitter-image.tsx.
// Precisa ser explícito: quando uma página define openGraph, o Next não herda a imagem da raiz.
const defaultOgImage = { url: "/opengraph-image", ...ogSize, alt: ogAlt, type: "image/png" };
const defaultTwitterImage = { url: "/twitter-image", ...ogSize, alt: ogAlt, type: "image/png" };

export function createMetadata({ title, description, path, image, noIndex }: MetadataInput): Metadata {
  const canonical = `${siteUrl}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: "pt_BR",
      type: "website",
      images: [image ? { url: image, alt: `${title} — ${siteConfig.name}` } : defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image ?? defaultTwitterImage],
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}
