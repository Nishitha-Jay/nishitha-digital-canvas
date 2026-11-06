import portfolioPhoto from '@/assets/archive-portfolio.jpg';

export type Kind = 'polaroid' | 'clipping' | 'note' | 'card' | 'photo' | 'poster';
export interface ArchiveItem {
  id: string; kind: Kind; x: number; y: number; rot: number;
  title: string; caption: string; body: string; stack?: string[];
  status?: 'Concept' | 'In progress' | 'Live'; image?: string; href?: string;
  links?: { label: string; href: string }[];
}
export const ITEMS: ArchiveItem[] = [
  { id: 'survey', kind: 'polaroid', x: 80, y: 100, rot: -4, title: 'Customer Survey Platform', caption: 'feedback, but make it fun', body: 'A concept for helping small businesses collect and understand customer feedback. The idea pairs a visual survey builder with a clear view of responses, so useful insights do not get lost in spreadsheets. Not yet a completed project.', stack: ['React', 'PHP', 'MySQL', 'Tailwind'], status: 'Concept' },
  { id: 'shop', kind: 'clipping', x: 440, y: 80, rot: 3, title: 'Local Store Goes Online', caption: 'FROM THE IDEA FILE', body: 'An online-store concept exploring product discovery, inventory and a simple checkout experience for a local business. These are planned features, not delivered client results.', stack: ['WordPress', 'PHP', 'MySQL', 'JavaScript'], status: 'Concept' },
  { id: 'portfolio', kind: 'polaroid', x: 820, y: 100, rot: 5, title: 'This Portfolio', caption: 'you are here ;)', body: 'My personal digital canvas: a place for my identity, skills and experiments. The archive is its playful side — a tactile collection of ideas, tools and work in progress.', stack: ['React', 'TypeScript', 'GSAP', 'Framer Motion'], image: portfolioPhoto, href: '/', status: 'Live' },
  { id: 'skills', kind: 'card', x: 100, y: 470, rot: 2, title: 'Stack I Reach For', caption: 'index card #01', body: 'Tools I reach for when exploring modern web development and digital design. Every new idea is an opportunity to connect design, code and a better user experience.', stack: ['React', 'TypeScript', 'PHP', 'MySQL', 'Figma', 'WordPress', 'GitHub', 'VS Code'] },
  { id: 'soon', kind: 'note', x: 440, y: 420, rot: -6, title: 'On the workbench', caption: 'space for the next idea…', body: 'A space reserved for a future project. Real screenshots, outcomes and project links will be added when there is finished work to share.', status: 'In progress' },
  { id: 'fact', kind: 'note', x: 760, y: 470, rot: 4, title: 'A little about me', caption: 'IT undergrad. BCS member.', body: 'I’m Nishitha Jayawardena, an IT undergraduate and BCS member interested in helping businesses embrace digital transformation through technology and modern web practices.' },
  { id: 'hire', kind: 'poster', x: 1225, y: 545, rot: 2, title: 'Hire Me', caption: 'tear a tab, say hi', body: 'Open to internships, freelance web work and collaborations. Pick whichever way of reaching me feels easiest.', links: [{ label: 'Email', href: 'mailto:hello@nishitha.dev' }, { label: 'LinkedIn', href: 'https://linkedin.com' }, { label: 'GitHub', href: 'https://github.com' }, { label: 'WhatsApp', href: 'https://wa.me/' }] },
  { id: 'photo', kind: 'photo', x: 1100, y: 300, rot: -3, title: 'Behind the canvas', caption: 'Nishitha Jayawardena', body: 'The person behind this portfolio. Curious about technology, thoughtful about design, and always learning.', image: '/profile.jpg' },
];
export const SIZE: Record<Kind, [number, number]> = { polaroid: [230, 280], clipping: [270, 235], note: [220, 200], card: [280, 220], photo: [230, 290], poster: [180, 250] };
export const CONNECTIONS: [string, string][] = [['survey', 'skills'], ['shop', 'soon'], ['portfolio', 'fact'], ['fact', 'photo'], ['photo', 'hire']];
export const BOARD = { width: 1440, height: 820 };
/** Guided tour, in story order. Captions are placeholder copy written for the tour. */
export const TOUR: { id: string; label: string; caption: string }[] = [
  { id: 'fact', label: 'Hello', caption: 'Hi, I’m Nishitha — an IT undergrad and BCS member who likes turning ideas into things people can use.' },
  { id: 'skills', label: 'The stack', caption: 'These are the tools I reach for: React and TypeScript up front, PHP and MySQL behind the scenes.' },
  { id: 'survey', label: 'Case file 01', caption: 'A concept: a survey builder that helps small businesses actually understand their customers.' },
  { id: 'shop', label: 'Case file 02', caption: 'Another concept: taking a local store online, from product pages to a simple checkout.' },
  { id: 'portfolio', label: 'This portfolio', caption: 'And this — the live site you’re standing in. The archive is its playful side.' },
  { id: 'soon', label: 'Workbench', caption: 'Something new is on the workbench. Real results will be pinned here when they’re ready.' },
  { id: 'hire', label: 'Contact', caption: 'Like what you see? Tear a tab off the poster and say hi.' },
];
/* ── Decorative wall objects (non-interactive, aria-hidden) ── */
export type DecorType = 'photo' | 'scrap' | 'headline' | 'ticket' | 'receipt' | 'stain' | 'paperclip' | 'stamp' | 'arrow' | 'circle' | 'grid' | 'washi' | 'tape' | 'pins' | 'sinhala';
export interface DecorItem { id: string; type: DecorType; x: number; y: number; w: number; h: number; rot: number; z: 0 | 1 | 2 | 3; seed: number; text?: string; image?: string; }
export const DECOR: DecorItem[] = [
  // back layer: big papers, partly under the hero items
  { id: 'grid-a', type: 'grid', x: 250, y: 300, w: 230, h: 180, rot: -7, z: 0, seed: 11, text: 'wireframe v2' },
  { id: 'head-a', type: 'headline', x: 600, y: 270, w: 300, h: 140, rot: 4, z: 0, seed: 12, text: 'DIGITAL SHIFT FOR SMALL BUSINESS' },
  { id: 'sinhala', type: 'sinhala', x: 1150, y: 40, w: 250, h: 210, rot: 3, z: 0, seed: 13, text: 'ඩිජිටල් අනාගතය' },
  { id: 'grid-b', type: 'grid', x: 980, y: 590, w: 200, h: 160, rot: 6, z: 0, seed: 14, text: 'flow → db' },
  { id: 'scrap-a', type: 'scrap', x: 20, y: 380, w: 150, h: 110, rot: -12, z: 0, seed: 15 },
  { id: 'stain', type: 'stain', x: 330, y: 610, w: 150, h: 150, rot: 0, z: 1, seed: 16 },
  // middle layer
  { id: 'photo-a', type: 'photo', x: 300, y: 20, w: 130, h: 150, rot: 8, z: 1, seed: 21, image: portfolioPhoto },
  { id: 'photo-b', type: 'photo', x: 1030, y: 220, w: 120, h: 140, rot: -9, z: 1, seed: 22, image: '/profile.jpg' },
  { id: 'photo-c', type: 'photo', x: 1240, y: 600, w: 140, h: 160, rot: 7, z: 1, seed: 23, image: portfolioPhoto },
  { id: 'ticket-a', type: 'ticket', x: 700, y: 30, w: 170, h: 70, rot: -5, z: 1, seed: 24, text: 'ADMIT ONE · HACK NIGHT' },
  { id: 'ticket-b', type: 'ticket', x: 60, y: 700, w: 160, h: 66, rot: 4, z: 1, seed: 25, text: 'BCS MEETUP · No. 0412' },
  { id: 'receipt', type: 'receipt', x: 1330, y: 290, w: 95, h: 230, rot: 5, z: 1, seed: 26, text: 'COFFEE 2x\nDEBUGGING 6h\nIDEAS ∞' },
  { id: 'head-b', type: 'headline', x: 640, y: 690, w: 220, h: 90, rot: -3, z: 1, seed: 27, text: 'WEB GOES LOCAL' },
  { id: 'scrap-b', type: 'scrap', x: 1060, y: 470, w: 130, h: 90, rot: 10, z: 2, seed: 28, text: 'ask about UX!' },
  { id: 'scrap-c', type: 'scrap', x: 540, y: 640, w: 120, h: 80, rot: -8, z: 2, seed: 29, text: 'ship it.' },
  // top layer: marks & hardware
  { id: 'stamp', type: 'stamp', x: 900, y: 360, w: 150, h: 60, rot: -14, z: 3, seed: 31, text: 'APPROVED' },
  { id: 'arrow-a', type: 'arrow', x: 300, y: 200, w: 140, h: 80, rot: 10, z: 3, seed: 32 },
  { id: 'arrow-b', type: 'arrow', x: 960, y: 520, w: 120, h: 70, rot: 160, z: 3, seed: 33 },
  { id: 'circle', type: 'circle', x: 615, y: 285, w: 200, h: 80, rot: -4, z: 3, seed: 34 },
  { id: 'clip-a', type: 'paperclip', x: 470, y: 60, w: 26, h: 70, rot: 18, z: 3, seed: 35 },
  { id: 'clip-b', type: 'paperclip', x: 1335, y: 280, w: 24, h: 64, rot: -10, z: 3, seed: 36 },
  { id: 'washi-a', type: 'washi', x: 1180, y: 30, w: 110, h: 26, rot: -18, z: 3, seed: 37 },
  { id: 'washi-b', type: 'washi', x: 620, y: 260, w: 90, h: 24, rot: 22, z: 3, seed: 38 },
  { id: 'tape-a', type: 'tape', x: 1230, y: 590, w: 80, h: 24, rot: 8, z: 3, seed: 39 },
  { id: 'pins-a', type: 'pins', x: 30, y: 40, w: 70, h: 50, rot: 0, z: 3, seed: 40 },
  { id: 'pins-b', type: 'pins', x: 1340, y: 740, w: 70, h: 50, rot: 0, z: 3, seed: 41 },
];
