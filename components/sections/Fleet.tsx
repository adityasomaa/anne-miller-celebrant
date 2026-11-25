"use client";

import Image from "next/image";
import { ceremonies, type Group } from "@/lib/shop";
import { useChat } from "../Chat";
import { Reveal } from "../Reveal";

const blocks: { group: Group; title: string; text: string; image: string; alt: string }[] = [
  {
    group: "Elopements",
    title: "Elopements",
    text: "Just the two of you and your witnesses, at a place you love. Anne can suggest free spots by the river and bring the witnesses too.",
    image: "hills",
    alt: "A bride and groom marrying on rocks in the hills at golden hour, Anne reading the ceremony",
  },
  {
    group: "The Little Ceremony Co",
    title: "The Little Ceremony Co",
    text: "Anne and Nikki from Lace and Roses: ceremony, styling and photography in one package. Choose it, set the date, and just turn up.",
    image: "aisle",
    alt: "A garden aisle with a white runner, white chairs and a draped arbour under tall trees",
  },
  {
    group: "Celebrations",
    title: "Vow renewals & namings",
    text: "Married five years or fifty, or welcoming a new little person: a ceremony that feels genuine, relaxed and yours.",
    image: "beach",
    alt: "A couple embracing on a white sand beach",
  },
];

export function Fleet() {
  const { openChat } = useChat();
  return (
    <section id="more" className="bg-coal px-4 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-14 max-w-3xl lg:mb-20">
          <p className="eyebrow mb-5">More ways to celebrate</p>
          <h2 className="heading">
            Small, styled or <em className="text-aqua-deep">all over again.</em>
          </h2>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {blocks.map((b, i) => (
            <Reveal key={b.group} delay={i * 0.08} className="flex flex-col overflow-hidden rounded-[28px] bg-night">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={`/images/${b.image}.jpg`} alt={b.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-[30px] leading-tight">{b.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-bone/70">{b.text}</p>
                <ul className="mt-6 flex-1 divide-y divide-rule border-y border-rule">
                  {ceremonies
                    .filter((c) => c.group === b.group)
                    .map((c) => (
                      <li key={c.id}>
                        <button
                          type="button"
                          onClick={() => openChat(`Tell me about the ${c.name}.`)}
                          className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                        >
                          <span>
                            <span className="block text-[16px] font-semibold">{c.name}</span>
                            <span className="mt-0.5 block text-[14px] text-ash">{c.maxGuests !== undefined ? `Up to ${c.maxGuests} guests` : "No guest limit"}{c.days ? " · Sunday to Friday" : ""}</span>
                          </span>
                          <span className="shrink-0 font-display text-[22px] text-aqua-deep transition-transform duration-500 group-hover:-translate-x-1">{c.price}</span>
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
