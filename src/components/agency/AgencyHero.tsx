import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { TrustBar } from '@/components/agentur/TrustBar';
import { InkButton, LineButton } from '@/components/agentur/Buttons';
import { Breadcrumbs } from './Breadcrumbs';
import type { Crumb } from '@/lib/agency-seo';

type Props = {
  crumbs: Crumb[];
  eyebrow: string;
  h1: string;
  lead: string;
  chips?: string[];
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  aside?: ReactNode;
};

/** Hero der Agentur-Seiten, im selben Stil wie die Startseite. Bewusst CSS-animiert (kein JS nötig): schneller LCP, saubere H1 im HTML. */
export function AgencyHero({ crumbs, eyebrow, h1, lead, chips, primary = { label: 'Kontaktiere uns', href: '#anfrage' }, secondary, aside }: Props) {
  return (
    <>
    <section className="relative isolate overflow-hidden bg-ember pb-16 pt-[108px] text-ink sm:pb-24 sm:pt-[132px]">
      <div aria-hidden className="pointer-events-none absolute -right-[14%] -top-[30%] -z-10 aspect-square w-[min(62rem,115vw)] rounded-full bg-[radial-gradient(circle_at_35%_35%,#ff8a5c,transparent_68%)]" />
      <div className="shell">
        <Breadcrumbs crumbs={crumbs} tone="ember" />
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className={aside ? 'min-w-0 lg:col-span-7' : 'min-w-0 lg:col-span-11'}>
            <p className="animate-rise font-mono text-[.72rem] font-bold uppercase tracking-[.2em]">{eyebrow}</p>
            <h1 className={`poster mt-5 animate-rise hyphens-auto [animation-delay:.08s] [overflow-wrap:anywhere] ${h1.length > 45 ? 'text-[clamp(2.3rem,1.1rem+2.9vw,4.1rem)]' : 'text-[clamp(2.6rem,1.2rem+4.4vw,5.6rem)]'}`}>{h1}</h1>
            <p className="mt-6 max-w-2xl animate-rise text-[clamp(1.1rem,1rem+.45vw,1.32rem)] font-medium leading-snug [animation-delay:.16s]">{lead}</p>
            {chips && chips.length > 0 && (
              <ul className="mt-7 flex animate-rise flex-wrap gap-2 [animation-delay:.22s]">
                {chips.map((c) => (
                  <li key={c} className="inline-flex items-center gap-2 rounded-full border-2 border-ink/25 px-4 py-1.5 text-[.88rem] font-semibold">
                    <Check size={15} strokeWidth={3} aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-9 flex animate-rise flex-wrap items-center gap-3 [animation-delay:.28s]">
              <InkButton href={primary.href}>{primary.label}</InkButton>
              {secondary && <LineButton href={secondary.href}>{secondary.label}</LineButton>}
            </div>
          </div>
          {aside && <div className="animate-rise [animation-delay:.3s] lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
    <TrustBar />
    </>
  );
}
