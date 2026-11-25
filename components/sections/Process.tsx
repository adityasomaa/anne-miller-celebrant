import Image from "next/image";
import { promises, shop } from "@/lib/shop";
import { Reveal } from "../Reveal";

const steps = [
  { title: "Hold your date", text: "Check Anne's calendar here and hold your date in a minute. $300 secures it." },
  { title: "Meet & greet", text: "A free chat by video or in person, so you know you click." },
  { title: "The paperwork", text: "Your Notice of Intended Marriage, lodged online at least a month before." },
  { title: "Your ceremony", text: "A questionnaire and a conversation, then a ceremony written about you." },
  { title: "The big day", text: "Anne arrives early, runs the ceremony and registers your marriage afterwards." },
];

export function Process() {
  return (
    <section id="about" className="px-4 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="grid grid-cols-2 gap-3 self-start lg:sticky lg:top-28 lg:col-span-5 lg:gap-4">
          <Reveal className="relative col-span-2 aspect-[4/5] overflow-hidden rounded-t-[240px] rounded-b-[28px] sm:col-span-1 sm:row-span-2 sm:aspect-auto lg:col-span-2 lg:aspect-[4/5]">
            <Image src="/images/portrait.jpg" alt="Anne Miller smiling, holding her red ceremony folder" fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover object-top" />
          </Reveal>
          <Reveal delay={0.08} className="relative aspect-square overflow-hidden rounded-[28px] lg:hidden">
            <Image src="/images/home.jpg" alt="Anne at the gate of her Federation home in Mount Lawley" fill sizes="50vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.14} className="relative aspect-square overflow-hidden rounded-[28px] lg:hidden">
            <Image src="/images/signing.jpg" alt="A couple signing the marriage register" fill sizes="50vw" className="object-cover" />
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow mb-5">Meet Anne</p>
            <h2 className="heading">
              Calm, experienced, and <em className="text-aqua-deep">completely in your corner.</em>
            </h2>
            <p className="mt-6 text-[18px] leading-relaxed text-bone/75">
              Before becoming a celebrant, Anne was a school leader, published author, stage director and performer, and she still sings with her trio, Bling. She has married {shop.couples} couples from her Federation home in Mount Lawley, and won the WA Wedding Industry Awards in 2024 and 2025.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="border-t border-rule pt-5">
                <h3 className="font-display text-[23px] leading-snug">{p.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-bone/70">{p.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 rounded-[28px] bg-steel p-6 sm:p-8">
            <p className="eyebrow mb-6">How it works</p>
            <ol className="space-y-5">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[40px_1fr] gap-3">
                  <span className="font-display text-[22px] italic leading-none text-aqua-deep">{i + 1}.</span>
                  <p className="text-[16px] leading-relaxed text-bone/75">
                    <span className="font-semibold text-bone">{s.title}.</span> {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
