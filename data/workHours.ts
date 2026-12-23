// Single source for opening hours: visible text and structured data must agree.
export const WORK_HOURS = "24 ساعة، طوال أيام الأسبوع";

// 00:00-23:59 is how Google expects "open all day" to be written.
export const OPENING_HOURS_JSON_LD = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  opens: "00:00",
  closes: "23:59",
};
