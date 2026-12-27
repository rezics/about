import type { KindId } from '../content/schema';

export type Rectangle = readonly [number, number, number, number];
type Print = { id: KindId; color: string; ink: string; size: [number, number]; wide: Rectangle; tall: Rectangle };

/** x, y, width and height in tracks of the same grid used by the folding sheet and its links. */
export const prints: Print[] = [
  { id: 'books',         color: '#ce3526', ink: '#ffffff', size: [600, 480], wide: [0, 0, 10, 12], tall: [0, 0, 12, 8] },
  { id: 'anime',         color: '#89b5c7', ink: '#121f36', size: [480, 274], wide: [10, 0, 7, 6], tall: [0, 8, 7, 5] },
  { id: 'manga',         color: '#1b2027', ink: '#fffaf1', size: [462, 320], wide: [17, 0, 7, 8], tall: [7, 8, 5, 5] },
  { id: 'games',         color: '#2547a5', ink: '#ffffff', size: [480, 285], wide: [10, 6, 7, 6], tall: [0, 13, 5, 5] },
  { id: 'visual-novels', color: '#d6adc2', ink: '#331a3d', size: [460, 316], wide: [17, 8, 7, 8], tall: [5, 13, 7, 5] },
  { id: 'software',      color: '#cad796', ink: '#19281d', size: [140, 106], wide: [0, 12, 5, 4], tall: [0, 18, 6, 3] },
  { id: 'mcp',           color: '#203939', ink: '#f7ecd4', size: [140, 106], wide: [5, 12, 5, 4], tall: [6, 18, 6, 3] },
  { id: 'skills',        color: '#efb34d', ink: '#312410', size: [140, 106], wide: [10, 12, 4, 4], tall: [0, 21, 6, 3] },
  { id: 'apis',          color: '#c3d5de', ink: '#14243e', size: [140, 106], wide: [14, 12, 3, 4], tall: [6, 21, 6, 3] },
];
