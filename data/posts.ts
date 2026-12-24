import { cacheLife } from "next/cache";
import { client } from "@/sanity/lib/client";
import {
  POST_SERVICES,
  isMergedPost,
  normalizePostSlug,
  postsForService,
} from "@/data/blogOverrides";

// GROQ filter for posts whose publish date has arrived. A post published in Sanity
// with a future date stays hidden until then. Pass `now: nowParam()` with the query.
export const LIVE_POST =
  '_type == "post" && defined(slug.current) && !(_id in path("drafts.**")) && (!defined(publishedAt) || dateTime(publishedAt) <= dateTime($now))';

// The edit date, or the publish date for posts written ahead of time.
export const POST_UPDATED_AT =
  "select(defined(publishedAt) && dateTime(publishedAt) > dateTime(_updatedAt) => publishedAt, _updatedAt)";

// Call only inside "use cache" functions; the cache lifetime decides how soon a
// scheduled post appears.
export const nowParam = () => new Date().toISOString();

// Posts that support a service or branch page: the fixed list plus scheduled posts
// that are already live.
export async function getPostsForPage(pageHref: string) {
  "use cache";
  cacheLife("hours");

  const fixed = postsForService(pageHref);
  const slugs = Object.keys(POST_SERVICES).filter(
    (slug) => POST_SERVICES[slug].href === pageHref
  );
  if (slugs.length === 0) return fixed;

  const live: { slug: string; title: string }[] = await client.fetch(
    `*[${LIVE_POST} && slug.current in $slugs] | order(publishedAt desc){ title, "slug": slug.current }`,
    { slugs, now: nowParam() }
  );
  return [
    ...live
      .filter((post) => !isMergedPost(post))
      .map((post) => ({
        href: `/blog/${encodeURI(normalizePostSlug(post.slug))}`,
        title: post.title,
      })),
    ...fixed,
  ];
}
