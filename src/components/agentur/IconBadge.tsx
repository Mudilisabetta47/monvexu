import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

const BOX = { sm: 'h-9 w-9 rounded-xl', md: 'h-14 w-14 rounded-2xl', lg: 'h-16 w-16 rounded-2xl' } as const;
const SIZE = { sm: 18, md: 26, lg: 31 } as const;
const TONE = {
  soft: 'bg-ember/10 text-ember-deep',
  solid: 'bg-ember text-white shadow-[0_14px_30px_-14px_rgba(255,74,28,.9)]',
  ink: 'bg-ink text-white',
  white: 'bg-white text-ember',
} as const;

/** Ein Icon in seiner Fläche: überall auf der Seite gleich. */
export function IconBadge({ icon: Icon, size = 'md', tone = 'soft', className }: { icon: LucideIcon; size?: keyof typeof BOX; tone?: keyof typeof TONE; className?: string }) {
  return (
    <span aria-hidden className={cn('grid shrink-0 place-items-center', BOX[size], TONE[tone], className)}>
      <Icon size={SIZE[size]} strokeWidth={1.8} />
    </span>
  );
}
