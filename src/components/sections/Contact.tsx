import { ContactBlock } from '@/components/agentur/ContactBlock';

export function Contact() {
  return (
    <ContactBlock
      id="kontakt"
      du
      title={<>Kontaktiere <span className="block text-white">uns.</span></>}
      text="Erzähl uns, was du vorhast. Wir melden uns bei dir."
    />
  );
}
