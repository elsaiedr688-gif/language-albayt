import type { Metadata } from "next";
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
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function BranchesPage() {
  return <BranchesPageClient />;
}
