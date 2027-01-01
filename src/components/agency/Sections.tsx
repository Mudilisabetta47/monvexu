import Link from 'next/link';
import {
  ArrowUpRight, Check, CircleAlert, CircleHelp, Hammer, Layers, LifeBuoy, Lightbulb, MapPin, MessageCircle, PenTool, Plus, Rocket, ShieldCheck, Sparkles,
} from 'lucide-react';
import { IconBadge } from '@/components/agentur/IconBadge';
import { serviceIcon } from '@/components/agentur/icons';
import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { getService, servicePath } from '@/data/agency';
import type { Example, Faq, Problem, Solution } from '@/data/agency';
import { cn } from '@/lib/cn';

/** Sektionsrahmen mit einheitlichem Abstand. */
export function Block({ id, children, tone = 'paper', className }: { id?: string; children: ReactNode; tone?: 'paper' | 'white' | 'ink'; className?: string }) {
  return (
    <section id={id} className={cn('relative py-20 sm:py-28', tone === 'white' && 'bg-white', tone === 'ink' && 'bg-ink text-white', className)}>
      {tone === 'white' && <div className="hairline absolute inset-x-0 top-0" />}
      <div className="shell">{children}</div>
    </section>
  );
}

export function ProblemGrid({ title, items, index = '01' }: { title: string; items: Problem[]; index?: string }) {
  return (
    <Block>
      <SectionHead index={index} label="Ausgangslage" title={title} />
      <div className={cn('mt-12 grid gap-4 md:grid-cols-2 lg:gap-5', items.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
        {items.map((p, i) => (
          <Reveal key={p.title} delay={(i % 4) * 0.06}>
            <div className="h-full rounded-[28px] bg-white p-7 shadow-card">
              <IconBadge icon={CircleAlert} size="lg" tone="ink" />
              <h3 className="poster mt-6 hyphens-auto text-[1.85rem] [overflow-wrap:anywhere]">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-graphite">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Block>
  );
}

export function SolutionGrid({ title, items, index = '02', intro }: { title: string; items: Solution[]; index?: string; intro?: string }) {
  return (
    <Block tone="white">
      <SectionHead index={index} label="MONVEX Lösungen" title={title}>
        {intro}
      </SectionHead>
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {items.map((s, i) => {
          const svc = getService(s.service);
          return (
            <Reveal key={s.title} delay={(i % 3) * 0.07}>
              <Link href={servicePath(s.service)} className="group flex h-full flex-col rounded-[28px] border-2 border-transparent bg-paper p-7 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-ink hover:bg-white hover:shadow-lift">
                <IconBadge icon={serviceIcon(s.service)} size="lg" tone="solid" className="transition-transform duration-500 group-hover:-rotate-6" />
                <span className="mt-6 font-mono text-[.68rem] font-bold uppercase tracking-[.16em] text-ember-deep">{svc?.name ?? s.service}</span>
                <h3 className="poster mt-2 hyphens-auto text-[2rem] [overflow-wrap:anywhere]">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-graphite">{s.text}</p>
                <span className="mt-auto flex items-center gap-2 pt-7 text-[.95rem] font-semibold group-hover:text-ember-deep">
                  Mehr zur Leistung <ArrowUpRight size={17} aria-hidden className="transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Block>
  );
}

export function ExampleList({ title, items, index = '03', note }: { title: string; items: Example[]; index?: string; note?: string }) {
  return (
    <Block tone="ink">
      <SectionHead index={index} label="Umsetzungen" title={title} dark>
        {note ?? 'Beispielhafte Umsetzungen aus unserem Leistungsspektrum – keine Kundenreferenzen.'}
      </SectionHead>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {items.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.08}>
            <article className="h-full rounded-[24px] border border-white/12 bg-white/[.04] p-7 transition-colors duration-500 hover:bg-white/[.08]">
              <IconBadge icon={Lightbulb} tone="solid" />
              <h3 className="mt-6 text-[1.25rem] font-semibold tracking-tight">{e.title}</h3>
              <p className="mt-3 leading-relaxed text-white/65">{e.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Block>
  );
}

const STEPS = [
  { icon: MessageCircle, t: 'Erstgespräch', d: 'Wir hören zu: Ziele, Zielgruppe, Ausgangslage und Wünsche.' },
  { icon: PenTool, t: 'Konzept', d: 'Struktur, Inhalte und Design werden abgestimmt – mit klarem Angebot.' },
  { icon: Hammer, t: 'Umsetzung', d: 'Gestaltung und Entwicklung in überschaubaren Schritten mit Abnahmen.' },
  { icon: Rocket, t: 'Launch', d: 'Technischer Start, Tracking, Suchmaschinen-Anmeldung und Übergabe.' },
  { icon: LifeBuoy, t: 'Betreuung', d: 'Wartung, Auswertung und Weiterentwicklung – auf Wunsch dauerhaft.' },
];

export function ProcessSteps({ index = '04' }: { index?: string }) {
  return (
    <Block>
      <SectionHead index={index} label="Ablauf" title={'In fünf Schritten\nzum *Ergebnis.*'} />
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.t} delay={i * 0.07}>
            <div className="h-full rounded-[28px] bg-white p-6 shadow-card">
              <div className="flex items-start justify-between gap-2">
                <span aria-hidden className="poster text-[4.6rem] text-ember">
                  {i + 1}
                </span>
                <IconBadge icon={s.icon} tone="solid" />
              </div>
              <h3 className="poster mt-5 text-[1.75rem]">{s.t}</h3>
              <p className="mt-2 text-[.95rem] leading-relaxed text-graphite">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Block>
  );
}

const WHY = [
  { icon: Layers, t: 'Marke, Technik und Marketing unter einem Dach', d: 'Design, Entwicklung und Sichtbarkeit greifen ineinander, statt bei drei Dienstleistern zu liegen.' },
  { icon: Sparkles, t: 'Wir betreiben selbst digitale Marken', d: 'MONVEX führt eigene Marken wie Boundforfuture und GoKlinik. Sie erhalten Praxis statt Theorie.' },
  { icon: MapPin, t: 'Agentur mit Sitz in Bremen', d: 'Persönliche Termine im Nordwesten sind möglich; Zusammenarbeit funktioniert bundesweit digital.' },
  { icon: ShieldCheck, t: 'Substanz statt Massenware', d: 'Keine austauschbaren Textbausteine, keine gekauften Bewertungen, keine Ranking-Versprechen.' },
];

export function WhyMonvex({ index = '05' }: { index?: string }) {
  return (
    <Block tone="white">
      <SectionHead index={index} label="Warum MONVEX" title={'Eine Agentur,\ndie *mitdenkt.*'} />
      <ul className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2">
        {WHY.map((w, i) => (
          <Reveal as="li" key={w.t} delay={(i % 2) * 0.08} className="flex gap-5 border-t border-line pt-6">
            <IconBadge icon={w.icon} />
            <div>
              <h3 className="text-[1.15rem] font-semibold tracking-tight">{w.t}</h3>
              <p className="mt-2 leading-relaxed text-graphite">{w.d}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Block>
  );
}

/** FAQ als <details>: funktioniert ohne JavaScript, Antworten stehen vollständig im HTML. */
export function FaqList({ title = 'Häufige Fragen', items, index = '06' }: { title?: string; items: Faq[]; index?: string }) {
  return (
    <Block>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <IconBadge icon={CircleHelp} size="lg" tone="solid" className="mb-6" />
          <p className="eyebrow flex items-center gap-3">
            <span className="text-ember">{index}</span>
            <span className="h-px w-10 bg-ink/25" />
            FAQ
          </p>
          <h2 className="poster mt-4 hyphens-auto text-[clamp(2.4rem,1.4rem+2.6vw,3.6rem)] [overflow-wrap:anywhere]">{title}</h2>
        </div>
        <div className="border-t-2 border-ink lg:col-span-8">
          {items.map((f) => (
            <details key={f.q} className="group border-b-2 border-ink py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.12rem] font-semibold tracking-tight marker:content-none [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink transition-transform duration-500 group-open:rotate-45 group-open:border-ember group-open:bg-ember group-open:text-white">
                  <Plus size={18} />
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-graphite">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Block>
  );
}

export function Compliance({ text }: { text: string }) {
  return (
    <div className="shell">
      <aside className="rounded-[20px] border border-line bg-white p-6 text-[.92rem] leading-relaxed text-graphite">
        <p className="mb-2 flex items-center gap-2 font-mono text-[.68rem] font-bold uppercase tracking-[.16em] text-ember-deep">
          <ShieldCheck size={17} aria-hidden /> Hinweis
        </p>
        {text}
      </aside>
    </div>
  );
}

export type LinkGroup = { title: string; links: { label: string; href: string; hint?: string }[] };

/** Interne Verlinkung: Gruppen von Links zu Leistungen, Branchen und Regionen – als kompakte Knöpfe. */
export function RelatedLinks({ groups }: { groups: LinkGroup[] }) {
  const valid = groups.filter((g) => g.links.length > 0);
  if (valid.length === 0) return null;
  return (
    <Block tone="white" className="!py-16">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {valid.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h2 className="poster text-[1.7rem]">{g.title}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center gap-2 rounded-full border-2 border-ink/10 bg-paper py-2 pl-3.5 pr-4 text-[.9rem] font-semibold transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white">
                    <ArrowUpRight size={15} aria-hidden className="shrink-0 text-ember transition-transform duration-500 group-hover:rotate-45" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </Block>
  );
}
