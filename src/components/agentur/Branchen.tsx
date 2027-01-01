import Link from 'next/link';
import { ArrowUpRight, Gauge } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { AGENCY_BASE, industries, industryPath } from '@/data/agency';
import { IconBadge } from './IconBadge';
import { industryIcon } from './icons';

/** Für wen wir werben, plus der kostenlose Website-Check als Einstieg. */
export function Branchen() {
  return (
    <section id="branchen" aria-labelledby="branchen-title" className="bg-white py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="branchen-title" className="poster text-[clamp(3rem,1.4rem+5.4vw,6rem)] text-ink">
            Werbung für <span className="text-ember">deine Branche.</span>
          </h2>
          <ul className="mt-9 flex flex-wrap gap-2.5">
            {industries.map((i) => {
              const Icon = industryIcon(i.slug);
              return (
                <li key={i.slug}>
                  <Link href={industryPath(i)} className="group inline-flex items-center gap-2.5 rounded-full border-2 border-ink/15 py-2.5 pl-4 pr-5 text-[.98rem] font-semibold transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white">
                    <Icon size={19} aria-hidden className="shrink-0 text-ember" />
                    {i.name}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href={`${AGENCY_BASE}/branchen`} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[.98rem] font-semibold text-white transition-colors duration-300 hover:bg-ember">
                Alle Branchen <ArrowUpRight size={16} aria-hidden />
              </Link>
            </li>
          </ul>
        </div>

        <Reveal>
          <Link href="/website-check" data-cursor="Check" className="group block rounded-[32px] bg-ink p-8 text-white transition-shadow duration-500 hover:shadow-lift sm:p-11">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[.7rem] font-semibold uppercase tracking-[.2em] text-ember">Kostenlos</p>
              <IconBadge icon={Gauge} size="lg" tone="solid" />
            </div>
            <p className="poster mt-4 text-[clamp(2.6rem,1.6rem+2.8vw,4.4rem)]">Wie gut ist deine Website?</p>
            <p className="mt-4 max-w-sm leading-relaxed text-white/70">Adresse eingeben und du bekommst Punktzahl, Auswertung und drei konkrete Verbesserungen.</p>
            <span className="mt-9 inline-flex items-center gap-4 rounded-full bg-ember py-2.5 pl-7 pr-2.5 font-semibold">
              Jetzt testen
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={18} aria-hidden />
              </span>
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
