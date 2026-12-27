// The scroll track and poster renderer share this order. Products follow the last stop.
export const chapters = [
  'threshold',
  'catalogue',
  'compare',
  'atlas',
  'wiki',
  'library',
  'realms',
  'sources',
  'studio',
  'return',
] as const;
export const illustration = (id: (typeof chapters)[number]) => (id === 'threshold' ? 'gate' : id);
