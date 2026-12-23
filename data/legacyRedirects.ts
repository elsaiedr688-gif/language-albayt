// Pages from the previous version of the site that no longer exist under the same
// slug, mapped to their closest live page. Used by proxy.ts; keys are decoded paths
// without a trailing slash. Point every key straight at its final page (no chains).
const WATER_LEAK = "/our-services/كشف-تسربات-المياه";
const WATER_BILL = "/blog/شركة-حل-ارتفاع-فاتوره-المياه-بالرياض";
const WATERPROOFING = "/our-services/شركة-عوازل-مائيه";
const DRAIN = "/our-services/شركه-تسليك-مجاري";
const PEST = "/our-services/شركه-مكافحه-الحشرات";

export const LEGACY_REDIRECTS: Record<string, string> = {
  "/المقالات/افضل-شركة-كشف-تسربات-المياه-بالرياض": WATER_LEAK,
  "/المقالات/افضل-شركه-كشف-تسربات-المياه-بالرياض": WATER_LEAK,
  "/المقالات/جهاز-كشف-تسريبات-المياه": WATER_LEAK,
  "/المقالات/حل-اسباب-ارتفاع-فاتوره-المياه": WATER_BILL,
  "/المقالات/10-نصائح-بعد-إصلاح-التسرب-لخفض-فاتورة-المياه-وحماية-المنزل-من-الرطوبة": WATER_BILL,
  "/المقالات/10-نصائح-بعد-إصلاح-التسرب-لخفض-فاتورة-المياه-وحماية-المنزل-من-الرطوبة-1": WATER_BILL,
  "/المقالات/10-نصائح-بعد-إصلاح-التسرب-لخفض-فاتورة-المياه-وحماية-المنزل-من-الرطوبة-2": WATER_BILL,

  "/المقالات/شركة-عزل-اسطح-بالرياض": WATERPROOFING,
  "/المقالات/شركة-عزل-اسطح-بالرياض-نسخ": WATERPROOFING,
  "/المقالات/شركه-عزل-اسطح": WATERPROOFING,
  "/المقالات/شركه-عزل-بالرياض-1": WATERPROOFING,
  "/المقالات/شركه-عزل-خزانات": WATERPROOFING,
  "/المقالات/شركه-عزل-فوم": "/blog/شركة-عزل-فوم-بالرياض",

  "/المقالات/شركة-تنظيف-خزانات-بالرياض": "/our-services/غسيل-خزانات-مع-التعقيم",

  "/المقالات/تسليك-صرف-صحي": DRAIN,
  "/المقالات/شركه-تسليك-الصرف": DRAIN,
  "/المقالات/شركه-تسليك-مجاري-بالرياض": DRAIN,

  "/المقالات/شركه-مكافحه-الصراصير": PEST,
  "/المقالات/شركه-مكافحه-الفئران-بالرياض": PEST,
  "/المقالات/شركه-مكافحه-النمل": PEST,

  "/الفريق": "/team",
  "/the-team": "/team",
  "/the-team/مندوب-شمال-الرياض": "/team/مندوب-شمال-الرياض",
  "/the-team/مندوب-شرق-الرياض": "/team/مندوب-شرق-الرياض",
  "/the-team/مندوب-غرب-الرياض": "/team/مندوب-غرب-الرياض",
  "/the-team/مندوب-جنوب-الرياض": "/team/مندوب-جنوب-الرياض",
  "/the-team/مندوب-خارج-الرياض": "/team/مندوب-خارج-الرياض",

  "/مرحبا-بك-في-شركة-لغة-البيت": "/",
  "/معرض-اعمال-شركة-لغة-البيت": "/our-services",
};
