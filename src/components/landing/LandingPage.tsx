import Link from 'next/link';
import {
  CalendarCheck, Check, CircleHelp, ClipboardCheck, FileCheck2, Handshake, Images, Info, Link2, ListChecks, MapPin, MessageCircle, MessageSquare, Phone, Plus, Rocket, Search, ShieldCheck, Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { IconBadge } from '@/components/agentur/IconBadge';
import { TrustBar } from '@/components/agentur/TrustBar';
import { InkButton, LineButton } from '@/components/agentur/Buttons';
import { ContactBlock } from '@/components/agentur/ContactBlock';
import { LoopVideo } from '@/components/agentur/LoopVideo';
import { JsonLd } from '@/components/ui/JsonLd';
import { faqSchema, serviceSchema } from '@/lib/agency-seo';
import { legal } from '@/data/site';
import { PRICE_FROM, landingProcess, type BenefitIcon, type Landing } from '@/data/landing';

const tel = `tel:+49${(legal.phone ?? '').replace(/\D/g, '').replace(/^0/, '')}`;
const h2 = 'poster text-[clamp(2.8rem,1.4rem+5vw,6rem)]';

const BENEFIT_ICONS: Record<BenefitIcon, LucideIcon> = {
  search: Search, form: ClipboardCheck, phone: Smartphone, trust: Handshake, shield: ShieldCheck, info: Info,
  calendar: CalendarCheck, message: MessageSquare, images: Images, pin: MapPin, list: ListChecks, link: Link2,
};
const STEP_ICONS = [MessageCircle, FileCheck2, Rocket];

/** Kurze Anzeigen-Landingpage im Stil der Startseite: H1 mit Suchbegriff, drei Vorteile, drei Schritte, Formular, FAQ. Mobil zuerst. */
export function LandingPage({ l }: { l: Landing }) {
  const ad = l.slug === 'fahrschule' ? 'fahrschule' : 'allgemein';
  return (
    <>
      <JsonLd data={[serviceSchema({ name: l.title, description: l.description, path: `/lp/${l.slug}`, serviceType: `Website erstellen für ${l.name}` }), faqSchema(l.faq)]} />

      <section className="relative isolate overflow-hidden bg-ember pb-16 pt-[108px] text-ink sm:pb-24 sm:pt-[132px]">
        <div aria-hidden className="pointer-events-none absolute -right-[14%] -top-[24%] -z-10 aspect-square w-[min(62rem,115vw)] rounded-full bg-[radial-gradient(circle_at_35%_35%,#ff8a5c,transparent_68%)]" />
        <div className="shell grid items-center gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
          <div className="min-w-0">
            <h1 className="poster animate-rise text-[clamp(2.7rem,1.2rem+5.6vw,6.4rem)] [overflow-wrap:anywhere]">{l.h1}</h1>
            <p className="mt-6 max-w-2xl animate-rise text-[clamp(1.15rem,1rem+.6vw,1.4rem)] font-semibold leading-snug [animation-delay:.1s]">{l.lead}</p>
            {PRICE_FROM && <p className="mt-5 animate-rise text-[1.15rem] font-bold [animation-delay:.14s]">{PRICE_FROM}</p>}
            <div className="mt-9 flex animate-rise flex-wrap items-center gap-3 [animation-delay:.2s]">
              <InkButton href="#anfrage">Kontaktiere uns</InkButton>
              <LineButton href={tel}>
                <Phone size={18} aria-hidden /> {legal.phone}
              </LineButton>
            </div>
          </div>
          <div className="mx-auto w-[66%] max-w-[18rem] lg:w-full">
            <div className="rotate-3 overflow-hidden rounded-[2.4rem] border-[8px] border-ink bg-ink shadow-[0_50px_90px_-30px_rgba(0,0,0,.6)]">
              <LoopVideo src={`/arbeiten/anzeige-${ad}.mp4`} poster={`/arbeiten/anzeige-${ad}.jpg`} label="Anzeigenvideo von MONVEX" className="aspect-[9/16] w-full rounded-[1.9rem] object-cover" />
            </div>
          </div>
        </div>
      </section>

      <TrustBar du />

      <section className="bg-paper py-16 sm:py-24">
        <div className="shell">
          <h2 className={h2}>
            Was du <span className="text-ember">bekommst.</span>
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {l.benefits.map((b) => (
              <li key={b.t} className="rounded-[28px] bg-white p-7 shadow-card sm:p-9">
                <IconBadge icon={BENEFIT_ICONS[b.icon]} size="lg" tone="solid" />
                <h3 className="poster mt-7 text-[clamp(1.9rem,1.4rem+1vw,2.4rem)]">{b.t}</h3>
                <p className="mt-3 leading-relaxed text-graphite">{b.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="shell">
          <h2 className={h2}>
            So einfach <span className="text-ember">geht&rsquo;s.</span>
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {landingProcess.map((s, i) => (
              <li key={s.n} className="rounded-[28px] bg-paper p-7 sm:p-9">
                <div className="flex items-start justify-between">
                  <span aria-hidden className="poster text-[6rem] text-ember">
                    {s.n}
                  </span>
                  <IconBadge icon={STEP_ICONS[i]} size="lg" tone="solid" />
                </div>
                <h3 className="poster mt-6 text-[clamp(1.9rem,1.4rem+1vw,2.4rem)]">{s.t}</h3>
                <p className="mt-3 leading-relaxed text-graphite">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBlock
        id="anfrage"
        du
        topic={`Anzeigen-Landingpage: ${l.name}`}
        title={<>Kontaktiere <span className="block text-white">uns.</span></>}
        text="Ein paar Stichpunkte genügen. Du bekommst ein Angebot, bevor irgendetwas startet."
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="shell max-w-3xl">
          <IconBadge icon={CircleHelp} size="lg" tone="solid" className="mb-6" />
          <h2 className="poster text-[clamp(2.4rem,1.4rem+3vw,4rem)]">Häufige Fragen</h2>
          <div className="mt-8 border-t-2 border-ink">
            {l.faq.map((f) => (
              <details key={f.q} className="group border-b-2 border-ink py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1.12rem] font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink transition-transform duration-300 group-open:rotate-45">
                    <Plus size={17} />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-graphite">{f.a}</p>
              </details>
            ))}
          </div>
          <Link href={l.more.href} className="link-u mt-10 inline-block font-semibold">
            {l.more.label}
          </Link>
        </div>
      </section>

      {/* Mobile: feste Leiste mit Anruf und Anfrage */}
      <div className="fixed inset-x-0 bottom-0 z-[80] flex gap-2 border-t border-black/10 bg-white/95 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a href={tel} className="flex min-h-[3rem] flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink font-semibold text-ink">
          <Phone size={17} aria-hidden /> Anrufen
        </a>
        <a href="#anfrage" className="flex min-h-[3rem] flex-[1.4] items-center justify-center rounded-full bg-ember font-semibold text-white">
          Kontaktiere uns
        </a>
      </div>
      <div aria-hidden className="h-[4.5rem] bg-paper md:hidden" />
    </>
  );
}
