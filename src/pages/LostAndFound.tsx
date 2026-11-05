import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { EGGS, EGG_IDS, readCaseFiles } from '@/components/archive/useCaseFiles';

export default function LostAndFound() {
  const found = readCaseFiles();
  const open = found.length === EGG_IDS.length;
  useEffect(() => { document.title = 'Lost & Found | The Archive'; }, []);
  return <main className="archive-page board-texture min-h-dvh text-foreground px-6 py-16">
    <div className="max-w-2xl mx-auto">
      <Link to="/archive" className="font-mono text-xs uppercase text-primary underline">← back to the board</Link>
      <h1 className="text-4xl sm:text-5xl font-black uppercase mt-6">Lost <span className="text-primary italic">&amp;</span> Found</h1>
      {open ? <>
        <p className="font-hand text-3xl mt-6 leading-tight">You found every case file. Here’s what was left behind in the drawer:</p>
        <ul className="grid sm:grid-cols-2 gap-5 mt-8">{EGG_IDS.map((id, i) => <li key={id} className="archive-note p-5" style={{ transform: `rotate(${(i % 2 ? 2 : -2)}deg)` }}><p className="font-hand text-2xl leading-tight">{EGGS[id]}</p></li>)}</ul>
        <div className="archive-paper stock-cream p-6 mt-10"><p className="font-hand text-2xl leading-snug">Thanks for exploring this closely. If you’d like to work together, the Hire Me poster on the board has every way to reach me.</p>
          <Link to="/archive?focus=hire" className="inline-block mt-4 font-mono text-xs uppercase text-primary underline">take me to the poster</Link></div>
      </> : <p className="font-hand text-3xl mt-6">This drawer is still locked. Case files found: {found.length}/{EGG_IDS.length}.</p>}
    </div>
  </main>;
}
