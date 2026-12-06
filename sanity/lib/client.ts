import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "19umjbg2";
export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";
export const apiVersion = "2026-01-01";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

const builder = imageUrlBuilder(client);

// auto("format") serves WebP/AVIF instead of the original PNG and quality(75)
// keeps photos small (the raw PNGs were 0.3–2.4 MB each).
export function urlFor(source: unknown) {
  return builder
    .image(source as Parameters<typeof builder.image>[0])
    .auto("format")
    .quality(75);
}