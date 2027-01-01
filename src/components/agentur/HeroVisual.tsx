import Image from 'next/image';
import { Check, type LucideIcon } from 'lucide-react';
import { IconBadge } from './IconBadge';
import { LoopVideo } from './LoopVideo';

export type Scene = 'fahrschule' | 'kanzlei' | 'allgemein';

const KANZLEI = ['anwaelte', 'rechtsanwaelte', 'kanzleien', 'steuerberater', 'notare', 'wirtschaftspruefer'];

/** Passender eigener Flyer zur Branche. */
export const sceneFor = (slug: string): Scene => (slug === 'fahrschulen' ? 'fahrschule' : KANZLEI.includes(slug) ? 'kanzlei' : 'allgemein');

type Props = { icon: LucideIcon; label: string; scene?: Scene; title?: string; items?: string[] };

/** Bild rechts im Kopf der Unterseiten: eigener Flyer, Anzeigenvideo, Icon und eine kurze Häkchenliste. */
export function HeroVisual({ icon, label, scene = 'allgemein', title = 'Das ist drin', items = [] }: Props) {
  const ad = scene === 'fahrschule' ? 'fahrschule' : 'allgemein';
  return (
    <div className="relative mx-auto aspect-[10/11] w-full max-w-[29rem] lg:max-w-none">
      <div className="absolute left-0 top-[16%] w-[46%] animate-float [animation-delay:-3s]">
        <Image src={`/arbeiten/flyer-${scene}.jpg`} alt="Flyer-Gestaltung von MONVEX" width={800} height={1134} priority sizes="(min-width:1024px) 20vw, 44vw" className="w-full -rotate-[9deg] rounded-lg shadow-lift" />
      </div>
      <div className="absolute right-0 top-[3%] w-[45%] animate-float">
        <div className="rotate-[4deg] overflow-hidden rounded-[2rem] border-[7px] border-ink bg-ink shadow-[0_50px_90px_-30px_rgba(0,0,0,.6)]">
          <LoopVideo src={`/arbeiten/anzeige-${ad}.mp4`} poster={`/arbeiten/anzeige-${ad}.jpg`} label="Anzeigenvideo von MONVEX" className="aspect-[9/16] w-full rounded-[1.5rem] object-cover" />
        </div>
      </div>
      <div className="absolute left-0 top-0 z-10 flex items-center gap-3 rounded-3xl bg-white p-3 shadow-lift sm:max-w-[53%] sm:pr-4">
        <IconBadge icon={icon} size="lg" tone="solid" />
        <span className="poster hidden min-w-0 hyphens-auto text-[1.25rem] [overflow-wrap:anywhere] sm:block">{label}</span>
      </div>
      {items.length > 0 && (
        <div className="absolute bottom-0 right-0 hidden w-[76%] rounded-3xl bg-white p-6 shadow-lift sm:block">
          <p className="font-mono text-[.66rem] font-bold uppercase tracking-[.18em] text-ember-deep">{title}</p>
          <ul className="mt-3 grid gap-2">
            {items.slice(0, 4).map((i) => (
              <li key={i} className="flex gap-2.5 text-[.95rem] font-semibold leading-snug">
                <Check size={17} strokeWidth={3} aria-hidden className="mt-0.5 shrink-0 text-ember" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
