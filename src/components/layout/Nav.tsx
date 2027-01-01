'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import { m } from 'framer-motion';
import { ArrowUpRight, Building2, ChevronDown, Handshake, Images, Megaphone, Menu, X, type LucideIcon } from 'lucide-react';
import { MonvexLogo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { serviceIcon } from '@/components/agentur/icons';
import { MegaPanel } from './MegaMenu';
import { getLenis } from './SmoothScroll';
import { adServices, servicePath } from '@/data/agency';
import { brands } from '@/data/brands';
import { products } from '@/data/products';
import { legal, nav, type MegaId } from '@/data/site';
import { EASE } from '@/lib/motion';
import { cn } from '@/lib/cn';

const NAV_ICONS: Record<string, LucideIcon> = { Leistungen: Megaphone, Arbeiten: Images, Kunden: Handshake, Branchen: Building2 };

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (v) => {
    setScrolled(v > 24);
    setOnDark(false);
  });

  useEffect(() => {
    setOpen(false);
    setOnDark(false);
  }, [pathname]);
  const [mega, setMega] = useState<MegaId | null>(null);
  const [mobileSub, setMobileSub] = useState<MegaId | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openMega = useCallback((id: MegaId) => {
    clearTimeout(closeTimer.current);
    setMega(id);
  }, []);
  const closeMegaSoon = useCallback(() => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(null), 160);
  }, []);
  const closeMegaNow = useCallback(() => {
    clearTimeout(closeTimer.current);
    setMega(null);
  }, []);
  useEffect(() => closeMegaNow(), [pathname, closeMegaNow]);
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMegaNow();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mega, closeMegaNow]);
  const dark = onDark || open;

  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      getLenis()?.start();
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] px-3 pt-2.5 sm:px-5 sm:pt-3">
        <div
          className={cn(
            'pointer-events-auto relative mx-auto max-w-[1240px] rounded-full pl-5 pr-1.5 ring-1 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow] duration-500 sm:pl-7',
            dark
              ? 'bg-ink ring-white/10'
              : scrolled
                ? 'bg-white/95 shadow-[0_14px_40px_-16px_rgba(10,10,15,.45)] ring-black/[.06]'
                : 'bg-white/[.93] shadow-[0_10px_34px_-18px_rgba(10,10,15,.4)] ring-black/[.05]',
          )}
          onMouseEnter={() => clearTimeout(closeTimer.current)} onMouseLeave={closeMegaSoon}>
        <m.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="flex w-full items-center justify-between py-1.5"
        >
          <Link href="/" aria-label="MONVEX – Startseite" data-cursor="Home">
            <MonvexLogo className="h-[26px]" invert={dark} />
          </Link>

          <nav aria-label="Hauptnavigation" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const isOpen = mega === item.mega && !!item.mega;
              const base = cn(
                'poster group relative flex items-center gap-1 rounded-full px-3 py-2 text-[1.4rem] !leading-none transition-colors xl:px-4',
                dark ? 'text-white/85 hover:text-white' : 'text-ink hover:text-ember',
                isOpen && (dark ? '!text-white' : '!text-ember'),
              );
              const underline = (
                <span className={cn('absolute -bottom-1.5 left-0 h-[3px] w-full origin-left rounded-full bg-ember transition-transform duration-500 ease-out', isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100')} />
              );
              if (!item.mega) {
                return (
                  <Link key={item.href} href={item.href} onMouseEnter={closeMegaSoon} onFocus={closeMegaNow} className={base}>
                    <span className="relative flex items-center gap-2">
                      <NavIcon label={item.label} />
                      {item.label}
                      {underline}
                    </span>
                  </Link>
                );
              }
              const id = item.mega;
              return (
                <div key={item.href} className="relative flex items-center" onMouseEnter={() => openMega(id)}>
                  <Link href={item.href} className={base} onClick={closeMegaNow} onFocus={() => openMega(id)}>
                    <span className="relative flex items-center gap-2">
                      <NavIcon label={item.label} />
                      {item.label}
                      {underline}
                    </span>
                  </Link>
                  <button
                    type="button"
                    aria-label={`${item.label}-Menü ${isOpen ? 'schließen' : 'öffnen'}`}
                    aria-expanded={isOpen}
                    aria-controls={`mega-${id}`}
                    onClick={() => (isOpen ? closeMegaNow() : openMega(id))}
                    className={cn('-ml-3 grid h-7 w-7 place-items-center rounded-full transition-colors', dark ? 'text-white/60 hover:text-white' : 'text-mute hover:text-ink')}
                  >
                    <ChevronDown size={14} className={cn('transition-transform duration-500 ease-out', isOpen && 'rotate-180')} />
                  </button>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Button href="/#kontakt" magnetic={false} variant={dark ? 'light' : 'primary'} className={cn('!rounded-full !py-1 !pl-6 !pr-1 text-[.95rem] !font-semibold [&>span:last-child]:!h-10 [&>span:last-child]:!w-10 [&>span:last-child]:!rounded-full', !dark && '!bg-ember hover:!bg-ink')}>
                Kontaktiere uns
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
              className={cn("relative grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden", dark ? "bg-white text-ink hover:bg-ember hover:text-white" : "bg-ink text-white hover:bg-ember")}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </m.div>

        {/* Mega-Menü */}
        <AnimatePresence>
          {mega && (
            <m.div
              key={mega}
              id={`mega-${mega}`}
              role="region"
              aria-label={mega === 'brands' ? 'Marken' : mega === 'products' ? 'Produkte' : 'Leistungen'}
              initial={{ opacity: 0, y: -10, scale: 0.985, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, scale: 0.99, filter: 'blur(4px)', transition: { duration: 0.18 } }}
              transition={{ duration: 0.45, ease: EASE }}
              className="absolute inset-x-0 top-full z-10 hidden origin-top pt-3 lg:block"
            >
              <div className="rounded-[1.75rem] border border-line bg-white p-6 text-ink shadow-[0_30px_80px_-30px_rgba(10,31,60,.45),0_4px_14px_rgba(10,31,60,.08)] xl:p-8">
                <MegaPanel id={mega} onNavigate={closeMegaNow} />
              </div>
            </m.div>
          )}
        </AnimatePresence>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Menü"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-ember px-6 pb-8 pt-24 text-ink lg:hidden"
          >
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(circle_at_80%_10%,#ff8a5c,transparent_65%)]" />
            <nav aria-label="Mobile Navigation" className="relative flex flex-1 flex-col justify-center gap-1 py-6">
              {nav.map((item, i) => {
                const sub = item.mega === mobileSub;
                  const links =
                  item.mega === 'agency'
                    ? [...adServices.map((x) => ({ label: x.name, href: servicePath(x.slug), icon: serviceIcon(x.slug) })), { label: 'Alle Leistungen', href: '/werbeagentur/leistungen', icon: ArrowUpRight }]
                    : item.mega === 'products'
                      ? [...products.map((pr) => ({ label: pr.name, href: pr.href })), { label: 'Alle Produkte', href: '/produkte' }]
                      : item.mega === 'brands'
                        ? [...brands.map((b) => ({ label: b.name, href: `/brands/${b.slug}` })), { label: 'Alle Marken', href: '/brands' }]
                        : [];
                return (
                  <div key={item.href}>
                    <div className="overflow-hidden">
                      <m.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.07 }} className="flex items-center justify-between gap-3">
                        <Link href={item.href} onClick={() => setOpen(false)} className="poster flex min-w-0 items-center gap-3 py-2 text-[clamp(2.5rem,11vw,5rem)]">
                                                    {(() => {
                            const Icon = NAV_ICONS[item.label];
                            return Icon ? (
                              <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink text-white">
                                <Icon size={23} strokeWidth={1.9} />
                              </span>
                            ) : null;
                          })()}
                          {item.label}
                        </Link>
                        {item.mega && (
                          <button
                            type="button"
                            aria-expanded={sub}
                            aria-label={`${item.label}: Unterpunkte ${sub ? 'einklappen' : 'ausklappen'}`}
                            onClick={() => setMobileSub(sub ? null : (item.mega as MegaId))}
                            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink text-ink"
                          >
                            <ChevronDown size={18} className={cn('transition-transform duration-500', sub && 'rotate-180')} />
                          </button>
                        )}
                      </m.div>
                    </div>
                    <AnimatePresence initial={false}>
                      {sub && (
                        <m.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className="grid gap-y-0.5 overflow-hidden border-l-4 border-ink pl-4"
                        >
                          {links.map((l) => {
                            const Icon = 'icon' in l ? (l.icon as LucideIcon) : null;
                            return (
                              <li key={l.href}>
                                <Link href={l.href} onClick={() => setOpen(false)} className="flex items-center gap-3 py-2 text-[1.15rem] font-semibold transition-colors hover:text-white">
                                  {Icon && <Icon size={19} strokeWidth={2.1} aria-hidden className="shrink-0" />}
                                  {l.label}
                                </Link>
                              </li>
                            );
                          })}
                        </m.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>
            <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }} className="relative mt-8 text-center">
              <Link href="/#kontakt" onClick={() => setOpen(false)} className="flex items-center justify-center gap-3 rounded-full bg-ink py-4 text-[1.15rem] font-semibold text-white">
                Kontaktiere uns <ArrowUpRight size={19} aria-hidden />
              </Link>
              {legal.phone && (
                <a href={`tel:${legal.phone.replace(/\s/g, '')}`} className="mt-4 block text-[1.05rem] font-semibold">
                  {legal.phone}
                </a>
              )}
              <p className="mt-2 text-sm font-medium text-ink/70">Deine Werbeagentur aus Bremen</p>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Kleines Icon im Menü, erst ab breiten Bildschirmen (sonst wird es eng). */
function NavIcon({ label }: { label: string }) {
  const Icon = NAV_ICONS[label];
  return Icon ? <Icon size={17} strokeWidth={2.2} aria-hidden className="hidden shrink-0 text-ember xl:block" /> : null;
}
