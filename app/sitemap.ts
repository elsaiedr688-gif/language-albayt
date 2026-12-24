import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { SITE_URL } from "@/data/services";
import { getAllTeamSlugs } from "@/data/team";
import { MERGED_POSTS } from "@/data/blogOverrides";

const SERVICE_SLUGS = [
  "كشف-تسريب-المسابح",
  "كشف-تسربات-المياه",
  "كشف-خطوط-الحريق",
  "شركه-تمديد-غاز-مركزي",
  "شركة-عوازل-مائيه",
  "شركه-مكافحه-الحشرات",
  "غسيل-خزانات-مع-التعقيم",
  "شركه-تسليك-مجاري",
  "نقل-اثاث-مع-التخزين",
  "تنسيق-حدائق",
  "تركيب-جبس",
  "لحام-خزانات-فايبر-جلاس-وبلاستيك",
  "تنظيف-افران-الغاز",
  "عزل-مواسير-المياه-من-الشمس",
];

const BRANCH_SLUGS = [
  "كشف-تسربات-بجازان",
  "شركه-عوازل-بجازان",
  "شركه-تسليك-بجازان",
];

type SanityPostItem = {
  slug: string;
  updatedAt?: string;
};

function normalizeSlug(slug: string) {
  return decodeURIComponent(slug).replace(/^\/?المقالات\//, "").trim();
}

async function getSanityBlogPosts(): Promise<SanityPostItem[]> {
  const query = `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))] | order(publishedAt desc){
    "slug": slug.current,
    "updatedAt": coalesce(_updatedAt, publishedAt, _createdAt)
  }`;

  try {
    const posts = await client.fetch<SanityPostItem[]>(query);
    return Array.isArray(posts) ? posts : [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_SLUGS.map((slug) => ({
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
    .filter((post) => !(normalizeSlug(post.slug) in MERGED_POSTS))
    .map((post) => ({
      url: `${baseUrl}/blog/${encodeURI(normalizeSlug(post.slug))}`,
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