import { mailLink, shop, smsLink, telLink } from "@/lib/shop";
import { Wordmark } from "../Mark";
import { TransitionLink } from "../PageTransition";

export function Footer() {
  return (
    <footer className="bg-coal text-bone">
      <div className="mx-auto max-w-[1400px] px-4 pb-10 pt-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <Wordmark className="text-[clamp(1.6rem,4.5vw,2.6rem)]" />
          <p className="max-w-sm text-[17px] leading-relaxed text-bone/70">Weddings, elopements, vow renewals and baby namings across Perth, from an award-winning celebrant who has married {shop.couples} couples.</p>
        </div>
        <div className="mt-14 grid gap-8 border-t border-rule pt-8 text-[15px] text-bone/65 sm:grid-cols-3">
          <div>
            <p className="text-bone">{shop.name}</p>
            <p className="mt-1">Mount Lawley, Perth WA</p>
            <p className="mt-1">Mon–Fri 8:30–4:30 · Sat 9–1</p>
          </div>
          <div>
            <a href={telLink} className="block hover:text-bone">
              Call {shop.phoneDisplay}
            </a>
            <a href={smsLink("Hi Anne, ")} className="mt-1 block hover:text-bone">
              Text Anne
            </a>
            <a href={mailLink()} className="mt-1 block hover:text-bone">
              {shop.email}
            </a>
          </div>
          <div className="flex flex-col gap-1 sm:items-end">
            <a href={shop.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
              Instagram
            </a>
            <a href={shop.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
              Facebook
            </a>
            <TransitionLink href="/" className="hover:text-bone">
              Back to top ↑
            </TransitionLink>
          </div>
        </div>
        <p className="mt-10 text-[11px] font-bold uppercase tracking-[0.24em] text-bone/40">© 2026 {shop.name}. Perth, Western Australia.</p>
      </div>
    </footer>
  );
}
