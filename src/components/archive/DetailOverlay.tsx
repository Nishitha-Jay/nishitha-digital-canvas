import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ArchiveItem } from './data';

export function DetailOverlay({ item, reducedMotion, onClose, onVisit }: { item: ArchiveItem; reducedMotion: boolean; onClose: () => void; onVisit: (href: string) => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    close.current?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      if (e.key !== 'Tab') return;
      const controls = panel.current?.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]');
      if (!controls?.length) return;
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', handler);
    return () => { document.removeEventListener('keydown', handler); };
  }, [onClose]);
  return <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.div ref={panel} role="dialog" aria-modal="true" aria-labelledby={`detail-${item.id}`} aria-describedby={`body-${item.id}`} initial={reducedMotion ? false : { y: 30, rotate: item.rot, scale: 0.9 }} animate={{ y: 0, rotate: 0, scale: 1 }} exit={{ opacity: 0 }} onClick={e => e.stopPropagation()} className="archive-paper archive-detail relative w-full max-w-xl max-h-[85dvh] overflow-y-auto p-6 sm:p-10">
      <Button ref={close} variant="ghost" size="icon" className="absolute top-3 right-3 z-10" aria-label="Close item" onClick={onClose}><X /></Button>
      <p className="font-mono text-xs uppercase pr-10 opacity-70">{item.status ?? 'Personal file'} / {item.kind === 'photo' ? 'Portrait' : 'Archive'}</p>
      <h2 id={`detail-${item.id}`} className="text-3xl sm:text-4xl font-black uppercase mt-4 leading-tight break-words">{item.title}</h2>
      {item.image && <img src={item.image} alt={item.title} className="w-full max-h-64 object-contain mt-5" />}
      <p id={`body-${item.id}`} className="mt-5 leading-relaxed">{item.body}</p>
      {item.stack && <ul className="flex flex-wrap gap-2 mt-6">{item.stack.map(s => <li key={s} className="text-xs font-mono border border-current/25 px-2 py-1">{s}</li>)}</ul>}
      {item.links && <ul className="flex flex-wrap gap-2 mt-6">{item.links.map(l => <li key={l.label}><Button asChild variant="outline"><a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{l.label}</a></Button></li>)}</ul>}
      {item.href && <Button className="mt-7" onClick={() => onVisit(item.href ?? '/')}><ArrowUpRight /> View portfolio</Button>}
    </motion.div>
  </motion.div>;
}