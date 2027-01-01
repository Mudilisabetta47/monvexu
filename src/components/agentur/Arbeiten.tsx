import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight, MonitorSmartphone, Palette, Printer, ThumbsUp, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';
import { LoopVideo } from './LoopVideo';

type TileProps = { href: string; icon: LucideIcon; label: string; title: string; span: string; tone: string; media: string; delay?: number; children: ReactNode };

function Tile({ href, icon: Icon, label, title, span, tone, media, delay, children }: TileProps) {
  return (
    <Reveal className={cn('min-w-0', span)} delay={delay}>
      <Link href={href} data-cursor="Ansehen" className={cn('group flex h-full flex-col overflow-hidden rounded-[28px] transition-shadow duration-500 hover:shadow-lift', tone)}>
        <div className={cn('relative flex-1 overflow-hidden', media)}>{children}</div>
        <div className="flex items-end justify-between gap-4 p-6 sm:p-7">
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-mono text-[.72rem] font-bold uppercase tracking-[.2em]">
              <Icon size={17} strokeWidth={2.2} aria-hidden />
              {label}
            </p>
            <h3 className="poster mt-2 text-[clamp(1.8rem,1.3rem+1.3vw,2.6rem)]">{title}</h3>
          </div>
          <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-current transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

const ad = 'w-[42%] max-w-[15rem] overflow-hidden rounded-[1.5rem] border-[5px] border-white/15 bg-black shadow-lift transition-transform duration-700 ease-out';

/** Arbeiten: nur eigene Marken und Produkte – nichts davon wird als Kundenauftrag ausgegeben. */
export function Arbeiten() {
  return (
    <section id="arbeiten" aria-labelledby="arbeiten-title" className="bg-paper py-20 sm:py-28">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[.8rem] font-bold uppercase tracking-[.18em] text-ember-deep">Arbeiten</p>
            <h2 id="arbeiten-title" className="poster mt-4 text-[clamp(3.4rem,1.4rem+7.4vw,8rem)] text-ink">
              Werbung, die <span className="text-ember">auffällt.</span>
            </h2>
          </div>
          <p className="max-w-md text-lead text-graphite">Anzeigenvideos, Flyer, Visitenkarten und Websites: eine Auswahl aus unseren eigenen Marken und Produkten.</p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Tile href="/werbeagentur/leistungen/social-media" icon={ThumbsUp} label="Social Media" title="Anzeigenvideos" span="lg:col-span-5 lg:row-span-2" tone="bg-ink text-white" media="min-h-[27rem] sm:min-h-[32rem]">
            <div aria-hidden className="absolute left-1/2 top-1/2 h-[70%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/30 blur-[90px]" />
            <div className="absolute inset-0 flex items-center justify-center gap-4 px-6">
              <div className={cn(ad, '-translate-y-5 -rotate-3 group-hover:-translate-y-8')}>
                <LoopVideo src="/arbeiten/anzeige-fahrschule.mp4" poster="/arbeiten/anzeige-fahrschule.jpg" label="Anzeigenvideo für Fahrschul-Websites" className="aspect-[9/16] w-full object-cover" />
              </div>
              <div className={cn(ad, 'translate-y-5 rotate-3 group-hover:translate-y-8')}>
                <LoopVideo src="/arbeiten/anzeige-allgemein.mp4" poster="/arbeiten/anzeige-allgemein.jpg" label="Anzeigenvideo für Websites" className="aspect-[9/16] w-full object-cover" />
              </div>
            </div>
          </Tile>

          <Tile href="/werbeagentur/leistungen/print-werbemittel" icon={Printer} label="Print" title="Flyer mit QR-Code" span="lg:col-span-7" tone="bg-[#FFDFD3] text-ink" media="min-h-[19rem] sm:min-h-[22rem]" delay={0.08}>
            <Image src="/arbeiten/flyer-allgemein.jpg" alt="Flyer für Betriebe in Bremen" width={800} height={1134} sizes="(min-width:1024px) 20vw, 44vw" className="absolute left-[12%] top-[12%] w-[40%] max-w-[17rem] -rotate-[8deg] rounded-lg shadow-lift transition-transform duration-700 ease-out group-hover:-rotate-[12deg]" />
            <Image src="/arbeiten/flyer-fahrschule.jpg" alt="Flyer für Fahrschulen" width={800} height={1134} sizes="(min-width:1024px) 20vw, 44vw" className="absolute right-[12%] top-[7%] w-[40%] max-w-[17rem] rotate-[7deg] rounded-lg shadow-lift transition-transform duration-700 ease-out group-hover:rotate-[11deg]" />
          </Tile>

          <Tile href="/werbeagentur/leistungen/branding" icon={Palette} label="Branding" title="Visitenkarten" span="lg:col-span-3" tone="bg-white text-ink" media="min-h-[15rem]" delay={0.12}>
            <div className="absolute inset-0 flex items-center justify-center p-7">
              <Image src="/arbeiten/visitenkarte.jpg" alt="Visitenkarte mit Logo" width={1004} height={647} sizes="(min-width:1024px) 20vw, 80vw" className="w-full max-w-[20rem] -rotate-[7deg] rounded-lg shadow-lift transition-transform duration-700 ease-out group-hover:rotate-0" />
            </div>
          </Tile>

          <Tile href="/werbeagentur/leistungen/webdesign" icon={MonitorSmartphone} label="Webdesign" title="EasyKFZ24" span="lg:col-span-4" tone="bg-[#2B63F2] text-white" media="min-h-[15rem]" delay={0.16}>
            <Image src="/products/easykfz24/desktop.webp" alt="Website von EasyKFZ24 am Desktop" width={1800} height={813} sizes="(min-width:1024px) 34vw, 100vw" className="absolute left-[8%] top-[16%] w-[108%] max-w-none rounded-tl-xl shadow-lift transition-transform duration-700 ease-out group-hover:-translate-x-3" />
            <Image src="/products/easykfz24/mobile.webp" alt="Website von EasyKFZ24 am Smartphone" width={640} height={1302} sizes="(min-width:1024px) 10vw, 28vw" className="absolute -bottom-[30%] right-[7%] w-[26%] max-w-[9rem] rounded-2xl shadow-lift ring-2 ring-white/40 transition-transform duration-700 ease-out group-hover:-translate-y-3" />
          </Tile>
        </div>
      </div>
    </section>
  );
}
