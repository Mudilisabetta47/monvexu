import { Image, MonitorSmartphone, MousePointerClick, Newspaper, Palette, ThumbsUp, Truck, type LucideIcon } from 'lucide-react';

const ITEMS: { t: string; icon: LucideIcon }[] = [
  { t: 'Logos', icon: Palette },
  { t: 'Websites', icon: MonitorSmartphone },
  { t: 'Social Media', icon: ThumbsUp },
  { t: 'Google Ads', icon: MousePointerClick },
  { t: 'Flyer', icon: Newspaper },
  { t: 'Plakate', icon: Image },
  { t: 'Fahrzeugbeschriftung', icon: Truck },
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {ITEMS.map(({ t, icon: Icon }) => (
        <li key={t} className="flex items-center gap-4 px-5 sm:px-8">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ember sm:h-14 sm:w-14">
            <Icon aria-hidden className="h-5 w-5 sm:h-7 sm:w-7" strokeWidth={2} />
          </span>
          <span className="poster text-[clamp(1.9rem,1rem+2.4vw,3.2rem)]">{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Schräges Laufband zwischen Startbild und Vertrauensleiste. */
export function Band() {
  return (
    <div className="relative z-10 -mt-9 overflow-x-clip py-2 sm:-mt-11">
      <div className="-mx-[2%] -rotate-[1.6deg] bg-ink py-4 text-white shadow-lift sm:py-5">
        <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex shrink-0 animate-ticker group-hover:[animation-play-state:paused]">
            <Row />
            <Row hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
