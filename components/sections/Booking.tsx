"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ceremonies, ceremonyByName, mailLink, shop, slotLabel, slotText, type Slot } from "@/lib/shop";
import { Reveal } from "../Reveal";
import { DatePicker } from "../ui/DatePicker";
import { Select, type Option } from "../ui/Select";

const ceremonyOptions: Option[] = ceremonies.map((c) => ({ value: c.name, label: c.name, hint: c.price }));

const inputCls =
  "h-14 w-full rounded-2xl border border-line bg-paper px-5 text-[16px] outline-none transition-colors placeholder:text-muted/70 hover:border-ink/30 focus:border-ink";
const labelCls = "mb-2 block text-[13px] font-extrabold text-ink/70";

type Availability = { free: Slot[]; why?: string };
type Held = { code: string; ceremony: string; weekday: string; part_of_day: Slot; where: string; next_steps: string };

export function Booking() {
  const [ceremony, setCeremony] = useState("");
  const [guests, setGuests] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [location, setLocation] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [found, setFound] = useState<Availability | null>(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [held, setHeld] = useState<Held | null>(null);
  const [range, setRange] = useState<{ min: Date; max: Date } | null>(null);
  const chosen = ceremonyByName(ceremony);
  const atHome = chosen?.id === "sweet";
  const count = guests === "" ? Number.NaN : Number.parseInt(guests, 10);
  const ready = Boolean(chosen && date && Number.isInteger(count));

  // Set after mount: reading the clock during render breaks prerendering
  useEffect(() => {
    const now = Date.now();
    setRange({ min: new Date(now + 7 * 86_400_000), max: new Date(now + 730 * 86_400_000) });
  }, []);

  useEffect(() => {
    if (!ready) return;
    let live = true;
    setFound(null);
    setSlot("");
    fetch(`/api/booking?ceremony=${encodeURIComponent(ceremony)}&date=${date}&guests=${count}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Availability) => live && setFound(d))
      .catch(() => live && setFound({ free: [], why: "Couldn't reach the calendar. Please try again." }));
    return () => {
      live = false;
    };
  }, [ready, ceremony, date, count]);

  const slots = useMemo<Option[]>(() => (found?.free ?? []).map((s) => ({ value: s, label: slotLabel[s], hint: slotText[s] })), [found]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!ready || !slot || (!atHome && !location.trim()) || !name.trim() || !phone.trim() || !email.trim()) {
      setError("Please choose a ceremony, date, guests and time of day, and add where, your names, mobile and email.");
      return;
    }
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, mobile: phone, email, ceremony, date, slot, guests: count, location: atHome ? "Anne's home" : location, notes }),
      });
      const data = await res.json();
      if (data.held) {
        setHeld(data);
      } else if (data.free) {
        setFound({ free: data.free });
        setSlot("");
        setError("That time was just taken. Please pick another.");
      } else {
        setError(data.reason ?? "Something went wrong. Please try again.");
      }
    } catch {
      setError("Connection lost. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="book" className="bg-steel px-4 py-24 text-ink sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-5">Check your date</p>
          <h2 className="heading">
            Is Anne free? <em className="text-aqua-deep">Find out now.</em>
          </h2>
          <p className="mt-6 max-w-sm text-[18px] leading-relaxed text-ink/70">
            Celebrants are booked one to two years ahead. Pick your ceremony and date, and if Anne is free you can hold it on the spot, no waiting for a reply.
          </p>
          <div className="mt-10 max-w-sm rounded-[24px] bg-ink p-6 text-paper">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-sun">Good to know</p>
            <p className="mt-3 font-display text-[22px] leading-snug">A hold costs nothing.</p>
            <p className="mt-2 text-[16px] leading-relaxed text-paper/75">
              Anne emails you within 24 hours. Your date is secured with a $300 deposit ($195 for a Sweet Ceremony), and nothing else is due until a month before.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          {held ? (
            <div className="flex min-h-[520px] flex-col justify-center rounded-[28px] bg-ink p-7 text-paper sm:p-10" role="status">
              <p className="eyebrow !text-sun">Held for you</p>
              <p className="mt-5 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] leading-tight">{held.weekday}</p>
              <dl className="mt-8 space-y-3 text-[17px]">
                <div>
                  <dt className="text-paper/55">Hold code</dt>
                  <dd className="font-medium">{held.code}</dd>
                </div>
                <div>
                  <dt className="text-paper/55">Ceremony</dt>
                  <dd className="font-medium">
                    {held.ceremony} · {slotLabel[held.part_of_day]}
                  </dd>
                </div>
                <div>
                  <dt className="text-paper/55">Where</dt>
                  <dd className="font-medium">{held.where}</dd>
                </div>
              </dl>
              <p className="mt-8 text-[15px] leading-relaxed text-paper/75">{held.next_steps}</p>
              <p className="mt-4 text-[15px] text-paper/65">
                Need to change it?{" "}
                <a href={mailLink(`Hold ${held.code}`)} className="underline underline-offset-4">
                  Email Anne
                </a>{" "}
                or call {shop.phoneDisplay}.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5 rounded-[28px] bg-night p-5 sm:grid-cols-2 sm:p-8">
              <div className="sm:col-span-2">
                <Select label="Ceremony" required placeholder="Choose one" options={ceremonyOptions} value={ceremony} onChange={setCeremony} />
              </div>
              <DatePicker label="Date" required value={date} onChange={setDate} min={range?.min} max={range?.max} />
              <div>
                <label htmlFor="b-guests" className={labelCls}>
                  Guests <span className="text-seal">*</span>
                </label>
                <input
                  id="b-guests"
                  className={inputCls}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value.replace(/\D/g, "").slice(0, 3))}
                  inputMode="numeric"
                  placeholder={chosen?.maxGuests !== undefined ? `Up to ${chosen.maxGuests}, besides you two` : "Besides you two"}
                />
              </div>
              <div className="sm:col-span-2">
                <Select
                  label="Time of day"
                  required
                  placeholder={!ready ? "Pick a ceremony, date and guests" : found === null ? "Checking Anne's calendar…" : slots.length ? "Choose morning or afternoon" : (found.why ?? "Anne isn't free that day")}
                  options={slots}
                  value={slot}
                  onChange={setSlot}
                  disabled={!ready || !slots.length}
                />
              </div>
              {!atHome && (
                <div className="sm:col-span-2">
                  <label htmlFor="b-location" className={labelCls}>
                    Where? <span className="text-seal">*</span>
                  </label>
                  <input id="b-location" className={inputCls} value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Venue or suburb, or 'not decided yet'" maxLength={160} />
                </div>
              )}
              <div>
                <label htmlFor="b-name" className={labelCls}>
                  Your names <span className="text-seal">*</span>
                </label>
                <input id="b-name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="e.g. Sam & Alex Taylor" maxLength={100} />
              </div>
              <div>
                <label htmlFor="b-phone" className={labelCls}>
                  Mobile <span className="text-seal">*</span>
                </label>
                <input id="b-phone" className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" placeholder="04xx xxx xxx" maxLength={24} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="b-email" className={labelCls}>
                  Email <span className="text-seal">*</span>
                </label>
                <input id="b-email" type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="Where Anne should write to you" maxLength={120} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="b-notes" className={labelCls}>
                  Anything else?
                </label>
                <textarea
                  id="b-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  maxLength={400}
                  placeholder="Preferred time, a meet & greet, witnesses, a visa letter…"
                  className="w-full resize-none rounded-2xl border border-line bg-paper px-5 py-4 text-[16px] outline-none transition-colors placeholder:text-muted/70 hover:border-ink/30 focus:border-ink"
                />
              </div>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[15px] text-ink/70" aria-live="polite">
                  {error ? <span className="font-medium text-seal">{error}</span> : "Held the moment you send it. No payment now."}
                </p>
                <button
                  type="submit"
                  disabled={sending}
                  className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-ink px-7 py-4 text-[16px] font-medium text-paper transition-colors hover:bg-seal disabled:opacity-60"
                >
                  {sending ? "Holding…" : "Hold this date"}
                  <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
