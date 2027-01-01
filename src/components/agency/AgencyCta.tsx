import { ContactBlock } from '@/components/agentur/ContactBlock';

/** Branchenspezifischer Abschluss mit Formular. `topic` erscheint in der eingehenden Mail. */
export function AgencyCta({ headline, text, topic, id = 'anfrage' }: { headline: string; text: string; topic: string; id?: string }) {
  // Themen-Knöpfe nur auf Agentur-Seiten, nicht bei den eigenen Produkten
  return <ContactBlock id={id} size="lg" title={headline} text={text} topic={topic} chips={!/BusOS|EasyKFZ24|Produkte/.test(topic)} />;
}
