import { torii } from '../content/torii';
import { site } from '../kit/content';
import { art } from '../kit/art';
import { product } from '../kit/directory';

function print(id: Exclude<Parameters<typeof product>[0], 'library'>) {
  const { name: title, summary: description, href } = product(id === 'books' ? 'library' : id);
  return { id, title, description, href, ...art[id] };
}

// Adjacent plates share an illustration. The first three bands fly out
// independently and meet at the end of the turn.
export const bands = [
  [print('books'), print('atlas')],
  [print('studio'), print('wiki'), print('realms')],
  [print('manga'), print('anime')],
  [print('visual-novels'), print('games')],
  [print('reader'), print('browser'), print('vault'), print('launcher')],
  [
    { id: 'developers', title: site.nav.developers, description: torii.develop, href: '/developers/', ...art.developers },
    print('software'), print('mcp'), print('skills'), print('apis'),
  ],
];
