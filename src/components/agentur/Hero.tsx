import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Phone } from 'lucide-react';
import { legal } from '@/data/site';
import { LoopVideo } from './LoopVideo';

/** Echte eigene Arbeiten als Collage: Website, Flyer, Anzeigenvideo, Visitenkarte. */
function Collage() {
  return (
    <div className="relative mx-auto aspect-[10/11] w-full max-w-[34rem] lg:max-w-none">
      <div className="absolute right-0 top-[9%] w-[70%] animate-float [animation-delay:-2s]">
        <Image src="/products/easykfz24/desktop.webp" alt="Webdesign: Website von EasyKFZ24" width={1800} height={813} priority sizes="(min-width:1024px) 34vw, 70vw" className="w-full rotate-[5deg] rounded-xl shadow-lift ring-1 ring-black/10" />
      </div>
      <div className="absolute bottom-[5%] left-0 w-[44%] animate-float [animation-delay:-4.5s]">
        <Image src="/arbeiten/flyer-fahrschule.jpg" alt="Print: Flyer für Fahrschulen" width={800} height={1134} priority sizes="(min-width:1024px) 22vw, 44vw" className="w-full -rotate-[9deg] rounded-lg shadow-lift" />
      </div>
      <div className="absolute left-[28%] top-[8%] w-[43%] animate-float">
        <div className="-rotate-2 overflow-hidden rounded-[2.2rem] border-[7px] border-ink bg-ink shadow-[0_50px_90px_-30px_rgba(0,0,0,.6)]">
          <LoopVideo src="/arbeiten/anzeige-allgemein.mp4" poster="/arbeiten/anzeige-allgemein.jpg" label="Social-Media: Anzeigenvideo von MONVEX" className="aspect-[9/16] w-full rounded-[1.7rem] object-cover" />
        </div>
      </div>
      <div className="absolute bottom-[3%] right-0 w-[49%] animate-float [animation-delay:-6s]">
        <Image src="/arbeiten/visitenkarte.jpg" alt="Corporate Design: Visitenkarte" width={1004} height={647} priority sizes="(min-width:1024px) 24vw, 49vw" className="w-full rotate-[8deg] rounded-lg shadow-lift ring-1 ring-white/25" />
      </div>
      <Link
        href="/website-check"
        data-cursor="Check"
        className="group absolute left-0 top-[2%] grid h-[7.25rem] w-[7.25rem] place-items-center rounded-full bg-white text-ink shadow-lift transition-transform duration-500 hover:scale-105 sm:h-[8.5rem] sm:w-[8.5rem]"
      >
        <svg viewBox="0 0 120 120" aria-hidden className="absolute inset-0 h-full w-full animate-spin-slow">
          <defs>
            <path id="hero-sticker" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" />
          </defs>
          <text className="fill-ink font-mono text-[10.5px] font-bold uppercase">
            <textPath href="#hero-sticker" textLength="278">
              Kostenloser Website-Check ✦ Jetzt testen ✦
            </textPath>
          </text>
        </svg>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-ember text-white transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight size={22} aria-hidden />
        </span>
        <span className="sr-only">Kostenloser Website-Check</span>
      </Link>
    </div>
  );
}

/** Startbild: sofort erkennbar „Werbeagentur“, daneben die Arbeiten. */
export function Hero() {
  const phone = legal.phone;
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ember pb-24 pt-[108px] text-ink sm:pb-28 sm:pt-[128px]">
      <div aria-hidden className="pointer-events-none absolute -right-[14%] -top-[22%] -z-10 aspect-square w-[min(62rem,115vw)] rounded-full bg-[radial-gradient(circle_at_35%_35%,#ff8a5c,transparent_68%)]" />
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
        <div className="min-w-0">
          <h1 id="hero-title" className="poster animate-rise text-[clamp(3rem,14.3vw,8rem)] lg:text-[clamp(4.5rem,8.2vw,7.6rem)]">
            Deine <span className="block text-white">Werbeagentur</span> aus Bremen.
          </h1>
          <p className="mt-7 max-w-xl animate-rise text-[clamp(1.15rem,1rem+.65vw,1.45rem)] font-semibold leading-snug [animation-delay:120ms]">
            Wir machen dich sichtbar: mit Websites, Social Media, Google Ads, Logos und Flyern.
          </p>
          <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:220ms]">
            <Link href="/#kontakt" className="group inline-flex min-h-[3.6rem] items-center gap-4 rounded-full bg-ink py-2.5 pl-8 pr-2.5 text-[1.08rem] font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-ink">
              Kontaktiere uns
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ember text-white transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={18} aria-hidden />
              </span>
            </Link>
            <Link href="/#arbeiten" className="inline-flex min-h-[3.6rem] items-center gap-3 rounded-full border-2 border-ink px-7 text-[1.08rem] font-semibold transition-colors duration-300 hover:bg-ink hover:text-white">
              Unsere Arbeiten <ArrowDown size={18} aria-hidden />
            </Link>
          </div>
          {phone && (
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="mt-7 inline-flex animate-rise items-center gap-2.5 text-[1.05rem] font-semibold [animation-delay:300ms]">
              <Phone size={18} aria-hidden /> <span className="link-u">{phone}</span>
            </a>
          )}
        </div>
        <Collage />
      </div>
    </section>
  );
}
