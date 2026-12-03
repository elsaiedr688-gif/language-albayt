import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { client, urlFor } from "@/sanity/lib/client";
import LatestPostsSlider, {
  type SliderPost,
} from "@/components/LatestPostsSlider";

type SanityPostRow = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  mainImage?: {
    asset?: { _ref?: string };
    alt?: string;
  };
};

function normalizeSlug(slug: string) {
  return decodeURIComponent(slug).replace(/^\/?المقالات\//, "").trim();
}

async function getLatestSevenPosts(): Promise<SliderPost[]> {
  "use cache";
  // Cached so the home page is fully static (no per-request render). New posts show up within ~1h.
  cacheLife("hours");

  const query = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...7]{
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    mainImage
  }`;

  const rows: SanityPostRow[] = await client.fetch(query);

  return rows.map((row) => ({
    _id: row._id,
    title: row.title,
    slug: normalizeSlug(row.slug),
    excerpt: row.excerpt,
    publishedAt: row.publishedAt,
    imageUrl: row.mainImage?.asset
      ? urlFor(row.mainImage).width(720).height(450).url()
      : "/Logo.webp",
    imageAlt: row.mainImage?.alt || row.title,
  }));
}

async function HomeBlogLoader() {
  const posts = await getLatestSevenPosts();
  if (posts.length === 0) return null;
  return <LatestPostsSlider posts={posts} />;
}

export default function HomeBlogSection() {
  return (
    <Suspense fallback={null}>
      <HomeBlogLoader />
    </Suspense>
  );
}