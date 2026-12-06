import type { Metadata } from "next";
import { OG_IMAGE, siteConfig } from "@/config/site";
import ContactUsPageClient from "./ContactUsPageClient";

const TITLE = "اتصل بنا | لغة البيت للخدمات المنزلية بالرياض";
const DESCRIPTION =
  "تواصل مع لغة البيت بالهاتف أو واتساب على 055 118 4634 لحجز معاينة فورية لكشف التسربات والعوازل وتمديد الغاز ومكافحة الحشرات في الرياض.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact-us" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/contact-us",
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

export default function ContactUsPage() {
  return <ContactUsPageClient />;
}
