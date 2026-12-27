// Only the reading positions appear in the navigation. The chart passes between stops.
export const chapters = ['threshold', 'catalogue', 'compare', 'wiki', 'library', 'realms', 'studio', 'return'] as const;
export const illustration = (id: (typeof chapters)[number]) => (id === 'threshold' ? 'gate' : id);
