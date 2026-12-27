import engine from '../../content/sites/engine';

const { items } = engine.strings.config;

// In this example the first twelve chapters are the same in both copies.
export const serial = { ...items[0]!, chapters: 12 };
export const paperback = { ...items[1]!, chapters: 13 };
