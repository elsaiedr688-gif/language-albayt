// Posts merged into a service page. The Sanity document stays, but its URL redirects
// (proxy.ts) and it is left out of the sitemap and the blog list. Keys are clean slugs.
export const MERGED_POSTS: Record<string, string> = {
  "شركه-كشف-خطوط-الحريق": "/our-services/كشف-خطوط-الحريق",
  "شركة-تمديد-غاز-مركزي-بالرياض": "/our-services/شركه-تمديد-غاز-مركزي",
};

const GAS_SERVICE = {
  href: "/our-services/شركه-تمديد-غاز-مركزي",
  label: "شركة تمديد غاز مركزي بالرياض",
};

// Posts that support a service page: the post shows a link to it after its content.
export const POST_SERVICE_LINKS: Record<string, { href: string; label: string }> = {
  "كشف-تسربات-خطوط-الحريق": {
    href: "/our-services/كشف-خطوط-الحريق",
    label: "خدمة كشف تسربات خطوط الحريق والفاير بالرياض",
  },
  "شركة-كشف-تسربات-الغاز-بالرياض": GAS_SERVICE,
  "كشف-و-صيانة-تسربات-الغاز": GAS_SERVICE,
  "شركه-تمديد-غاز-مركزي-للمطاعم": GAS_SERVICE,
};
