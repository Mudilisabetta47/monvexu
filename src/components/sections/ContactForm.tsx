'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { AnimatePresence, m } from 'framer-motion';
import {
  Building2, Check, CircleAlert, Lock, Mail, MessageSquare, MonitorSmartphone, MousePointerClick, Palette, Phone, Printer, Send, Sparkles,
  ThumbsUp, UserRound, type LucideIcon,
} from 'lucide-react';
import { IconBadge } from '@/components/agentur/IconBadge';
import { legal } from '@/data/site';
import { EASE } from '@/lib/motion';
import { cn } from '@/lib/cn';

type Status = 'idle' | 'sending' | 'success' | 'error';
type Errors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>;

const TOPICS: { t: string; icon: LucideIcon }[] = [
  { t: 'Website', icon: MonitorSmartphone },
  { t: 'Social Media', icon: ThumbsUp },
  { t: 'Google Ads', icon: MousePointerClick },
  { t: 'Logo & Design', icon: Palette },
  { t: 'Flyer & Print', icon: Printer },
  { t: 'Sonstiges', icon: Sparkles },
];

export const fieldBase =
  'peer w-full rounded-2xl border-2 border-transparent bg-paper pb-2.5 pl-12 pr-4 pt-[1.6rem] text-[1.02rem] font-medium text-ink outline-none transition-colors placeholder-transparent focus:border-ink focus:bg-white focus-visible:outline-none aria-[invalid=true]:border-ember';

/** Eingabefeld mit Icon und mitlaufender Beschriftung. Das Eingabe-Element muss `fieldBase` tragen. */
export function Field({ id, label, icon: Icon, error, required, children }: { id: string; label: string; icon: LucideIcon; error?: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <div className="relative">
        {children}
        <Icon size={19} aria-hidden className="pointer-events-none absolute left-4 top-[1.2rem] text-graphite transition-colors peer-focus:text-ember" />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-12 right-3 top-[1.15rem] truncate text-[1.02rem] leading-normal text-graphite transition-all duration-200 ease-out peer-focus:top-2 peer-focus:text-[.72rem] peer-focus:font-bold peer-focus:text-ink peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[.72rem] peer-[:not(:placeholder-shown)]:font-bold"
        >
          {label}
          {required && <span className="text-ember"> *</span>}
        </label>
      </div>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-2 flex items-center gap-1.5 text-[.85rem] font-medium text-ember-deep">
          <CircleAlert size={15} aria-hidden className="shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}

/** Großer Sende-Knopf über die ganze Breite. */
export function SubmitButton({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button type="submit" disabled={busy} className="group flex w-full items-center justify-between gap-4 rounded-full bg-ink py-2.5 pl-8 pr-2.5 text-left text-[1.12rem] font-semibold text-white transition-colors duration-300 hover:bg-ember disabled:pointer-events-none disabled:opacity-60">
      {busy ? 'Wird gesendet …' : children}
      <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ember transition-colors duration-300 group-hover:bg-white group-hover:text-ember">
        <Send size={20} />
      </span>
    </button>
  );
}

export function ContactForm({ topic, du = false, chips = true }: { topic?: string; du?: boolean; chips?: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [serverMsg, setServerMsg] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [draft, setDraft] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const subject = [topic, picked.join(', ')].filter(Boolean).join(' · ');
    if (subject) data.topic = subject;

    const next: Errors = {};
    if (!data.name?.trim()) next.name = du ? 'Bitte nenn uns deinen Namen.' : 'Bitte nennen Sie uns Ihren Namen.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? '')) next.email = du ? 'Bitte gib eine gültige E-Mail-Adresse an.' : 'Bitte geben Sie eine gültige E-Mail-Adresse an.';
    if (!data.message?.trim() || data.message.trim().length < 10) next.message = du ? 'Erzähl uns kurz, worum es geht (mind. 10 Zeichen).' : 'Erzählen Sie uns kurz, worum es geht (mind. 10 Zeichen).';
    if (!data.consent) next.consent = du ? 'Bitte stimm der Verarbeitung deiner Angaben zu.' : 'Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.';
    setErrors(next);
    if (Object.keys(next).length) return;

    // Falls der Versand scheitert, geht die Nachricht nicht verloren: sie kann als E-Mail geöffnet werden
    const signature = [data.name, data.company, data.phone, data.email, subject ? `Thema: ${subject}` : ''].filter(Boolean);
    setDraft([data.message, '', ...signature].join('\n'));
    setStatus('sending');
    setServerMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; message?: string };
      if (!res.ok) {
        setServerMsg(du ? 'Das hat leider nicht geklappt. Ruf uns an oder schreib uns eine E-Mail.' : json.message ?? 'Das hat leider nicht geklappt. Bitte versuchen Sie es später erneut.');
        setStatus('error');
        return;
      }
      setStatus('success');
      setPicked([]);
      form.reset();
    } catch {
      setServerMsg(du ? 'Keine Verbindung. Prüf dein Netz und versuch es noch einmal.' : 'Keine Verbindung. Bitte prüfen Sie Ihr Netz und versuchen Sie es erneut.');
      setStatus('error');
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <m.div
            key="ok"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
            role="status"
          >
            <m.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.7, ease: EASE, delay: 0.2 }} className="grid h-24 w-24 place-items-center rounded-full bg-ember text-white shadow-[0_24px_50px_-20px_rgba(255,74,28,.9)]">
              <Check size={44} strokeWidth={2.4} aria-hidden />
            </m.span>
            <h3 className="poster mt-8 text-[3rem]">Danke!</h3>
            <p className="mt-3 max-w-sm text-graphite">
              {du ? 'Deine Nachricht ist angekommen. Wir melden uns so bald wie möglich bei dir.' : 'Ihre Nachricht ist angekommen. Wir melden uns so bald wie möglich bei Ihnen.'}
            </p>
            <button type="button" onClick={() => setStatus('idle')} className="link-u mt-8 text-[.95rem] font-semibold">
              Weitere Nachricht senden
            </button>
          </m.div>
        ) : (
          <m.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-4 sm:grid-cols-2" aria-busy={status === 'sending'}>
            <div className="mb-2 flex items-center gap-4 sm:col-span-2">
              <IconBadge icon={MessageSquare} tone="solid" />
              <div>
                <p className="poster text-[2.4rem]">{du ? 'Schreib uns.' : 'Schreiben Sie uns.'}</p>
                <p className="text-[.88rem] text-graphite">Felder mit * sind Pflicht.</p>
              </div>
            </div>

            {chips && (
              <fieldset className="mb-2 sm:col-span-2">
                <legend className="mb-3 text-[.95rem] font-bold">
                  {du ? 'Worum geht’s?' : 'Worum geht es?'} <span className="font-medium text-graphite">(optional)</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map(({ t, icon: Icon }) => {
                    const on = picked.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setPicked((p) => (on ? p.filter((x) => x !== t) : [...p, t]))}
                        className={cn('inline-flex items-center gap-2 rounded-full border-2 py-2 pl-3.5 pr-4 text-[.92rem] font-semibold transition-colors', on ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white text-ink hover:border-ink')}
                      >
                        {on ? <Check size={16} strokeWidth={3} aria-hidden className="text-ember" /> : <Icon size={16} aria-hidden className="text-ember" />}
                        {t}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            <Field id="cf-name" label="Name" icon={UserRound} required error={errors.name}>
              <input id="cf-name" name="name" autoComplete="name" placeholder="Name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cf-name-err' : undefined} className={fieldBase} />
            </Field>
            <Field id="cf-company" label="Unternehmen" icon={Building2}>
              <input id="cf-company" name="company" autoComplete="organization" placeholder="Unternehmen" className={fieldBase} />
            </Field>
            <Field id="cf-email" label="E-Mail" icon={Mail} required error={errors.email}>
              <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="E-Mail" required aria-invalid={!!errors.email} aria-describedby={errors.email ? 'cf-email-err' : undefined} className={fieldBase} />
            </Field>
            <Field id="cf-phone" label="Telefon" icon={Phone}>
              <input id="cf-phone" name="phone" type="tel" autoComplete="tel" placeholder="Telefon" className={fieldBase} />
            </Field>
            <div className="sm:col-span-2">
              <Field id="cf-message" label="Nachricht" icon={MessageSquare} required error={errors.message}>
                <textarea id="cf-message" name="message" rows={4} placeholder="Nachricht" required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'cf-message-err' : undefined} className={cn(fieldBase, 'block resize-none')} />
              </Field>
            </div>

            {/* Honeypot: fuer Menschen unsichtbar */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="mt-1 sm:col-span-2">
              <label className="flex cursor-pointer items-start gap-3 text-[.86rem] leading-snug text-graphite">
                <input type="checkbox" name="consent" value="yes" className="mt-0.5 h-5 w-5 shrink-0 accent-[#FF4A1C]" aria-invalid={!!errors.consent} />
                <span>
                  Ich habe die{' '}
                  <Link href="/datenschutz" className="link-u text-ink" target="_blank">
                    Datenschutzerklärung
                  </Link>{' '}
                  gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung meiner Anfrage einverstanden.
                </span>
              </label>
              {errors.consent && (
                <p role="alert" className="mt-2 flex items-center gap-1.5 text-[.85rem] font-medium text-ember-deep">
                  <CircleAlert size={15} aria-hidden className="shrink-0" /> {errors.consent}
                </p>
              )}
            </div>

            <div className="mt-2 grid gap-3 sm:col-span-2">
              {status === 'error' && (
                <div role="alert" className="rounded-2xl border-2 border-ember bg-ember/5 p-4 text-[.95rem]">
                  <p className="flex items-start gap-2 font-bold">
                    <CircleAlert size={18} aria-hidden className="mt-0.5 shrink-0 text-ember" /> {serverMsg}
                  </p>
                  <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
                    {legal.email && (
                      <a href={`mailto:${legal.email}?subject=${encodeURIComponent('Anfrage über die Website')}&body=${encodeURIComponent(draft)}`} className="inline-flex items-center gap-2 underline underline-offset-4">
                        <Mail size={16} aria-hidden /> Nachricht als E-Mail senden
                      </a>
                    )}
                    {legal.phone && (
                      <a href={`tel:${legal.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2">
                        <Phone size={16} aria-hidden /> {legal.phone}
                      </a>
                    )}
                  </p>
                </div>
              )}
              <SubmitButton busy={status === 'sending'}>{du ? 'Kontaktiere uns' : 'Kontakt aufnehmen'}</SubmitButton>
              <p className="flex items-start justify-center gap-2 text-center text-[.82rem] text-graphite">
                <Lock size={15} aria-hidden className="mt-0.5 shrink-0" />
                {du ? 'Verschlüsselt übertragen. Wir nutzen deine Angaben nur für deine Anfrage.' : 'Verschlüsselt übertragen. Wir nutzen Ihre Angaben nur für Ihre Anfrage.'}
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
