import { guide } from '../../content/engine-guide';
import { subjects, workspaces } from '../../kit/directory';

export { guide, workspaces };

const links = {
  library: '/books/library/',
  cite: workspaces.cite,
  sources: '/books/wiki/',
  note: workspaces.notes,
  choice: subjects.reader,
  post: '/anime/discussion/',
  reviews: '/games/reviews/',
  lists: workspaces.lists,
  feeds: workspaces.feeds,
  membership: subjects.realms,
  books: '/books/',
  visibility: '/developers/zones/',
} satisfies Record<keyof typeof guide.links, string>;

export const link = (key: keyof typeof links) => ({ href: links[key], text: guide.links[key] });
