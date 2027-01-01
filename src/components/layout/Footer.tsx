import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { company, legal, legalNav } from '@/data/site';
import { AGENCY_BASE, adServices, industries, industryPath, servicePath } from '@/data/agency';
import { MonvexLogo } from '@/components/ui/Logo';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-4 border-ember bg-ink text-white">
      <div className="shell relative pt-14 sm:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <MonvexLogo invert className="h-8" />
            <p className="poster mt-7 max-w-[14ch] text-[2.6rem]">Deine Werbeagentur aus Bremen.</p>
            <Link href="/#kontakt" className="mt-7 inline-flex items-center gap-3 rounded-full bg-ember py-3.5 pl-7 pr-6 font-semibold transition-colors duration-300 hover:bg-white hover:text-ink">
              Kontaktiere uns <ArrowUpRight size={18} aria-hidden />
            </Link>
            <address className="mt-7 space-y-3 text-[.95rem] not-italic leading-snug text-white/70">
              <p className="flex items-center gap-3">
                <MapPin size={17} aria-hidden className="shrink-0 text-ember" /> {company.address.street}, {company.address.zip} {company.address.city}
              </p>
              {legal.phone && (
                <a href={`tel:${legal.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-white">
                  <Phone size={17} aria-hidden className="shrink-0 text-ember" /> {legal.phone}
                </a>
              )}
              {legal.email && (
                <a href={`mailto:${legal.email}`} className="flex items-center gap-3 hover:text-white">
                  <Mail size={17} aria-hidden className="shrink-0 text-ember" /> {legal.email}
                </a>
              )}
            </address>
          </div>

          <FooterCol title="Leistungen">
            {adServices.map((s) => (
              <FooterLink key={s.slug} href={servicePath(s.slug)}>
                {s.name}
              </FooterLink>
            ))}
            <FooterLink href={`${AGENCY_BASE}/leistungen`}>Alle Leistungen</FooterLink>
          </FooterCol>

          <FooterCol title="Branchen">
            {industries.slice(0, 6).map((i) => (
              <FooterLink key={i.slug} href={industryPath(i)}>
                {i.name}
              </FooterLink>
            ))}
            <FooterLink href={`${AGENCY_BASE}/branchen`}>Alle Branchen</FooterLink>
          </FooterCol>

          <FooterCol title="Agentur">
            <FooterLink href={AGENCY_BASE}>Über die Agentur</FooterLink>
            <FooterLink href="/#arbeiten">Arbeiten</FooterLink>
            <FooterLink href="/#referenzen">Kunden</FooterLink>
            <FooterLink href="/website-check">Website-Check</FooterLink>
            <FooterLink href="/#kontakt">Kontakt</FooterLink>
            {legalNav.map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/12 py-6 text-[.82rem] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>Eigene Projekte:</span>
            <Link href="/produkte" className="link-u hover:text-white">Produkte</Link>
            <Link href="/brands" className="link-u hover:text-white">Marken</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-mono text-eyebrow uppercase text-white/40">{title}</p>
      <ul className="mt-6 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="link-u text-[1rem] text-white/80 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
