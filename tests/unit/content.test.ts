// The shared content is complete and consistent with the schema (src/content/schema.ts).
import { describe, expect, test } from 'vitest';
import { kinds } from '../../src/content/kinds';
import { bookNotes } from '../../src/content/media-examples';
import { modules } from '../../src/content/modules';
import { parts } from '../../src/content/parts';
import { railway, starts } from '../../src/content/railway';
import { site } from '../../src/content/site';
import { kindIds, moduleIds, partIds } from '../../src/content/schema';

const len = (s: string) => [...s].length;

describe('kinds, modules and parts', () => {
  test('the directories follow the schema order and contain exactly the registered parts', () => {
    expect(kinds.map((k) => k.id)).toEqual([...kindIds]);
    expect(modules.map((m) => m.id)).toEqual([...moduleIds]);
    expect(parts.map((p) => p.id).sort()).toEqual([...partIds].sort());
  });

  test.each(kinds.map((k) => [k.id, k] as const))('%s uses exactly eight distinct parts, identity first', (_, kind) => {
    expect(kind.parts).toHaveLength(8);
    expect(new Set(kind.parts).size).toBe(8);
    expect(kind.parts[0]).toBe('identity');
    for (const p of kind.parts) expect(partIds).toContain(p);
  });

  test('the book landing page explains each displayed attribute', () => {
    const books = kinds.find((item) => item.id === 'books')!;
    expect(Object.keys(bookNotes).sort()).toEqual([...books.parts].sort());
    for (const id of books.parts) expect(bookNotes[id]?.trim(), id).toBeTruthy();
  });

  test('kind fields fit their squares and tiles', () => {
    for (const k of kinds) {
      expect(len(k.summary), k.summary).toBeLessThanOrEqual(16);
      expect(k.group).toBe(['mcp', 'skills', 'apis'].includes(k.id) ? 'agents' : 'works');
    }
    for (const p of parts) {
      expect(len(p.name), p.name).toBeGreaterThanOrEqual(2);
      expect(len(p.name), p.name).toBeLessThanOrEqual(4);
    }
  });

  test('module summaries fit the menu tiles', () => {
    for (const m of modules) expect(len(m.summary), m.id).toBeLessThanOrEqual(16);
  });

  test('the site links to the product', () => {
    expect(site.productUrl).toMatch(/^https:\/\/[a-z0-9.-]+\/?$/);
    expect(site.nav.action).toContain('REZICS');
  });

  test('the picture book and the film share one verifiable credit in the example', () => {
    const [story] = starts;
    expect(story.to).toContain(story.title);
    expect(story.from).not.toContain(story.title);
    expect(story.evidence).toContain(story.credit);
    expect(story.return).toContain(story.credit);
  });

  test('the homepage and missing-page metadata fit the shared title and description limits', () => {
    for (const meta of [site.notFound.meta, { title: site.meta.title, description: railway.description }]) {
      expect(len(meta.title)).toBeLessThanOrEqual(24);
      expect(len(meta.description)).toBeGreaterThanOrEqual(50);
      expect(len(meta.description)).toBeLessThanOrEqual(80);
    }
  });
});
