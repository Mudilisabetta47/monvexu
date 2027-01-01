import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { AGENCY_BASE, adServices, servicePath } from '@/data/agency';
import { IconBadge } from './IconBadge';
import { serviceIcon } from './icons';

/** Auf der Startseite nur die klassischen Werbe-Leistungen. Alles Weitere steht auf der Leistungsseite. */
export function Leistungen() {
  return (
    <section id="leistungen" aria-labelledby="leistungen-title" className="bg-white py-20 sm:py-28">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[.8rem] font-bold uppercase tracking-[.18em] text-ember-deep">Leistungen</p>
            <h2 id="leistungen-title" className="poster mt-4 text-[clamp(3.4rem,1.4rem+7.4vw,8rem)] text-ink">
              Das machen <span className="text-ember">wir.</span>
            </h2>
          </div>
          <Link href={`${AGENCY_BASE}/leistungen`} className="link-u inline-flex w-fit items-center gap-2 pb-1 text-[1.05rem] font-semibold">
            Alle Leistungen <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>

        <ul className="mt-12 border-t-2 border-ink">
          {adServices.map((s) => (
            <Reveal as="li" key={s.slug} className="border-b-2 border-ink">
              <Link href={servicePath(s.slug)} className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 py-5 transition-all duration-300 hover:bg-ink hover:px-4 hover:text-white sm:gap-x-5 sm:py-6 lg:grid-cols-[4.5rem_1.2fr_1fr_auto] lg:hover:px-6">
                <IconBadge icon={serviceIcon(s.slug)} className="transition-colors duration-300 group-hover:bg-ember group-hover:text-white" />
                <span className="poster min-w-0 hyphens-auto text-[clamp(1.9rem,1rem+3.1vw,4.4rem)] [overflow-wrap:anywhere]">{s.name}</span>
                <span className="col-span-3 row-start-2 max-w-lg text-[1rem] leading-snug text-graphite transition-colors group-hover:text-white/70 lg:col-span-1 lg:row-start-auto">{s.short}</span>
                <span aria-hidden className="col-start-3 row-start-1 grid h-12 w-12 place-items-center rounded-full border-2 border-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-ember group-hover:bg-ember group-hover:text-white lg:col-start-auto lg:row-start-auto">
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
