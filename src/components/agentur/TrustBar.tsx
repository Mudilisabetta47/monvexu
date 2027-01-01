import { FileCheck2, MapPin, ShieldCheck, UserRound } from 'lucide-react';
import { IconBadge } from './IconBadge';

/** Vertrauensleiste. Nur Aussagen, die an anderer Stelle der Website schon so stehen – keine Zahlen, keine Siegel. */
export function TrustBar({ du = false }: { du?: boolean }) {
  const items = [
    { icon: UserRound, t: 'Persönlicher Ansprechpartner', d: du ? 'Du sprichst direkt mit uns.' : 'Sie sprechen direkt mit uns.' },
    { icon: FileCheck2, t: 'Angebot vor dem Start', d: du ? 'Du weißt vorher, was gemacht wird.' : 'Sie wissen vorher, was gemacht wird.' },
    { icon: MapPin, t: 'Aus Bremen', d: 'Vor Ort im Nordwesten, digital deutschlandweit.' },
    { icon: ShieldCheck, t: 'Ehrlich beraten', d: 'Keine Ranking-Versprechen, keine gekauften Bewertungen.' },
  ];
  return (
    <div className="border-b border-line bg-white">
      <ul className="shell grid gap-x-8 gap-y-7 py-9 sm:grid-cols-2 sm:py-11 lg:grid-cols-4">
        {items.map((x) => (
          <li key={x.t} className="flex items-start gap-4">
            <IconBadge icon={x.icon} />
            <span className="min-w-0">
              <span className="block text-[1.05rem] font-bold leading-tight tracking-tight">{x.t}</span>
              <span className="mt-1 block text-[.92rem] leading-snug text-graphite">{x.d}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
