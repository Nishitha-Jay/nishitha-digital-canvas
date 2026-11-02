import { DecorItem } from '@/data/board';
import { Paper } from './Paper';
import { Pushpin, TapeStrip, Washi } from './Fasteners';

export function SmallPhoto({ d }: { d: DecorItem }) {
  return <Paper stock="photo" seed={d.seed} curl={d.seed % 2 === 0} className="p-2 pb-6">
    {d.seed % 2 ? <Pushpin /> : <TapeStrip />}
    <div className="h-full w-full overflow-hidden archive-photo-old"><img src={d.image} alt="" draggable={false} className="h-full w-full object-cover" style={{ objectPosition: `${d.seed * 7 % 100}% 30%` }} /></div>
  </Paper>;
}

export function Scrap({ d }: { d: DecorItem }) {
  return <Paper stock="cream" seed={d.seed} torn={6} crease className="">
    <Pushpin />
    {d.text && <p className="font-reenie text-3xl p-4 pt-6 leading-none">{d.text}</p>}
  </Paper>;
}

export function Headline({ d }: { d: DecorItem }) {
  return <Paper stock="newsprint" seed={d.seed} torn={5} className="">
    <div className="p-3">
      <p className="font-mono-board text-[8px] uppercase opacity-60 border-b border-current pb-1">Colombo · Late edition</p>
      <h4 className="font-abril text-2xl leading-[0.95] mt-1">{d.text}</h4>
      <div className="archive-columns mt-2"><i /><i /><i /></div>
    </div>
  </Paper>;
}

export function SinhalaClipping({ d }: { d: DecorItem }) {
  // Placeholder Sinhala text — to be replaced by the owner.
  return <Paper stock="newsprint" seed={d.seed} torn={4} crease>
    <Washi className="archive-washi-top" />
    <div className="p-4">
      <p className="font-fraktur text-xl text-center border-b-2 border-double border-current pb-1">Lanka Herald</p>
      <h4 className="font-sinhala font-bold text-2xl leading-tight mt-2">{d.text}</h4>
      <p className="font-sinhala text-[10px] leading-snug mt-2 opacity-80">මෙය තාවකාලික පෙළකි. සැබෑ ලිපිය පසුව එක් කෙරේ. තාක්ෂණය හා නිර්මාණය එක්වන තැන.</p>
      <div className="archive-halftone h-10 mt-2" />
    </div>
  </Paper>;
}

export function Ticket({ d }: { d: DecorItem }) {
  return <Paper stock="index" seed={d.seed} className="archive-ticket">
    <div className="flex h-full items-center">
      <div className="px-3 font-mono-board text-[9px] leading-tight uppercase flex-1">{d.text}<br /><span className="opacity-60">Row C · Seat 7</span></div>
      <div className="h-full w-10 border-l-2 border-dashed border-current/40 flex items-center justify-center font-elite text-xs [writing-mode:vertical-rl]">№{d.seed}0</div>
    </div>
  </Paper>;
}

export function Receipt({ d }: { d: DecorItem }) {
  return <Paper stock="receipt" seed={d.seed} className="archive-receipt">
    <div className="p-3 pt-4 font-mono-board text-[9px] leading-relaxed uppercase">
      <p className="text-center font-bold">Night Shift Café</p>
      <p className="text-center opacity-60">02.11.26 · 01:57</p>
      <p className="border-y border-dashed border-current my-2 py-2 whitespace-pre-line">{d.text}</p>
      <p className="flex justify-between font-bold"><span>Total</span><span>LKR —</span></p>
      <p className="text-center mt-3 opacity-60">thank you</p>
    </div>
  </Paper>;
}

export function GridSketch({ d }: { d: DecorItem }) {
  return <Paper stock="grid" seed={d.seed} torn={d.seed % 2 ? 3 : false} curl={d.seed % 2 === 1}>
    <Pushpin className="archive-tack-alt" />
    <svg viewBox="0 0 200 150" className="absolute inset-0 h-full w-full archive-pencil" aria-hidden="true">
      <rect x="20" y="25" width="70" height="40" /><rect x="110" y="25" width="70" height="90" /><rect x="20" y="80" width="70" height="35" />
      <path d="M90 45 L110 45 M55 65 L55 80" />
    </svg>
    <p className="font-hand text-lg absolute bottom-1 left-3">{d.text}</p>
  </Paper>;
}
