'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { brands, brandStatusLabel, brandTypeLabel } from '@/data/brands';
import Image from 'next/image';
import { pillars, products } from '@/data/products';
import { AGENCY_BASE, adServices, servicePath } from '@/data/agency';
import { legal, type MegaId } from '@/data/site';
import { BrandLogo } from '@/components/brands/BrandLogo';
import { IconBadge } from '@/components/agentur/IconBadge';
import { serviceIcon } from '@/components/agentur/icons';

type PanelProps = { onNavigate: () => void };

const rise = (i: number) => ({ animationDelay: `${60 + i * 45}ms` });

function Col({ title, href, children }: { title: string; href?: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="flex items-center justify-between border-b border-line pb-3 font-mono text-[.66rem] uppercase tracking-[.18em] text-graphite">
        {title}
        {href && (
          <Link href={href} className="link-u flex items-center gap-1 text-ink">
            Alle <ArrowUpRight size={12} />
          </Link>
        )}
      </p>
      <ul className="mt-3 grid gap-0.5">{children}</ul>
    </div>
  );
}

function Item({ href, children, hint, onNavigate, i }: { href: string; children: React.ReactNode; hint?: string; onNavigate: () => void; i: number }) {
  return (
    <li className="animate-rise" style={rise(i)}>
      <Link href={href} onClick={onNavigate} className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-[.94rem] font-medium tracking-tight transition-colors hover:bg-paper">
        <span>{children}</span>
        <span className="flex items-center gap-2">
          {hint && <span className="hidden text-[.74rem] font-normal text-mute xl:inline">{hint}</span>}
          <ArrowUpRight size={14} className="text-mute opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:text-ember group-hover:opacity-100" />
        </span>
      </Link>
    </li>
  );
}

/** Mega-Menü „Brands“: die Marken als farbige Karten – automatisch aus data/brands.ts. */
function BrandsPanel({ onNavigate }: PanelProps) {
  return (
    <div className="grid gap-6">
      <div className="grid gap-3 lg:grid-cols-4">
        {brands.map((b, i) => (
          <Link
            key={b.slug}
            href={`/brands/${b.slug}`}
            onClick={onNavigate}
            className="group relative flex min-h-[188px] animate-rise flex-col justify-between overflow-hidden rounded-[22px] p-5 shadow-card ring-1 ring-black/5 transition-transform duration-500 ease-out hover:-translate-y-1"
            style={{ background: `linear-gradient(150deg, ${b.theme.bg}, ${b.theme.bg2})`, color: b.theme.fg, ...rise(i) }}
          >
            <span aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-80" style={{ background: b.theme.accent }} />
            <div className="relative flex items-start justify-between gap-2">
              <BrandLogo brand={b} className="[&>span:first-child]:!h-8 [&>span:first-child]:!w-8" />
              <span className="rounded-full border px-2.5 py-1 font-mono text-[.58rem] uppercase tracking-[.14em]" style={{ borderColor: `${b.theme.fg}33`, color: b.theme.muted }}>
                {brandStatusLabel[b.status]}
              </span>
            </div>
            <div className="relative">
              <p className="font-mono text-[.6rem] uppercase tracking-[.16em]" style={{ color: b.theme.accent }}>
                {b.category}
              </p>
              <p className="mt-1.5 text-[1.12rem] font-semibold leading-tight tracking-[-0.03em]">{b.tagline}</p>
              <p className="mt-3 flex items-center justify-between text-[.74rem]" style={{ color: b.theme.muted }}>
                {brandTypeLabel[b.type]}
                <span className="grid h-8 w-8 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45" style={{ background: b.theme.accent, color: b.theme.bg }}>
                  <ArrowUpRight size={15} />
                </span>
              </p>
            </div>
          </Link>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-[.9rem]">
        <p className="text-graphite">Eigene und geführte Marken unter einer Dachmarke. Das Portfolio wächst.</p>
        <div className="flex items-center gap-5 font-medium">
          <Link href="/#dachmarke" onClick={onNavigate} className="link-u">
            Die Dachmarke
          </Link>
          <Link href="/#projects" onClick={onNavigate} className="link-u">
            Selected Work
          </Link>
          <Link href="/brands" onClick={onNavigate} className="flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-white transition-colors hover:bg-ember">
            Alle Marken entdecken <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

/** Aufklappmenü „Leistungen“: nur die Werbe-Leistungen, groß und klar, daneben der Kontakt. */
function AgencyPanel({ onNavigate }: PanelProps) {
  const phone = legal.phone;
  return (
    <div className="grid gap-6 lg:grid-cols-[1.9fr_1fr]">
      <div className="flex flex-col justify-between">
        <ul className="grid grid-cols-2 gap-x-8">
          {adServices.map((s, i) => (
            <li key={s.slug} className="animate-rise border-b border-line" style={rise(i)}>
              <Link href={servicePath(s.slug)} onClick={onNavigate} className="group flex items-center justify-between gap-3 py-2.5">
                <span className="flex min-w-0 items-center gap-3">
                  <IconBadge icon={serviceIcon(s.slug)} size="sm" className="transition-colors group-hover:bg-ember group-hover:text-white" />
                  <span className="poster text-[1.65rem] transition-colors group-hover:text-ember">{s.name}</span>
                </span>
                <ArrowUpRight size={19} aria-hidden className="shrink-0 text-mute transition-all duration-300 group-hover:rotate-45 group-hover:text-ember" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[.95rem] font-semibold">
          <Link href={`${AGENCY_BASE}/leistungen`} onClick={onNavigate} className="link-u">
            Alle Leistungen
          </Link>
          <Link href="/website-check" onClick={onNavigate} className="link-u">
            Kostenloser Website-Check
          </Link>
        </div>
      </div>

      <div className="flex animate-rise flex-col justify-between rounded-[24px] bg-ember p-7 text-ink" style={rise(2)}>
        <p className="poster text-[3.4rem]">
          Was hast du <span className="block text-white">vor?</span>
        </p>
        <div className="mt-8">
          <Link href="/#kontakt" onClick={onNavigate} className="group flex items-center justify-between gap-3 rounded-full bg-ink py-2 pl-6 pr-2 font-semibold text-white">
            Kontaktiere uns
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ember transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight size={17} aria-hidden />
            </span>
          </Link>
          {phone && (
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="mt-4 block text-center font-semibold">
              {phone}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/** Mega-Menü „Produkte“: echte Vorschaubilder (BusOS-Demo-Screenshot, EasyKFZ24-Live-Aufnahme). Keine erfundenen Bilder. */
function ProductsPanel({ onNavigate }: PanelProps) {
  const previews: Record<string, { src: string; alt: string; w: number; h: number }> = {
    busos: { src: '/products/busos/desktop.webp', alt: 'Vorschau: MONVEX BusOS Desktop im Demo-Betrieb', w: 1440, h: 900 },
    easykfz24: { src: '/products/easykfz24/desktop.webp', alt: 'Vorschau: EasyKFZ24 Website', w: 1800, h: 813 },
  };
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr_.62fr]">
      {products.map((pr, i) => {
        const im = previews[pr.slug];
        return (
          <Link
            key={pr.slug}
            href={pr.href}
            onClick={onNavigate}
            className="group relative flex animate-rise flex-col overflow-hidden rounded-[24px] border p-4 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-lift"
            style={{ background: `linear-gradient(160deg,${pr.theme.soft},${pr.theme.bg})`, borderColor: pr.theme.line, ...rise(i) }}
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-card">
              <Image src={im.src} alt={im.alt} width={im.w} height={im.h} sizes="320px" className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${pr.slug === 'easykfz24' ? 'object-left-top' : 'object-top'}`} />
            </div>
            <div className="mt-4 flex items-start justify-between gap-3 px-1">
              <div>
                <p className="text-[1.25rem] font-semibold tracking-[-0.03em]" style={{ color: pr.theme.ink }}>{pr.name}</p>
                <p className="mt-0.5 text-[.88rem] leading-snug text-graphite">{pr.tagline}</p>
              </div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45" style={{ background: pr.theme.accent, color: '#fff' }}>
                <ArrowUpRight size={16} />
              </span>
            </div>
            <span className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-2.5 py-1 font-mono text-[.58rem] uppercase tracking-[.14em]" style={{ color: pr.theme.ink }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: pr.status.tone === 'live' ? pr.theme.accent : '#E0A100' }} />
              {pr.status.label}
            </span>
          </Link>
        );
      })}

      <div className="flex animate-rise flex-col justify-between rounded-[24px] border border-line bg-paper p-5" style={rise(2)}>
        <div>
          <p className="border-b border-line pb-3 font-mono text-[.66rem] uppercase tracking-[.18em] text-graphite">Drei Bereiche</p>
          <ul className="mt-3 grid gap-0.5">
            {pillars.map((x) => (
              <Item key={x.id} href={x.href} onNavigate={onNavigate} i={2}>{x.title}</Item>
            ))}
          </ul>
        </div>
        <div className="mt-5 grid gap-2">
          <Link href="/produkte/busos#demo" onClick={onNavigate} className="flex items-center justify-between rounded-full border border-line bg-white px-4 py-2.5 text-[.86rem] font-medium transition-colors hover:border-ink">
            BusOS-Demo anfragen <ArrowUpRight size={14} />
          </Link>
          <a href="https://easykfz24.de/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-full border border-line bg-white px-4 py-2.5 text-[.86rem] font-medium transition-colors hover:border-ink">
            easykfz24.de besuchen <ArrowUpRight size={14} />
          </a>
          <Link href="/produkte" onClick={onNavigate} className="flex items-center justify-between rounded-full bg-ink px-4 py-3 text-[.9rem] font-medium text-white transition-colors hover:bg-ember">
            Alle Produkte <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function MegaPanel({ id, onNavigate }: { id: MegaId } & PanelProps) {
  if (id === 'products') return <ProductsPanel onNavigate={onNavigate} />;
  return id === 'brands' ? <BrandsPanel onNavigate={onNavigate} /> : <AgencyPanel onNavigate={onNavigate} />;
}
