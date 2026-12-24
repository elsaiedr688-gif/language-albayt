// One line per service area. Riyadh and Dammam share a number; Jazan has its own.
export const MAIN_LINE = {
  id: "main",
  area: "الرياض والدمام",
  display: "055 118 4634",
  compact: "0551184634",
  e164: "+966551184634",
  whatsapp: "966551184634",
};

export const JAZAN_LINE = {
  id: "jazan",
  area: "جازان",
  display: "053 676 4310",
  compact: "0536764310",
  e164: "+966536764310",
  whatsapp: "966536764310",
};

export const CONTACT_LINES = [MAIN_LINE, JAZAN_LINE];

export function lineForCity(city: string) {
  return city === JAZAN_LINE.area ? JAZAN_LINE : MAIN_LINE;
}

export function whatsappAccounts(
  message = "السلام عليكم، أريد الاستفسار عن خدمات لغة البيت"
) {
  return CONTACT_LINES.map((line) => ({
    id: line.id,
    title: `واتساب ${line.area}`,
    subtitle: line.compact,
    phone: line.whatsapp,
    href: `https://wa.me/${line.whatsapp}?text=${encodeURIComponent(message)}`,
  }));
}
