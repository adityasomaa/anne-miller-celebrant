import type { Ceremony, Slot } from "./shop";

// Anne's ceremony calendar. Placeholder until her real diary is connected: one ceremony in the
// morning and one in the afternoon per date.
export const schedule = {
  timeZone: "Australia/Perth",
  offset: "+08:00", // Western Australia has no daylight saving
  legalNoticeDays: 31, // the NOIM must be lodged at least one month before a legal marriage
  otherNoticeDays: 7,
  maxDaysAhead: 730, // couples book one to two years ahead
  closedDates: [] as string[], // e.g. "2026-12-25"
};

export const SLOTS: Slot[] = ["morning", "afternoon"];

/** One held ceremony. */
export type Entry = { date: string; slot: Slot };

const DAY_MS = 86_400_000;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

const noon = (date: string) => new Date(`${date}T12:00:00${schedule.offset}`);

export function today(now = new Date()) {
  return now.toLocaleDateString("en-CA", { timeZone: schedule.timeZone });
}

export function addDays(date: string, days: number) {
  return new Date(noon(date).getTime() + days * DAY_MS).toLocaleDateString("en-CA", { timeZone: schedule.timeZone });
}

export function describeDate(date: string) {
  return noon(date).toLocaleDateString("en-GB", { timeZone: schedule.timeZone, weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

const weekday = (date: string) => noon(date).getUTCDay();

export const noticeDays = (c: Ceremony) => (c.legal ? schedule.legalNoticeDays : schedule.otherNoticeDays);

/** Why a ceremony can't be requested on a date at all, or null when it can. */
export function dateProblem(c: Ceremony, date: string, now = new Date()) {
  if (!isDate(date)) return "That isn't a valid date.";
  const first = addDays(today(now), noticeDays(c));
  if (date < first)
    return c.legal
      ? "A legal marriage needs the Notice of Intended Marriage lodged at least one month before. Anne can explain the options for marrying sooner."
      : `This needs at least ${schedule.otherNoticeDays} days' notice.`;
  if (date > addDays(today(now), schedule.maxDaysAhead)) return "That is more than two years ahead. Anne can pencil it in by phone or email.";
  if (schedule.closedDates.includes(date)) return "Anne isn't available that day.";
  if (c.days && !c.days.includes(weekday(date))) return `${c.name} runs ${c.days.map((d) => WEEKDAYS[d]).join(", ")} only.`;
  return null;
}

/** Parts of the day still free on a date. */
export function freeSlots(date: string, entries: Entry[]) {
  const taken = new Set(entries.filter((e) => e.date === date).map((e) => e.slot));
  return SLOTS.filter((s) => !taken.has(s));
}
