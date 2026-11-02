import { memo } from 'react';
import { DecorItem as D } from '@/data/board';
import { GridSketch, Headline, Receipt, Scrap, SinhalaClipping, SmallPhoto, Ticket } from './DecorPapers';
import { PencilArrow, PencilCircle, Stain, Stamp } from './DecorMarks';
import { Paperclip, PinCluster, TapeStrip, Washi } from './Fasteners';

function Face({ d }: { d: D }) {
  switch (d.type) {
    case 'photo': return <SmallPhoto d={d} />;
    case 'scrap': return <Scrap d={d} />;
    case 'headline': return <Headline d={d} />;
    case 'sinhala': return <SinhalaClipping d={d} />;
    case 'ticket': return <Ticket d={d} />;
    case 'receipt': return <Receipt d={d} />;
    case 'grid': return <GridSketch d={d} />;
    case 'stain': return <Stain />;
    case 'stamp': return <Stamp d={d} />;
    case 'arrow': return <PencilArrow />;
    case 'circle': return <PencilCircle />;
    case 'paperclip': return <Paperclip />;
    case 'washi': return <Washi className="archive-washi-free" />;
    case 'tape': return <TapeStrip className="archive-tape-free" />;
    case 'pins': return <PinCluster seed={d.seed} />;
  }
}

export const DecorObject = memo(function DecorObject({ d }: { d: D }) {
  return <div aria-hidden="true" className="archive-decor absolute pointer-events-none" style={{ left: d.x, top: d.y, width: d.w, height: d.h, transform: `rotate(${d.rot}deg)` }}>
    <Face d={d} />
  </div>;
});
