import { guide } from '../../content/engine-guide';
import { site } from '../../kit/content';
import { handbook, handbookUrl } from '../../kit/handbook';

export { guide };

export const workspaces = {
  notes: handbookUrl('personal/knowledge/'),
  studio: handbook('studio').href,
  dialogue: handbookUrl('personal/conversations/'),
  research: handbookUrl('personal/knowledge/#follow-the-evidence'),
  compare: handbook('analytics').href,
  // The dedicated Handbook article is available in its public source.
  cite: site.footer.sourceUrl + '/blob/dev/docs/products/knowledge/cite.md',
  lists: handbook('collections').href,
  rank: handbookUrl('community/boards/'),
  worlds: handbookUrl('knowledge/atlas/'),
} satisfies Record<keyof typeof guide.workspaces, string>;

const links = {
  library: handbook('library').href,
  cite: workspaces.cite,
  sources: handbook('sources').href,
  note: handbookUrl('personal/knowledge/#share-one-conclusion'),
  report: handbookUrl('community/moderation/'),
  choice: handbookUrl('applications/reader/#play-an-interactive-book'),
  post: handbook('discussions').href,
  reviews: handbook('ratings').href,
  lists: handbookUrl('personal/collections/#make-a-reading-list'),
  feeds: handbookUrl('personal/feeds/'),
  membership: handbookUrl('community/realms/'),
  books: handbook('books').href,
  visibility: handbookUrl('knowledge/zones/#make-a-site'),
} satisfies Record<keyof typeof guide.links, string>;

export const link = (key: keyof typeof links) => ({ href: links[key], text: guide.links[key] });
