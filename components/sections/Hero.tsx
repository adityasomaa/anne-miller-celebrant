"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { shop } from "@/lib/shop";
import { useChat } from "../Chat";
import { TransitionLink, useTransition } from "../PageTransition";

const EASE = [0.22, 1, 0.36, 1] as const;
// Anne's own line from her website
const lines = ["Your ceremony", "shouldn't be", "the boring bit."];

export function Hero() {
  const { ready } = useTransition();
  const { openChat } = useChat();

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-night lg:h-[100svh] lg:min-h-[620px]">
      <div className="relative mx-auto flex min-h-0 w-full max-w-[1400px] flex-1 flex-col gap-6 px-4 pb-6 pt-24 sm:px-8 sm:pb-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-10 lg:pt-28">
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="eyebrow mb-4 lg:mb-6"
          >
            Marriage celebrant · Perth · {shop.couples} couples married
          </motion.p>
          <h1 className="font-display text-[clamp(2.5rem,5.4vw,5.6rem)] leading-[1.02] tracking-[-0.02em] max-lg:[@media(max-height:700px)]:text-[2.2rem]">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 2 ? "italic text-aqua-deep" : ""}`}
                  initial={{ y: "115%" }}
                  animate={ready ? { y: "0%" } : {}}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: [0.76, 0, 0.24, 1] }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.35, ease: EASE }}>
            <p className="mt-5 hidden max-w-md text-[17px] leading-relaxed text-bone/75 sm:block lg:mt-7 lg:text-[18px] [@media(max-height:760px)]:hidden">
              Personal, relaxed and a little bit fun. Anne writes a ceremony that sounds like you, takes care of the legal paperwork, and stays calm on the day so you can enjoy every minute.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-8">
              <button
                type="button"
                onClick={() => openChat("Is Anne free on our wedding date?")}
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-[16px] font-semibold text-paper transition-colors hover:bg-seal lg:px-7 lg:py-4"
              >
                Check your date
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </button>
              <TransitionLink href="#ceremonies" className="rounded-full border border-bone/25 px-6 py-3.5 text-[16px] font-medium transition-colors hover:border-bone lg:py-4 max-lg:[@media(max-height:700px)]:hidden">
                See packages
              </TransitionLink>
            </div>
            <p className="mt-5 text-[15px] text-bone/65 lg:mt-7 max-lg:[@media(max-height:700px)]:hidden">
              <span className="text-sun">★★★★★</span> {shop.rating.toFixed(1)} on Google · {shop.reviewCount} reviews · Award-winning
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.4, ease: EASE }}
          className="relative min-h-[220px] flex-1 overflow-hidden rounded-[28px] lg:col-span-6 lg:h-full lg:max-h-[78svh] lg:flex-none lg:rounded-t-[240px]"
        >
          <Image
            src="/images/hero.jpg"
            alt="Anne Miller with her microphone, marrying a laughing couple in front of a wall of flowers"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[42%_50%]"
          />
        </motion.div>
      </div>
    </section>
  );
}
