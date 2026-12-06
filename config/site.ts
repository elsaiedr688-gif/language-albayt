export interface ServiceItem {
  id: string;
  shortTitle: string;
  title: string;
  summary: string;
  highlight: string;
  whatsappMessage: string;
}

// Canonical site origin. Must match the primary domain set in Vercel (www.language-albayt.com),
// otherwise canonicals/sitemap point at a redirecting URL.
export const SITE_URL = "https://www.language-albayt.com";

// Default share image. Pages that set their own `openGraph` replace the layout's
// entirely, so they must include this explicitly.
export const OG_IMAGE = {
  url: "/images/logo.png",
  width: 1536,
  height: 1024,
  alt: "لغة البيت",
};

export const siteConfig = {
  brandName: "لغة البيت",
  city: "الرياض",
  logoPath: "/images/logo.png",
  heroVideoPath: "/hero.mp4",
  contact: {
    phoneDisplay: "055 118 4634",
    phoneRaw: "+966551184634",
    whatsappNumber: "966551184634",
  },
  seo: {
    title: "لغة البيت للخدمات المنزلية بالرياض | كشف تسربات بدون تكسير مع الضمان",
    description:
      "لغة البيت بالرياض: كشف تسربات المياه والمسابح بدون تكسير بأجهزة إلكترونية، عوازل مائية، تمديد غاز مركزي، مكافحة حشرات وتسليك مجاري مع الضمان.",
  },
  navLinks: [
    { label: "الرئيسية", href: "#hero" },
    { label: "المزايا", href: "#benefits" },
    { label: "آلية العمل", href: "#how-it-works" },
    { label: "الخدمات", href: "#services" },
    { label: "الأسئلة الشائعة", href: "#faq" },
  ],
  hero: {
    badge: "الرياض · خدمة فورية بأجهزة كشف إلكترونية",
    headlineLine1: "صيانة وحماية منزلك بالرياض",
    headlineLine2: "بأجهزة إلكترونية وبدون تكسير",
    subheadline:
      "منظومة لغة البيت تجمع 11 خدمة منزلية متخصصة من كشف تسربات المياه والمسابح حتى العوازل ونقل الأثاث بضمان فوري وموثّق.",
    primaryCtaLabel: "احجز فحصك الفوري عبر واتساب",
    proofPoints: [
      "كشف إلكتروني بدون تكسير",
      "ضمان معتمد على الإصلاح الفوري",
      "11 خدمة منزلية متخصصة بالرياض",
    ],
  },
  services: [
    {
      id: "water-leaks",
      shortTitle: "كشف تسربات المياه",
      title: "كشف تسربات المياه بدون تكسير",
      summary:
        "كشف دقيق بأحدث الأجهزة الإلكترونية الحديثة وبدون تكسير مع الضمان على الإصلاح الفوري.",
      highlight: "أجهزة إلكترونية · ضمان إصلاح فوري",
      whatsappMessage:
        "السلام عليكم، أرغب في حجز فحص كشف تسربات المياه بدون تكسير بالرياض.",
    },
    {
      id: "pool-leaks",
      shortTitle: "تسريب المسابح",
      title: "كشف تسريب المسابح إلكترونياً",
      summary:
        "فحص شامل لهيكل وتمديدات المسابح بأفضل الأجهزة الإلكترونية وبدون تكسير.",
      highlight: "فحص دقيق بدون تكسير",
      whatsappMessage:
        "السلام عليكم، أرغب في طلب خدمة كشف تسريب المسابح بالرياض.",
    },
    {
      id: "fire-lines",
      shortTitle: "خطوط الحريق",
      title: "كشف تمديدات خطوط الحريق",
      summary:
        "فحص جميع تمديدات خطوط الحريق بأحدث الأجهزة الإلكترونية الحديثة بدون تكسير مع الضمان.",
      highlight: "ضمان معتمد على الإصلاح",
      whatsappMessage:
        "السلام عليكم، أرغب في فحص تمديدات خطوط الحريق بالرياض.",
    },
    {
      id: "central-gas",
      shortTitle: "تمديد غاز مركزي",
      title: "تمديدات الغاز المركزي",
      summary:
        "تنفيذ وصيانة تمديدات الغاز المركزي بأعلى معايير الأمان وبأسعار تنافسية مميزة.",
      highlight: "أمان هندسي · أسعار منافسة",
      whatsappMessage:
        "السلام عليكم، أرغب في الاستفسار عن خدمة تمديد الغاز المركزي بالرياض.",
    },
    {
      id: "waterproofing",
      shortTitle: "عوازل مائية",
      title: "العوازل المائية للأسطح والخزانات",
      summary:
        "الحل النهائي لمشكلة تسرب مياه الأمطار والرطوبة في الشتاء بأسلوب سهل وبسيط وفعّال.",
      highlight: "حماية كاملة من الأمطار والرطوبة",
      whatsappMessage:
        "السلام عليكم، أرغب في طلب خدمة العوازل المائية بالرياض.",
    },
    {
      id: "pest-control",
      shortTitle: "مكافحة الحشرات",
      title: "مكافحة الحشرات مع الضمان",
      summary:
        "التخلص النهائي من جميع أنواع الحشرات مع الضمان وبأفضل أنواع المبيدات الفعالة والمصرّح بها.",
      highlight: "مبيدات مصرّح بها · ضمان شامل",
      whatsappMessage:
        "السلام عليكم، أرغب في حجز خدمة مكافحة الحشرات مع الضمان بالرياض.",
    },
    {
      id: "tank-cleaning",
      shortTitle: "غسيل خزانات",
      title: "غسيل خزانات مع التعقيم",
      summary:
        "تنظيف الخزانات وفق خطوات أساسية مدروسة وآمنة بعيداً عن التلوث مع التعقيم الشامل.",
      highlight: "تعقيم مدروس وآمن",
      whatsappMessage:
        "السلام عليكم، أرغب في حجز خدمة غسيل وتعقيم الخزانات بالرياض.",
    },
    {
      id: "drain-cleaning",
      shortTitle: "تسليك مجاري",
      title: "تسليك المجاري بالضغط",
      summary:
        "تخصص كامل في تسليك المجاري بالضغط العالي مع التنظيف الشامل للشبكة.",
      highlight: "تسليك بالضغط وتنظيف شامل",
      whatsappMessage:
        "السلام عليكم، أرغب في طلب خدمة تسليك المجاري بالضغط بالرياض.",
    },
    {
      id: "furniture-moving",
      shortTitle: "نقل وتخزين أثاث",
      title: "نقل أثاث مع التخزين بالرياض",
      summary:
        "نقل الأثاث في الرياض مع أفضل المستودعات المستقلة لكل عميل لحفظ وتخزين الأثاث.",
      highlight: "مستودعات مستقلة لكل عميل",
      whatsappMessage:
        "السلام عليكم، أرغب في حجز خدمة نقل أو تخزين الأثاث بالرياض.",
    },
    {
      id: "landscaping",
      shortTitle: "تنسيق حدائق",
      title: "تنسيق وصيانة الحدائق بالرياض",
      summary:
        "تصميم وتنفيذ جميع أنواع الحدائق بمختلف المساحات مع خطط الصيانة المستمرة.",
      highlight: "تنفيذ وصيانة لجميع المساحات",
      whatsappMessage:
        "السلام عليكم، أرغب في الاستفسار عن خدمة تنسيق الحدائق بالرياض.",
    },
    {
      id: "gypsum-board",
      shortTitle: "تركيب جبس بورد",
      title: "تركيب جبس بورد وديكورات الجبس",
      summary:
        "تركيب جبس بورد بالرياض وكافة أنواع الجبس بأحدث الديكورات المختارة في التنفيذ.",
      highlight: "ديكورات حديثة وتنفيذ متقن",
      whatsappMessage:
        "السلام عليكم، أرغب في الاستفسار عن خدمة تركيب الجبس بورد بالرياض.",
    },
  ] satisfies ServiceItem[],
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}