import type { Metadata } from 'next';
import { Gauge, Handshake, Search, Smartphone, Sparkles } from 'lucide-react';
import { SiteCheckTool } from '@/components/sections/SiteCheckTool';
import { Reveal } from '@/components/ui/Reveal';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_URL } from '@/data/site';
import { agencyMetadata, breadcrumbSchema, webPageSchema } from '@/lib/agency-seo';

const PATH = '/website-check';
const TITLE = 'KI-Website-Check: Ihre Website in 30 Sekunden prüfen';
const DESC = 'Kostenloser Website-Check mit KI-Auswertung: Technik, Mobil, SEO und Vertrauen Ihrer Website werden automatisch geprüft, inklusive konkreter Verbesserungen. Von MONVEX aus Bremen.';

export const metadata: Metadata = agencyMetadata({ title: TITLE, description: DESC, path: PATH });

const POINTS = [
  { icon: Gauge, t: 'Technik: HTTPS, Tempo, Sicherheit' },
  { icon: Smartphone, t: 'Mobil: Darstellung auf dem Smartphone' },
  { icon: Search, t: 'SEO: Titel, Überschriften, Sitemap' },
  { icon: Handshake, t: 'Vertrauen: Kontakt, Impressum, Datenschutz' },
  { icon: Sparkles, t: 'KI: individuelle Einschätzung und 3 Verbesserungen' },
];

export default function WebsiteCheckPage() {
  const crumbs = [{ name: 'MONVEX', path: '/' }, { name: 'Website-Check', path: PATH }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), webPageSchema({ name: TITLE, description: DESC, path: PATH }), { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'KI-Website-Check', url: `${SITE_URL}${PATH}`, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'de-DE', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, provider: { '@id': `${SITE_URL}/#organization` } }]} />
      <section className="relative overflow-hidden bg-paper pb-28">
        <div className="bg-ember pb-24 pt-32 sm:pt-40">
          <div className="shell mx-auto max-w-4xl text-center">
            <p className="eyebrow flex items-center justify-center gap-3 !text-ink"><span className="rounded-full bg-ink px-3 py-1.5 text-[.66rem] font-medium text-white">Kostenlos</span> KI-Website-Check</p>
            <h1 className="poster mt-6 text-[clamp(3.2rem,1.4rem+7vw,7.4rem)]">Wie gut ist Ihre Website <span className="text-white">wirklich?</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-lead font-medium text-ink">Adresse eingeben, 30 Sekunden warten, fertig: Sie erhalten eine Bewertung mit Punktzahl und eine KI-Einschätzung mit drei konkreten Verbesserungen.</p>
          </div>
        </div>
        <div className="shell">
          <div className="-mt-10"><SiteCheckTool /></div>
          <Reveal className="mx-auto mt-20 max-w-4xl">
            <h2 className="eyebrow text-center">Das wird geprüft</h2>
            <ul className="mt-6 flex flex-wrap justify-center gap-2">
              {POINTS.map((p) => (<li key={p.t} className="flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2.5 text-[.9rem] font-medium text-graphite"><p.icon size={17} aria-hidden className="text-ember" /> {p.t}</li>))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
