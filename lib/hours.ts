import type { BusinessConfig } from "@/types";

export interface HoursStatus {
  open: boolean;
  closingSoon: boolean;
  todayName: string | null;
}

const ORDERED_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function parseHM(str: string): number {
  const [h, m] = str.split(":").map(Number);
  return h * 60 + m;
}

/** Current time in the business's timezone, as a Date usable for local getHours/getMinutes/getDay. */
export function getBusinessNow(timezone: string): Date {
  return new Date(new Date().toLocaleString("en-US", { timeZone: timezone }));
}

export function computeStatus(business: BusinessConfig): HoursStatus {
  const now = getBusinessNow(business.timezone);
  const dayIdx = now.getDay(); // 0 Sun ... 6 Sat
  const todayName = ORDERED_DAYS[dayIdx];
  const todayHours = business.hours.find((h) => h.day === todayName);

  if (!todayHours) {
    return { open: false, closingSoon: false, todayName: null };
  }

  const nowMin = now.getHours() * 60 + now.getMinutes();
  const openMin = parseHM(todayHours.open);
  let closeMin = parseHM(todayHours.close);
  if (closeMin <= openMin) closeMin += 24 * 60; // crosses midnight

  const isOpen = nowMin >= openMin && nowMin < closeMin;
  const closingSoon = isOpen && closeMin - nowMin <= 30;

  return { open: isOpen, closingSoon, todayName };
}

export function to12h(hm: string): string {
  const [rawHour, m] = hm.split(":").map(Number);
  const h = rawHour === 24 ? 0 : rawHour;
  const ampm = h >= 12 ? "PM" : "AM";
  let h12 = h % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}
