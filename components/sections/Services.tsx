"use client";

import { ceremonies, shop } from "@/lib/shop";
import { useChat } from "../Chat";
import { Reveal } from "../Reveal";

const weddings = ceremonies.filter((c) => c.group === "Weddings");

export function Services() {
  const { openChat } = useChat();
  return (
    <section id="ceremonies" className="px-4 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">Wedding ceremonies</p>
            <h2 className="heading">
              Three ways to say <em className="text-aqua-deep">&ldquo;I do&rdquo;.</em>
            </h2>
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-bone/70 lg:col-span-5">
            Every package includes your Notice of Intended Marriage, the legal paperwork and registering your marriage afterwards. Secure your date with $300, and pay nothing else until a month before.
          </p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {weddings.map((c, i) => {
            const dark = i === 0;
            return (
              <Reveal key={c.id} delay={i * 0.08} className={`flex flex-col justify-between rounded-[28px] p-7 sm:p-9 ${dark ? "bg-ink text-paper" : "bg-coal"}`}>
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-[30px] leading-tight">{c.name.replace(" Wedding", "")}</h3>
                    <p className={`text-[12px] font-bold uppercase tracking-[0.2em] ${dark ? "text-paper/60" : "text-ash"}`}>{c.length}</p>
                  </div>
                  <p className="mt-5 font-display text-[54px] leading-none">{c.price}</p>
                  <p className={`mt-5 text-[16px] leading-relaxed ${dark ? "text-paper/80" : "text-bone/75"}`}>{c.short}</p>
                  <ul className={`mt-6 space-y-2 border-t pt-6 text-[15px] ${dark ? "border-paper/15 text-paper/80" : "border-rule text-bone/75"}`}>
                    {c.includes.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className={`mt-2 size-1.5 shrink-0 rounded-full ${dark ? "bg-sun" : "bg-aqua"}`} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className={`mt-6 text-[14px] ${dark ? "text-paper/60" : "text-ash"}`}>{c.where}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openChat(`Is Anne free for a ${c.name} on our date?`)}
                  className={`mt-9 inline-flex w-fit items-center gap-3 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors ${dark ? "bg-paper text-ink hover:bg-butter" : "bg-ink text-paper hover:bg-seal"}`}
                >
                  Check a date →
                </button>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-[15px] text-ash">
          Sweet Ceremony: $495 Monday to Friday, $550 on weekends, at Anne&apos;s home in Mount Lawley. Witnesses $50 each, visa letter $25. Questions? Call or text {shop.phoneDisplay}.
        </p>
      </div>
    </section>
  );
}
