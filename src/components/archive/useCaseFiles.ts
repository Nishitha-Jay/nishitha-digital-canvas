import { useCallback, useState } from 'react';

export const EGGS = {
  zoom: 'you zoomed all the way in. respect.',
  stain: 'coffee: 4 cups. bugs fixed: 1. worth it.',
  under: 'a note under a note. I hide my best ideas too.',
  cord: 'click. some ideas only glow in the dark.',
  pop: 'oops, you popped it. good thing I carry spare pins.',
  konami: '↑↑↓↓←→←→BA. a person of culture.',
  hire: 'you typed it. I like where this is going.',
  fog: 'clear view. hi, it’s me :)',
} as const;
export type EggId = keyof typeof EGGS;
export const EGG_IDS = Object.keys(EGGS) as EggId[];
export const FINAL_NOTE = 'All 8 case files found. You’re thorough, and that’s exactly who I like working with. The lost & found drawer is open.';
const KEY = 'archive-case-files';

/** Reads saved finds; any storage failure (private mode, blocked, bad JSON) means "nothing found yet". */
export function readCaseFiles(): EggId[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? EGG_IDS.filter(id => list.includes(id)) : [];
  } catch { return []; }
}

export function useCaseFiles() {
  const [found, setFound] = useState<EggId[]>(readCaseFiles);
  /** Returns true only the first time an egg is found. */
  const discover = useCallback((id: EggId) => {
    let isNew = false;
    setFound(prev => {
      if (prev.includes(id)) return prev;
      isNew = true;
      const next = [...prev, id];
      try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* keep in memory only */ }
      return next;
    });
    return isNew || !readCaseFiles().includes(id);
  }, []);
  return { found, discover, total: EGG_IDS.length };
}

export const haptic = (ms = 12) => { try { navigator.vibrate?.(ms); } catch { /* unsupported */ } };
