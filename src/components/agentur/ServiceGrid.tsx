import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { adServices, agencyServices, servicePath } from '@/data/agency';
import { IconBadge } from './IconBadge';
import { serviceIcon } from './icons';

/**
 * Leistungen als Kacheln mit Icon.
 * Standard: die sieben Werbe-Leistungen plus eine Kontakt-Kachel, der Rest als kleine Knöpfe darunter.
 * `all`: alle Leistungen als Kacheln (Leistungsübersicht).
 */
export function ServiceGrid({ all = false }: { all?: boolean }) {
  const rest = agencyServices.filter((s) => !adServices.some((a) => a.slug === s.slug));
  const shown = all ? [...adServices, ...rest] : adServices;
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {shown.map((s, i) => (
          <li key={s.slug}>
            <Reveal delay={(i % 4) * 0.05} className="h-full">
              <Link href={servicePath(s.slug)} className="group flex h-full flex-col rounded-[28px] border-2 border-transparent bg-paper p-7 transition-all duration-500 hover:-translate-y-1 hover:border-ink hover:bg-white hover:shadow-lift">
                <IconBadge icon={serviceIcon(s.slug)} size="lg" tone="solid" className="transition-transform duration-500 group-hover:-rotate-6" />
                <h3 className="poster mt-7 hyphens-auto text-[1.75rem] [overflow-wrap:anywhere]">{s.name}</h3>
                <p className="mt-3 text-[.98rem] leading-relaxed text-graphite">{s.short}</p>
                <ul className="mt-5 space-y-2.5 border-t border-ink/10 pt-5">
                  {s.deliverables.slice(0, 3).map((d) => (
                    <li key={d} className="flex gap-2.5 text-[.9rem] font-medium leading-snug">
                      <Check size={16} strokeWidth={3} aria-hidden className="mt-0.5 shrink-0 text-ember" />
                      {d}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto flex items-center gap-2 pt-7 text-[.95rem] font-semibold group-hover:text-ember-deep">
                  Mehr erfahren <ArrowUpRight size={17} aria-hidden className="transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
        {!all && (
          <li>
            <a href="#anfrage" className="group flex h-full min-h-[18rem] flex-col justify-between rounded-[28px] bg-ember p-7 transition-shadow duration-500 hover:shadow-lift">
              <span className="poster text-[2.9rem]">
                Nicht sicher, <span className="block text-white">was passt?</span>
              </span>
              <span className="mt-8 flex items-center justify-between gap-3 rounded-full bg-ink py-2 pl-6 pr-2 font-semibold text-white">
                Kontakt aufnehmen
                <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-ember transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
              </span>
            </a>
          </li>
        )}
      </ul>
      {!all && (
        <div className="mt-9 flex flex-wrap items-center gap-2.5">
          <span className="eyebrow mr-2">Außerdem</span>
          {rest.map((s) => {
            const Icon = serviceIcon(s.slug);
            return (
              <Link key={s.slug} href={servicePath(s.slug)} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2.5 text-[.9rem] font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white">
                <Icon size={16} aria-hidden className="text-ember" />
                {s.name}
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
