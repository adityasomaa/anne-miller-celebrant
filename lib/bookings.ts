import { randomBytes } from "node:crypto";
import { list, put } from "@vercel/blob";
import { addDays, dateProblem, describeDate, freeSlots, isDate, SLOTS, type Entry } from "./schedule";
import { ceremonyByName, shop, slotText, type Ceremony, type Slot } from "./shop";

export type Hold = {
  code: string;
  name: string;
  mobile: string;
  email: string;
  ceremony: string;
  date: string;
  slot: Slot;
  guests: number;
  location: string;
  notes: string;
  channel: string;
  createdAt: string;
};

export type HoldRequest = Pick<Hold, "name" | "mobile" | "email" | "ceremony" | "date" | "slot" | "guests" | "location" | "notes">;
export type AvailabilityRequest = { ceremony: string; date: string; guests: number };
export type Sender = { channel: string; sender: string };

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 3;

// One private blob per date and part of the day. Blobs refuse to overwrite,
// so two couples asking for the same date can't both get the hold.
const pathFor = (date: string, slot: Slot) => `bookings/${date}/${slot}.json`;

async function entries() {
  const found: Entry[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: "bookings/", cursor });
    for (const { pathname } of page.blobs) {
      const [, date, file] = pathname.split("/");
      found.push({ date, slot: file.replace(".json", "") as Slot });
    }
    cursor = page.cursor;
  } while (cursor);
  return found;
}

// Best-effort per-instance limit, so one visitor can't fill the calendar.
const recent = new Map<string, number[]>();
function limited(sender: string) {
  const now = Date.now();
  const times = (recent.get(sender) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.set(sender, times);
  if (recent.size > 5000) recent.clear();
  return times.length >= MAX_PER_WINDOW;
}

const guestProblem = (c: Ceremony, guests: number) =>
  !Number.isInteger(guests) || guests < 0
    ? "The number of guests is missing."
    : c.maxGuests !== undefined && guests > c.maxGuests
      ? `${c.name} is for up to ${c.maxGuests} guests besides the couple.`
      : null;

export async function availability({ ceremony: name, date, guests }: AvailabilityRequest) {
  const c = ceremonyByName(name);
  if (!c) return { date, free: [], why: "That isn't one of the ceremonies." };
  const tooMany = guestProblem(c, guests);
  if (tooMany) return { date, free: [], why: tooMany };
  const problem = dateProblem(c, date);
  if (problem) return { date, free: [], why: problem };

  const taken = await entries();
  const free = freeSlots(date, taken);
  if (free.length) return { date, weekday: describeDate(date), ceremony: c.name, free, parts_of_day: slotText };

  // The nearest dates either side that still work, so there is always something to offer
  const nearby: { date: string; weekday: string; free: Slot[] }[] = [];
  for (let i = 1; i <= 60 && nearby.length < 3; i++) {
    for (const d of [addDays(date, -i), addDays(date, i)]) {
      if (nearby.length >= 3 || dateProblem(c, d)) continue;
      const f = freeSlots(d, taken);
      if (f.length) nearby.push({ date: d, weekday: describeDate(d), free: f });
    }
  }
  return { date, weekday: describeDate(date), free: [], why: "Anne already has ceremonies that morning and afternoon.", nearest_dates: nearby };
}

/** Used by every channel: the receptionist's tool and the website form. Holds the date; Anne confirms it. */
export async function createHold(input: HoldRequest, from: Sender) {
  const name = input.name.trim().slice(0, 100);
  const mobile = input.mobile.replace(/[^\d+]/g, "");
  const digits = mobile.replace(/\D/g, "");
  const email = input.email.trim().toLowerCase().slice(0, 120);
  const location = input.location.trim().slice(0, 160);
  const c = ceremonyByName(input.ceremony);
  const no = (reason: string) => ({ held: false as const, reason });

  if (name.length < 2) return no("Their name is missing.");
  if (digits.length < 8 || digits.length > 15) return no("That mobile number doesn't look complete.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return no("An email address is needed: Anne sends the booking details by email.");
  if (!c) return no("That isn't one of the ceremonies.");
  if (location.length < 2 && c.id !== "sweet") return no("Where the ceremony will be is missing: a venue, a suburb or 'not decided yet'.");
  if (!SLOTS.includes(input.slot)) return no("The part of the day is missing: morning or afternoon.");
  const tooMany = guestProblem(c, input.guests);
  if (tooMany) return no(tooMany);
  if (!isDate(input.date)) return no("That isn't a valid date.");
  const problem = dateProblem(c, input.date);
  if (problem) return no(problem);
  if (limited(from.sender)) return no(`Too many requests from this visitor. Please call or text Anne on ${shop.phoneDisplay}.`);

  const code = `AM-${randomBytes(2).toString("hex").toUpperCase()}`;
  const hold: Hold = {
    code,
    name,
    mobile,
    email,
    ceremony: c.name,
    date: input.date,
    slot: input.slot,
    guests: input.guests,
    location: c.id === "sweet" ? "Anne's home, Mount Lawley" : location,
    notes: input.notes.trim().slice(0, 500),
    channel: from.channel,
    createdAt: new Date().toISOString(),
  };
  try {
    await put(pathFor(hold.date, hold.slot), JSON.stringify(hold), { access: "private", contentType: "application/json" });
  } catch (err) {
    if (!(err instanceof Error && err.message.includes("already exists"))) throw err;
    return { ...no(`That ${hold.slot} was just taken.`), free: freeSlots(hold.date, await entries()) };
  }

  recent.get(from.sender)?.push(Date.now());
  const deposit = c.deposit ? `the $${c.deposit} deposit is paid, with nothing else to pay until one month before` : "the deposit Anne confirms with you is paid";
  return {
    held: true as const,
    code,
    ceremony: c.name,
    weekday: describeDate(hold.date),
    part_of_day: hold.slot,
    where: hold.location,
    status: "Held, not yet confirmed",
    next_steps: `Anne emails ${email} within 24 hours with the booking details. The date is secured once ${deposit}.${c.legal ? " Your Notice of Intended Marriage must be lodged with Anne at least one month before the ceremony; she walks you through it." : ""}`,
  };
}
