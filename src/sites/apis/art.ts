import type { OnField } from '../../kit/theme';
/** Flat tile colours, each with the text that passes AA on it. */
export const tones = {
  blue: { bg: '#a9c3dc', on: 'ink' },
  light: { bg: '#c8d8e7', on: 'ink' },
  mid: { bg: '#86a5c4', on: 'ink' },
  deep: { bg: '#4c6a8c', on: 'paper' },
  slate: { bg: '#3b4a5a', on: 'paper' },
  inkBlue: { bg: '#2f4fa3', on: 'paper' },
} satisfies Record<string, { bg: string; on: OnField }>;
