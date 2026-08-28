import type { BusinessConfig } from "@/types";

/**
 * Central business configuration.
 * Replace every [PLACEHOLDER] with real business data — nothing in the
 * components or logic needs to change when you do.
 */
export const BUSINESS: BusinessConfig = {
  name: "Chaat wala",
  phone: "+92 316 111 3501",
  whatsapp: "923161113501", // digits only, e.g. 923001234567
  address: "Chaat wala, Rainbow Center, New MA Jinnah Rd, Saddar, Karachi, Pakistan",
  mapsUrl: "https://www.google.com/maps/place/Chaat+wala/@24.8632762,67.0304045,20.25z/data=!4m10!1m2!2m1!1schat+wala+saddar!3m6!1s0x3eb33f1b95816149:0x93df40996d946ce4!8m2!3d24.8635409!4d67.0302694!15sChBjaGF0IHdhbGEgc2FkZGFyWhIiEGNoYXQgd2FsYSBzYWRkYXKSAQ1wYW5pcHVyaV9zaG9w4AEA!16s%2Fg%2F11h5n8kcn_?entry=ttu&g_ep=EgoyMDI2MDgyNS4wIKXMDSoASAFQAw%3D%3D",
  timezone: "Asia/Karachi",
  currency: "Rs.",
  instagramUrl: "[INSTAGRAM_URL]",
  facebookUrl: "[FACEBOOK_URL]",
  hours: [
    { day: "Monday", open: "16:00", close: "24:00" },
    { day: "Tuesday", open: "16:00", close: "24:00" },
    { day: "Wednesday", open: "16:00", close: "24:00" },
    { day: "Thursday", open: "16:00", close: "24:00" },
    { day: "Friday", open: "17:00", close: "24:00" },
    { day: "Saturday", open: "16:00", close: "01:00" },
    { day: "Sunday", open: "16:00", close: "24:00" },
  ],
};
