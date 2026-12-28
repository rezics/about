import { guide } from '../content/engine-guide';
import { railway } from '../content/railway';
import { torii } from '../content/torii';
import type { KindId } from '../content/schema';
import { kindById, kindHref, moduleHref } from './content';
import { guideEntry, navigation } from './navigation';
import { moduleArt, type Print } from './art';

export const workspaces = {
  notes: '/products/#notes',
  feeds: '/products/#feeds',
  studio: '/engine/create/',
  dialogue: '/products/#dialogue',
  research: '/products/#research',
  compare: '/products/#compare',
  cite: '/products/#cite',
  lists: '/products/#lists',
  rank: '/products/#rank',
  worlds: '/products/#worlds',
} satisfies Record<keyof typeof guide.workspaces, string>;

export const workspaceArt = {
  notes: 'studio', dialogue: 'realms', research: 'telescope', compare: 'books',
  cite: 'wiki', lists: 'library', rank: 'games', feeds: 'sky', worlds: 'atlas', studio: 'studio',
} satisfies Record<keyof typeof workspaces, Print>;

export const subjects = {
  atlas: workspaces.worlds,
  wiki: '/books/wiki/',
  studio: workspaces.studio,
  realms: '/engine/community/#community-realm',
  reader: '/products/#reader',
  browser: '/products/#browser',
  launcher: '/products/#launcher',
  vault: '/products/#vault',
} satisfies Record<keyof typeof torii.products, string>;

export interface Entry {
  id: string;
  name: string;
  summary: string;
  href: string;
  print: Print;
}

export function product(id: KindId | keyof typeof subjects | 'library'): Entry {
  if (id === 'library') {
    return { id, name: railway.library.label, summary: railway.library.summary, href: '/books/library/', print: id };
  }
  if (id in subjects) {
    const key = id as keyof typeof subjects;
    const [name, summary] = torii.products[key];
    return { id, name, summary, href: subjects[key], print: id };
  }
  const kind = guideEntry(kindById(id as KindId));
  return { id, name: kind.name, summary: kind.summary, href: kindHref(kind.id), print: id };
}

export const works = (['books','manga','anime','games','visual-novels'] as const).map(product);
export const creation = (['library','atlas','wiki','studio','realms'] as const).map(product);
export const applications = (['reader','browser','vault','launcher'] as const).map(product);
export const tools = (['software','mcp','skills','apis'] as const).map(product);
export const desks = (['notes','dialogue','research','compare','cite','lists','rank','feeds'] as const).map((id): Entry => {
  const { name, task } = guide.workspaces[id];
  return { id, name, summary: task, href: workspaces[id], print: 'developers' };
});

export const modules = navigation('/engine/').modules.map(({id, name, summary}): Entry => ({
  id, name, summary, href: moduleHref(id), print: moduleArt[id],
}));
export const rows = [works, creation, desks, [...applications, ...tools]];
