import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/cn';

type Props = { href: string; children: ReactNode; className?: string };

/** Interner Link als <Link>, Telefon/Mail/Anker als normaler Link. */
function Anchor({ href, className, children }: Props) {
  return href.startsWith('/') ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

/** Der Hauptknopf der Seite: dunkle Pille mit orangem Pfeil. */
export function InkButton({ href, children, className }: Props) {
  return (
    <Anchor href={href} className={cn('group inline-flex min-h-[3.6rem] items-center gap-4 rounded-full bg-ink py-2.5 pl-8 pr-2.5 text-[1.08rem] font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-ink', className)}>
      {children}
      <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-ember text-white transition-transform duration-500 group-hover:rotate-45">
        <ArrowUpRight size={18} />
      </span>
    </Anchor>
  );
}

/** Zweiter Knopf: nur Rahmen. */
export function LineButton({ href, children, className }: Props) {
  return (
    <Anchor href={href} className={cn('inline-flex min-h-[3.6rem] items-center gap-3 rounded-full border-2 border-ink px-7 text-[1.08rem] font-semibold transition-colors duration-300 hover:bg-ink hover:text-white', className)}>
      {children}
    </Anchor>
  );
}
