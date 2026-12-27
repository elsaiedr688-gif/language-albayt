import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { connection } from "next/server";
import { client } from "@/sanity/lib/client";
import { SITE_URL, getAllServiceSlugs } from "@/data/services";
import { getAllTeamSlugs } from "@/data/team";
import { isMergedPost, normalizePostSlug } from "@/data/blogOverrides";
import { LIVE_POST, POST_UPDATED_AT, nowParam } from "@/data/posts";

const BRANCH_SLUGS = [
  "كشف-تسربات-بجازان",
  "شركه-عوازل-بجازان",
  "شركه-تسليك-بجازان",
];

type SanityPostItem = {
  slug: string;
  updatedAt?: string;
};

async function getSanityBlogPosts(): Promise<SanityPostItem[]> {
  "use cache";
  cacheLife("hours");

  const query = `*[${LIVE_POST}] | order(publishedAt desc){
    "slug": slug.current,
    "updatedAt": ${POST_UPDATED_AT}
  }`;

  try {
    const posts = await client.fetch<SanityPostItem[]>(query, { now: nowParam() });
    return Array.isArray(posts) ? posts : [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Render per request: the prerendered file was never refreshed in production, so
  // scheduled posts stayed out of it. The Sanity query itself is still cached.
  await connection();

  const baseUrl = SITE_URL.replace(/\/$/, "");
  // No lastModified on static pages: their real edit date is unknown here, and Google
  // ignores the field once it sees dates that change on every request.

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/our-services`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/team`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/branches`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about-us`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact-us`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = getAllServiceSlugs().map((slug) => ({
    url: `${baseUrl}/our-services/${encodeURI(slug)}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const teamRoutes: MetadataRoute.Sitemap = getAllTeamSlugs().map((slug) => ({
    url: `${baseUrl}/team/${encodeURI(slug)}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const branchRoutes: MetadataRoute.Sitemap = BRANCH_SLUGS.map((slug) => ({
    url: `${baseUrl}/branches/${encodeURI(slug)}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const posts = await getSanityBlogPosts();
  const blogRoutes: MetadataRoute.Sitemap = posts
    .filter((post) => !isMergedPost(post))
    .map((post) => ({
      url: `${baseUrl}/blog/${encodeURI(normalizePostSlug(post.slug))}`,
      lastModified: post.updatedAt ? new Date(post.updatedAt) : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...teamRoutes,
    ...branchRoutes,
    ...blogRoutes,
  ];
}