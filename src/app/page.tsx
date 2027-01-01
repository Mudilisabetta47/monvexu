import { Hero } from '@/components/agentur/Hero';
import { Band } from '@/components/agentur/Band';
import { TrustBar } from '@/components/agentur/TrustBar';
import { Arbeiten } from '@/components/agentur/Arbeiten';
import { Leistungen } from '@/components/agentur/Leistungen';
import { References } from '@/components/sections/References';
import { Ablauf } from '@/components/agentur/Ablauf';
import { Branchen } from '@/components/agentur/Branchen';
import { Contact } from '@/components/sections/Contact';

/** Startseite als Werbeagentur: Arbeiten, Leistungen, Kunden, Ablauf, Kontakt. */
export default function Home() {
  return (
    <>
      <Hero />
      <Band />
      <TrustBar du />
      <Arbeiten />
      <Leistungen />
      <References />
      <Ablauf />
      <Branchen />
      <Contact />
    </>
  );
}
