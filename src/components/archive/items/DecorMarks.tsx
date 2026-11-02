import { DecorItem } from '@/data/board';

export const Stain = () => <div className="archive-stain h-full w-full" />;

export const Stamp = ({ d }: { d: DecorItem }) => <div className="archive-stamp-big h-full w-full flex items-center justify-center font-elite text-3xl tracking-widest">{d.text}</div>;

export const PencilArrow = () => <svg viewBox="0 0 140 80" className="h-full w-full archive-pencil" aria-hidden="true">
  <path d="M6 60 C40 10, 90 8, 128 30" /><path d="M128 30 L112 20 M128 30 L114 42" />
</svg>;

export const PencilCircle = () => <svg viewBox="0 0 200 80" className="h-full w-full archive-pencil archive-pencil-red" aria-hidden="true">
  <path d="M30 14 C90 -2, 190 6, 192 38 C194 70, 60 82, 14 58 C-6 46, 10 18, 60 10" />
</svg>;
