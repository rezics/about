import { siteFor } from './sites';

// The paper outside a print matches its sky. Focus is the subject's x coordinate
// in the 1600 × 960 drawing, used for narrow windows, cards and chapter openers.
interface Plate {
  sky: string;
  focus: number;
  night?: boolean;
  right?: boolean;
}

const plates: Record<string, Plate> = {
  books: { sky: '#f7f2dc', focus: 1130 },
  library: { sky: '#091733', focus: 1150, night: true },
  community: { sky: '#171741', focus: 1190, night: true },
  create: { sky: '#faf4e6', focus: 1140 },
  'universal-index': { sky: '#081e32', focus: 1140, night: true },
  manga: { sky: '#faf5e9', focus: 1080 },
  anime: { sky: '#123192', focus: 1140, night: true },
  games: { sky: '#12257c', focus: 465, night: true, right: true },
  'visual-novels': { sky: '#f7d4d4', focus: 1160 },
  developers: { sky: '#102347', focus: 1140, night: true },
  software: { sky: '#cad796', focus: 1140 },
  mcp: { sky: '#073b35', focus: 1150, night: true },
  skills: { sky: '#efb34d', focus: 1150 },
  apis: { sky: '#b9d9ed', focus: 1140 },
  engine: { sky: '#18224b', focus: 1140, night: true },
  zones: { sky: '#ffe7af', focus: 1140 },
  trust: { sky: '#f4e5cd', focus: 450, right: true },
  roadmap: { sky: '#ffd49b', focus: 1150 },
  missing: { sky: '#121d41', focus: 1130, night: true },
};

const links = import.meta.glob<string>('./plates/*.svg', { eager: true, query: '?url', import: 'default' });

export function plateFor(path: string) {
  const owner = siteFor(path);
  const id = path === '/books/library/' ? 'library' : path.startsWith('/404') ? 'missing' : owner?.site.id;
  if (!id || !plates[id]) return;
  const plate = plates[id];
  const label = id === 'library' ? owner?.page.label : owner?.site.name;
  return {
    ...plate, id, label, url: links['./plates/' + id + '.svg'],
    cover: !owner?.page.slug || id === 'library',
    style: [
      '--sky:' + plate.sky, '--focus-x:' + plate.focus / 16 + '%',
      '--print-ink:' + (plate.night ? '#fff8e9' : '#10233d'),
      '--signal:' + (plate.night ? '#ffda93' : '#982c20'),
    ].join(';'),
  };
}
