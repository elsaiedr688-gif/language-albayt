import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "شركة لغة البيت للخدمات المنزلية",
    short_name: "لغة البيت",
    description:
      "كشف تسربات المياه والمسابح بدون تكسير، عوازل مائية، تمديد غاز مركزي، مكافحة حشرات، وتنظيف خزانات في الرياض.",
    start_url: "/",
    display: "standalone",
    background_color: "#001233",
    theme_color: "#002b6b",
    dir: "rtl",
    lang: "ar",
    icons: [
      {
        src: "/Logo.webp",
        sizes: "512x512",
        type: "image/webp",
      },
    ],
  };
}