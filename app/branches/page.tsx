import type { Metadata } from "next";
import { OG_IMAGE, siteConfig } from "@/config/site";
import BranchesPageClient from "./BranchesPageClient";

const TITLE = "فروع لغة البيت | خدماتنا في الرياض وجازان";
const DESCRIPTION =
  "فروع شركة لغة البيت في الرياض وجازان: كشف تسربات المياه، عوازل مائية وتسليك مجاري بأجهزة إلكترونية حديثة مع ضمان معتمد وخدمة سريعة.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/branches" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/branches",
    siteName: siteConfig.brandName,
    locale: "ar_SA",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function BranchesPage() {
  return <BranchesPageClient />;
}
