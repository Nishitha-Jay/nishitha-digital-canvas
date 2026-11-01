import portfolioPhoto from '@/assets/archive-portfolio.jpg';

export type Kind = 'polaroid' | 'clipping' | 'note' | 'card' | 'photo';
export interface ArchiveItem {
  id: string; kind: Kind; x: number; y: number; rot: number;
  title: string; caption: string; body: string; stack?: string[];
  status?: 'Concept' | 'In progress' | 'Live'; image?: string; href?: string;
}
export const ITEMS: ArchiveItem[] = [
  { id: 'survey', kind: 'polaroid', x: 80, y: 100, rot: -4, title: 'Customer Survey Platform', caption: 'feedback, but make it fun', body: 'A concept for helping small businesses collect and understand customer feedback. The idea pairs a visual survey builder with a clear view of responses, so useful insights do not get lost in spreadsheets. Not yet a completed project.', stack: ['React', 'PHP', 'MySQL', 'Tailwind'], status: 'Concept' },
  { id: 'shop', kind: 'clipping', x: 440, y: 80, rot: 3, title: 'Local Store Goes Online', caption: 'FROM THE IDEA FILE', body: 'An online-store concept exploring product discovery, inventory and a simple checkout experience for a local business. These are planned features, not delivered client results.', stack: ['WordPress', 'PHP', 'MySQL', 'JavaScript'], status: 'Concept' },
  { id: 'portfolio', kind: 'polaroid', x: 820, y: 100, rot: 5, title: 'This Portfolio', caption: 'you are here ;)', body: 'My personal digital canvas: a place for my identity, skills and experiments. The archive is its playful side — a tactile collection of ideas, tools and work in progress.', stack: ['React', 'TypeScript', 'GSAP', 'Framer Motion'], image: portfolioPhoto, href: '/', status: 'Live' },
  { id: 'skills', kind: 'card', x: 100, y: 470, rot: 2, title: 'Stack I Reach For', caption: 'index card #01', body: 'Tools I reach for when exploring modern web development and digital design. Every new idea is an opportunity to connect design, code and a better user experience.', stack: ['React', 'TypeScript', 'PHP', 'MySQL', 'Figma', 'WordPress', 'GitHub', 'VS Code'] },
  { id: 'soon', kind: 'note', x: 440, y: 420, rot: -6, title: 'On the workbench', caption: 'space for the next idea…', body: 'A space reserved for a future project. Real screenshots, outcomes and project links will be added when there is finished work to share.', status: 'In progress' },
  { id: 'fact', kind: 'note', x: 760, y: 470, rot: 4, title: 'A little about me', caption: 'IT undergrad. BCS member.', body: 'I’m Nishitha Jayawardena, an IT undergraduate and BCS member interested in helping businesses embrace digital transformation through technology and modern web practices.' },
  { id: 'photo', kind: 'photo', x: 1100, y: 300, rot: -3, title: 'Behind the canvas', caption: 'Nishitha Jayawardena', body: 'The person behind this portfolio. Curious about technology, thoughtful about design, and always learning.', image: '/profile.jpg' },
];
export const SIZE: Record<Kind, [number, number]> = { polaroid: [230, 280], clipping: [270, 235], note: [220, 200], card: [280, 220], photo: [230, 290] };
export const CONNECTIONS: [string, string][] = [['survey', 'skills'], ['shop', 'soon'], ['portfolio', 'fact'], ['fact', 'photo']];
export const BOARD = { width: 1440, height: 820 };