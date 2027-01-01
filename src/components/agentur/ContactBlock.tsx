import type { ReactNode } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/sections/ContactForm';
import { company, legal } from '@/data/site';
import { cn } from '@/lib/cn';

type Props = { id: string; title: ReactNode; text: string; topic?: string; du?: boolean; chips?: boolean; size?: 'xl' | 'lg' };

const row = 'flex items-center gap-4 text-[1.1rem] font-semibold';
const dot = 'grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors';

/** Oranger Abschluss mit Formular: auf Startseite, Unterseiten und Anzeigen-Seiten derselbe. */
export function ContactBlock({ id, title, text, topic, du, chips, size = 'xl' }: Props) {
  const phone = legal.phone;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative isolate overflow-hidden bg-ember py-20 text-ink sm:py-28">
      <div aria-hidden className="pointer-events-none absolute -bottom-[30%] -left-[14%] -z-10 aspect-square w-[min(52rem,110vw)] rounded-full bg-[radial-gradient(circle_at_50%_50%,#ff8a5c,transparent_68%)]" />
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="flex min-w-0 flex-col justify-between gap-10">
          <div>
            <h2 id={`${id}-title`} className={cn('poster', size === 'xl' ? 'text-[clamp(3.4rem,14.5vw,8rem)] lg:text-[clamp(4.2rem,7vw,6.6rem)]' : 'hyphens-auto text-[clamp(2.8rem,1.4rem+3.6vw,5rem)] [overflow-wrap:anywhere]')}>
              {title}
            </h2>
            <p className="mt-6 max-w-md text-[clamp(1.15rem,1rem+.6vw,1.4rem)] font-semibold leading-snug">{text}</p>
          </div>
          <ul className="grid gap-4">
            {phone && (
              <li>
                <a href={`tel:${phone.replace(/\s/g, '')}`} className={`group ${row}`}>
                  <span className={`${dot} group-hover:bg-white group-hover:text-ink`}>
                    <Phone size={19} aria-hidden />
                  </span>
                  {phone}
                </a>
              </li>
            )}
            {legal.email && (
              <li>
                <a href={`mailto:${legal.email}`} className={`group ${row}`}>
                  <span className={`${dot} group-hover:bg-white group-hover:text-ink`}>
                    <Mail size={19} aria-hidden />
                  </span>
                  <span className="min-w-0 [overflow-wrap:anywhere]">{legal.email}</span>
                </a>
              </li>
            )}
            <li className={row}>
              <span className={dot}>
                <MapPin size={19} aria-hidden />
              </span>
              {company.address.street}, {company.address.zip} {company.address.city}
            </li>
          </ul>
        </div>

        <div className="min-w-0 self-start rounded-[32px] bg-white p-6 shadow-lift sm:p-10">
          <ContactForm topic={topic} du={du} chips={chips} />
        </div>
      </div>
    </section>
  );
}
