import type { Metadata } from 'next';
import { AgencyHero } from '@/components/agency/AgencyHero';
import { AgencyCta } from '@/components/agency/AgencyCta';
import { Block } from '@/components/agency/Sections';
import { JsonLd } from '@/components/ui/JsonLd';
import { AGENCY_BASE } from '@/data/agency';
import { ServiceGrid } from '@/components/agentur/ServiceGrid';
import { HeroVisual } from '@/components/agentur/HeroVisual';
import { Megaphone } from 'lucide-react';
import { agencyMetadata, breadcrumbSchema, webPageSchema } from '@/lib/agency-seo';

const PATH = `${AGENCY_BASE}/leistungen`;
const TITLE = 'Leistungen der Werbeagentur MONVEX im Überblick';
const DESC =
  'Alle Leistungen der Werbeagentur MONVEX: Webdesign, Webentwicklung, SEO, Google Ads, Social Media, Branding, Print, Fahrzeugbeschriftung, E-Commerce und Betreuung.';

export const metadata: Metadata = agencyMetadata({ title: TITLE, description: DESC, path: PATH });

export default function LeistungenPage() {
  const crumbs = [
    { name: 'MONVEX', path: '/' },
    { name: 'Werbeagentur', path: AGENCY_BASE },
    { name: 'Leistungen', path: PATH },
  ];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), webPageSchema({ name: TITLE, description: DESC, path: PATH })]} />
      <AgencyHero crumbs={crumbs} eyebrow="Leistungen" h1="Leistungen der Werbeagentur MONVEX" lead="Von der Marke über die Website bis zur laufenden Betreuung: Hier finden Sie alle Leistungen mit Details, Ablauf und häufigen Fragen." aside={<HeroVisual icon={Megaphone} label="Leistungen" />} />
      <Block tone="white" className="!pt-14">
        <ServiceGrid all />
      </Block>
      <AgencyCta headline="Welche Leistung passt zu Ihnen?" text="Erzählen Sie uns von Ihrem Vorhaben. Wir empfehlen, was wirklich sinnvoll ist – und was nicht." topic="Leistungsanfrage" />
    </>
  );
}
