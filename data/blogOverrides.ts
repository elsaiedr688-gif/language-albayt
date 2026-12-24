import { SITE_URL } from "@/config/site";

const WATER = "/our-services/كشف-تسربات-المياه";
const TANK_WASHING = "/our-services/غسيل-خزانات-مع-التعقيم";
const PEST = "/our-services/شركه-مكافحه-الحشرات";
const DRAIN = "/our-services/شركه-تسليك-مجاري";
const WATERPROOFING = "/our-services/شركة-عوازل-مائيه";
const FIRE = "/our-services/كشف-خطوط-الحريق";
const POOL = "/our-services/كشف-تسريب-المسابح";
const GAS = "/our-services/شركه-تمديد-غاز-مركزي";
const ROOF = "/our-services/عزل-اسطح";
const TANK_INSULATION = "/our-services/عزل-خزانات-المياه";
const TANK_REPAIR = "/our-services/لحام-خزانات-فايبر-جلاس-وبلاستيك";

// Posts merged into a service page. The Sanity document stays, but its URL redirects
// (proxy.ts) and it is left out of the sitemap and every post list. Keys are clean slugs.
export const MERGED_POSTS: Record<string, string> = {
  "شركه-كشف-خطوط-الحريق": FIRE,
  "شركه-كشف-تسرب-المسابح": POOL,
  "شركة-تمديد-غاز-مركزي-بالرياض": GAS,

  "شركه-كشف-تسربات-المياه": WATER,
  "كشف-تسربات-المياه": WATER,
  "شركة-كشف-تسربات-المياه-بالرياض": WATER,
  "فني-كشف-تسربات-المياه": WATER,
  "كشف-التسريب-بدون-تكسير": WATER,

  "غسيل-خزانات-مع-التعقيم": TANK_WASHING,
  "شركة-غسيل-خزانات-مع-التعقيم": TANK_WASHING,
  "شركة-صيانة-و-تنظيف-خزانات": TANK_WASHING,

  "شركه-مكافحه-الحشرات-بالرياض": PEST,
  "شركه-مكافحه-القوارض-و-الحشرات": PEST,
  "شركة-رش-مبيدات-فى-السعودية": PEST,

  "تسليك-مجاري-بالضغط": DRAIN,
  "تسليك-المجاري-باحدث-الماكينات-و-الطرق": DRAIN,

  "شركة-عزل-مائي-بالرياض": WATERPROOFING,
  "شركة-عزل-مائي-بجازان": "/branches/شركه-عوازل-بجازان",
};

type PostOverride = {
  // Page heading; seoTitle is the <title> (falls back to "<title> | لغة البيت").
  title: string;
  seoTitle?: string;
  // The service page this post supports; each links to the other.
  service: { href: string; label: string };
};

const GAS_LINK = { href: GAS, label: "شركة تمديد غاز مركزي بالرياض" };
const POOL_LINK = { href: POOL, label: "شركة كشف تسربات المسابح بالرياض" };
const WATER_LINK = { href: WATER, label: "شركة كشف تسربات المياه بالرياض" };
const ROOF_LINK = { href: ROOF, label: "عزل الأسطح في الرياض وجازان والدمام" };
const WATERPROOFING_LINK = { href: WATERPROOFING, label: "خدمة العوازل المائية" };
const TANK_LINK = { href: TANK_WASHING, label: "خدمة غسيل الخزانات مع التعقيم" };

// Titles typed in Sanity carried phone numbers; these replace them on the site.
export const POST_OVERRIDES: Record<string, PostOverride> = {
  "كشف-تسربات-خطوط-الحريق": {
    title: "شركة كشف تسربات خطوط الحريق بالرياض",
    service: { href: FIRE, label: "خدمة كشف تسربات خطوط الحريق والفاير بالرياض" },
  },
  "شركة-كشف-تسربات-الغاز-بالرياض": {
    title: "شركة كشف تسربات الغاز بالرياض",
    seoTitle: "كشف تسربات الغاز بالرياض بأجهزة حديثة | لغة البيت",
    service: GAS_LINK,
  },
  "كشف-و-صيانة-تسربات-الغاز": {
    title: "رائحة غاز خفيفة قرب الموقد: متى تتحرك فوراً؟",
    seoTitle: "رائحة غاز في البيت: متى تتحرك فوراً؟ | لغة البيت",
    service: GAS_LINK,
  },
  "شركه-تمديد-غاز-مركزي-للمطاعم": {
    title: "تمديد غاز مركزي للمطاعم",
    seoTitle: "تمديد غاز مركزي للمطاعم والمطابخ التجارية | لغة البيت",
    service: GAS_LINK,
  },
  "صيانة-المسابح-و-كشف-تسريب": {
    title: "صيانة المسابح وكشف التسريب",
    seoTitle: "صيانة المسابح وكشف التسريب بدون تكسير | لغة البيت",
    service: POOL_LINK,
  },
  "تنظيف-و-تعقيم-المسابح": {
    title: "تنظيف وتعقيم المسابح",
    seoTitle: "تنظيف وتعقيم المسابح: الخطوات والمواعيد | لغة البيت",
    service: POOL_LINK,
  },
  "شركة-حل-ارتفاع-فاتوره-المياه-بالرياض": {
    title: "حل ارتفاع فاتورة المياه بالرياض",
    seoTitle: "حل ارتفاع فاتورة المياه بالرياض | لغة البيت",
    service: WATER_LINK,
  },
  "متى-تحتاج-لفحص-تسريب-مواسير-المياه": {
    title: "متى تحتاج لفحص تسريب مواسير المياه في عقارك؟",
    seoTitle: "متى تحتاج لفحص تسريب مواسير المياه؟ | لغة البيت",
    service: WATER_LINK,
  },
  "شركة-عزل-حرارى-للاسطح-و-الخزانات": {
    title: "العزل الحراري للأسطح والخزانات: لماذا يرهق السطح غير المعزول المكيفات؟",
    seoTitle: "العزل الحراري للأسطح والخزانات | لغة البيت",
    service: ROOF_LINK,
  },
  "شركة-عزل-فوم-بالرياض": {
    title: "شركة عزل فوم بالرياض",
    seoTitle: "شركة عزل فوم بالرياض | لغة البيت",
    service: ROOF_LINK,
  },
  "شركة-عزل-مائي-بالدمام": {
    title: "شركة عزل مائي بالدمام",
    seoTitle: "شركة عزل مائي بالدمام للأسطح والخزانات | لغة البيت",
    service: WATERPROOFING_LINK,
  },
  "شركة-عزل-مائي-بالقصيم": {
    title: "شركة عزل مائي بالقصيم",
    seoTitle: "شركة عزل مائي بالقصيم للأسطح والخزانات | لغة البيت",
    service: WATERPROOFING_LINK,
  },
  "غسيل-خزانات-مع-التعقيم-بالدمام": {
    title: "غسيل خزانات مع التعقيم بالدمام",
    seoTitle: "غسيل خزانات بالدمام مع التعقيم | لغة البيت",
    service: TANK_LINK,
  },
  "غسيل-خزانات-مع-التعقيم-بالقصيم": {
    title: "غسيل خزانات مع التعقيم بالقصيم",
    seoTitle: "غسيل خزانات بالقصيم مع التعقيم | لغة البيت",
    service: TANK_LINK,
  },
  "غسيل-خزانات-مع-التعقيم-بجازان": {
    title: "غسيل خزانات مع التعقيم بجازان",
    seoTitle: "غسيل خزانات بجازان مع التعقيم | لغة البيت",
    service: TANK_LINK,
  },
  "شركه-كشف-و-تسليك-مجاري": {
    title: "كشف وتسليك المجاري: كيف يتم الفحص والتسليك؟",
    seoTitle: "كشف وتسليك المجاري بدون تكسير | لغة البيت",
    service: { href: DRAIN, label: "شركة تسليك مجاري بالرياض" },
  },
};

// Posts edited in Sanity (title included) that support a page. Listed on that page
// only after their publish date; see getPostsForPage.
const FIRE_LINK = { href: FIRE, label: "كشف تسربات خطوط الحريق" };
export const POST_SERVICES: Record<string, PostOverride["service"]> = {
  "عداد-المياه-يدور-والمحابس-مغلقة": WATER_LINK,
  "الاعتراض-على-فاتورة-المياه-بسبب-تسرب": WATER_LINK,
  "تسرب-الحمام-للدور-السفلي": WATER_LINK,
  "تسريب-الخزان-الارضي": { href: TANK_INSULATION, label: "عزل خزانات المياه" },
  "تسرب-المياه-من-السقف-بعد-المطر": ROOF_LINK,
  "عزل-فوم-ام-رولات": ROOF_LINK,
  "الفرق-بين-تسليك-المجاري-بالضغط-والسوستة": {
    href: DRAIN,
    label: "شركة تسليك مجاري بالرياض",
  },
  "عزل-الاسطح-في-جازان": {
    href: "/branches/شركه-عوازل-بجازان",
    label: "شركة عوازل مائية بجازان",
  },
  "كم-ينقص-ماء-المسبح-يوميا": POOL_LINK,
  "اصلاح-شرخ-خزان-فايبر-جلاس": {
    href: TANK_REPAIR,
    label: "لحام خزانات الفايبر جلاس والبلاستيك",
  },
  "مضخة-الحريق-تشتغل-لوحدها": FIRE_LINK,
  "كشف-تسربات-خطوط-الحريق-بالدمام": FIRE_LINK,
  "فحص-خطوط-الحريق-في-المباني": FIRE_LINK,
  "فحص-خطوط-الغاز-المركزي": GAS_LINK,
  "انواع-مواسير-الغاز-المركزي": GAS_LINK,
  "شروط-تمديد-الغاز-المركزي-للمنازل": GAS_LINK,
  "اسعار-تمديد-الغاز-المركزي-بالرياض": GAS_LINK,
};

export function postsForService(serviceHref: string) {
  return Object.entries(POST_OVERRIDES)
    .filter(([, post]) => post.service.href === serviceHref)
    .map(([slug, post]) => ({ href: `/blog/${encodeURI(slug)}`, title: post.title }));
}

// Wording corrected on the site without editing the Sanity documents: a mistyped
// phone number, and "certified" claims the company has not provided proof for.
const TEXT_FIXES: [RegExp, string][] = [
  [/9660551184634/g, "0551184634"],
  [/تسربات الغاز0551184634/g, "تسربات الغاز"],
  [/ارتفاع الفاتورة 0551184634/g, "ارتفاع الفاتورة"],
  [/ ومعتمدة من شركة المياه الوطنية/g, ""],
  [/ المعتمدين من شركة المياه الوطنية/g, ""],
  [/فنيين معتمدين وتقارير رسمية/g, "فنيين متخصصين وتقارير فحص"],
  [/تقريرا معتمدا/g, "تقريرا فنيا"],
  [/تقرير معتمد/g, "تقرير فحص"],
  [/مفصلة ومعتمدة/g, "مفصلة"],
  [/تسليك مجاري معتمدة/g, "تسليك مجاري"],
  [/خدمة عزل معتمدة/g, "خدمة عزل"],
  [/ضمان رسمي معتمد/g, "ضمان"],
  [/ضمان معتمد ومكتوب/g, "ضمان مكتوب"],
  [/ضمانا معتمدا ومكتوبا/g, "ضمانا مكتوبا"],
  [/ضمان معتمدة?/g, "ضمان"],
  [/الضمان المعتمدة?/g, "الضمان"],
  [/ بنسبة 100%/g, ""],
];

const POST_TEXT_FIXES: Record<string, [RegExp, string][]> = {
  "غسيل-خزانات-مع-التعقيم-بجازان": [
    [/0551184634/g, "0536764310"],
    // Tank washing is sold without a warranty.
    [
      /مع تقديم ضمان شامل على جودة النظافة ونقاء المياه/g,
      "مع التأكد من نظافة الخزان ونقاء المياه",
    ],
    [/مياه نقية وضمان جودة/g, "مياه نقية وخدمة منظمة"],
  ],
};

export function normalizePostSlug(slug: string) {
  return decodeURIComponent(slug).replace(/^\/?المقالات\//, "").trim();
}

export function isMergedPost(post: { slug: string }) {
  return normalizePostSlug(post.slug) in MERGED_POSTS;
}

// Links to our own site become relative, and links to a merged post go straight to
// the page that replaced it.
function fixHref(href: string) {
  if (!href.startsWith(SITE_URL)) return href;
  let path: string;
  try {
    path = decodeURIComponent(href.slice(SITE_URL.length)) || "/";
  } catch {
    return href;
  }
  const slug = path.match(/^\/(?:blog|المقالات)\/(.+?)\/?$/)?.[1];
  return encodeURI((slug && MERGED_POSTS[slug]) || path);
}

export function applyPostOverrides<T extends { slug: string; title: string }>(post: T): T {
  const slug = normalizePostSlug(post.slug);
  const fixes = [...TEXT_FIXES, ...(POST_TEXT_FIXES[slug] ?? [])];

  const walk = (value: unknown, key?: string): unknown => {
    if (typeof value === "string") {
      if (key === "slug" || key === "_id" || key === "_ref" || key === "_key") return value;
      if (key === "href") return fixHref(value);
      return fixes.reduce((text, [from, to]) => text.replace(from, to), value);
    }
    if (Array.isArray(value)) return value.map((item) => walk(item));
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v, k)]));
    }
    return value;
  };

  const fixed = walk(post) as T;
  const override = POST_OVERRIDES[slug];
  return override
    ? {
        ...fixed,
        title: override.title,
        seoTitle: override.seoTitle ?? `${override.title} | لغة البيت`,
      }
    : fixed;
}
