import { expect, test } from 'vitest';
import { fitTitle, guidePlate } from '../../scripts/cards.mjs';

test('the selected print controls the ink and text side, including inner guides', () => {
  const library = '<body data-site="books" data-plate="library" style="--focus-x:71.875%;--print-ink:#fff8e9">';
  const trust = '<body data-plate="trust" style="--print-ink:#10233d;--focus-x:28.125%">';
  expect(guidePlate(library, '/books/library/')).toEqual({ id: 'library', color: '#fff8e9', right: false });
  expect(guidePlate(trust, '/engine/trust/')).toEqual({ id: 'trust', color: '#10233d', right: true });
});

test('a long compound wraps at its hyphen without losing the rest of the title', () => {
  const title = 'Eine REZICS-Agentenanleitung finden';
  const { lines } = fitTitle(title, 'de', (s: string) => s.length / 2);
  expect(lines.join('|')).toContain('REZICS-|Agentenanleitung');
  expect(lines.join(' ').replace('- ', '-')).toBe(title);
});

test('Japanese phrase endings and embedded Latin names stay intact', () => {
  const width = (s: string) => Array.from(s, c => c.charCodeAt(0) < 128 ? 0.5 : 1).reduce<number>((a, b) => a + b, 0);
  expect(fitTitle('ページが見つかりません', 'ja', width).lines).toEqual(['ページが', '見つかりません']);
  const title = '使用 REZICS Conversations 技能';
  const { lines } = fitTitle(title, 'zh-Hant', width);
  expect(lines.join(' ')).toBe(title);
});
