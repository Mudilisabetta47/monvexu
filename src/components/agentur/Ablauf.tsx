import { Eye, MessageCircle, PenTool } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { IconBadge } from './IconBadge';

const STEPS = [
  { icon: MessageCircle, t: 'Kontaktiere uns', d: 'Schreib uns oder ruf an. Wir hören zu: Was willst du erreichen, wen willst du ansprechen?' },
  { icon: PenTool, t: 'Wir gestalten', d: 'Idee, Design und Texte. Du siehst die Entwürfe und gibst das Go.' },
  { icon: Eye, t: 'Du wirst gesehen', d: 'Website, Anzeigen oder Flyer gehen raus. Auf Wunsch betreuen wir weiter.' },
];

export function Ablauf() {
  return (
    <section id="ablauf" aria-labelledby="ablauf-title" className="bg-paper py-20 sm:py-28">
      <div className="shell">
        <h2 id="ablauf-title" className="poster text-[clamp(3.2rem,1.4rem+6.4vw,7rem)] text-ink">
          So einfach <span className="text-ember">geht&rsquo;s.</span>
        </h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-[28px] bg-white p-7 shadow-card sm:p-9">
                <div className="flex items-start justify-between">
                  <span aria-hidden className="poster text-[6rem] text-ember">{i + 1}</span>
                  <IconBadge icon={s.icon} size="lg" tone="solid" />
                </div>
                <h3 className="poster mt-6 text-[clamp(1.9rem,1.4rem+1.2vw,2.6rem)] text-ink">{s.t}</h3>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-graphite">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
