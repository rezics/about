// The scroll track and poster renderer share this order. Products follow the last stop.
export const chapters = ['threshold', 'catalogue', 'atlas', 'wiki', 'library', 'realms', 'studio', 'return'] as const;
export const illustration = (id: (typeof chapters)[number]) => (id === 'threshold' ? 'gate' : id);
