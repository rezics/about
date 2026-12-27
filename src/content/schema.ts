/**
 * The shape of every visible string on the site. Pages render these objects and contain no
 * copy of their own. Each mini-site owns its page metadata and editorial content.
 */

export const kindIds = [
  'books',
  'anime',
  'manga',
  'games',
  'software',
  'visual-novels',
  'mcp',
  'skills',
  'apis',
] as const;
export type KindId = (typeof kindIds)[number];

export const moduleIds = ['universal-index', 'community', 'zones', 'create', 'trust'] as const;
export type ModuleId = (typeof moduleIds)[number];

export const partIds = [
  'identity',
  'names',
  'editions',
  'credits',
  'relations',
  'facets',
  'ratings',
  'discussion',
  'wiki',
  'lists',
  'progress',
  'follow',
  'offers',
  'specs',
  'schedule',
] as const;
export type PartId = (typeof partIds)[number];

/** Page metadata: `title` is the document title without the site suffix. */
export interface Meta {
  /** At most 24 characters. */
  title: string;
  /** 50 to 80 CJK characters, a human sentence. */
  description: string;
}

export interface Part {
  id: PartId;
  /** Two to four characters; fits one cell of a square. */
  name: string;
}

export interface Item {
  title: string;
  body: string;
}

export interface Kind {
  id: KindId;
  /** The name set inside the square, e.g. 書庫, 視覺小說, MCP Hub. */
  name: string;
  group: 'works' | 'agents';
  /** The navigation tile's line beneath the square: at most 16 CJK characters. */
  summary: string;
  /** The attributes selected for each product example, starting with its identity. */
  parts: PartId[];
}

export interface Module {
  id: ModuleId;
  /** e.g. 通用索引 */
  name: string;
  /** The navigation tile's line: at most 16 CJK characters. */
  summary: string;
}

export interface Principle {
  title: string;
  body: string;
}

export interface Site {
  name: 'REZICS';
  url: string;
  /** The live product every action leads to (「前往 REZICS」). */
  productUrl: string;
  meta: Meta;
  nav: {
    products: string;
    engine: string;
    developers: string;
    roadmap: string;
    menu: string;
    close: string;
    skip: string;
    action: string;
    productsIntro: { title: string; body: string; all: string };
    engineIntro: { title: string; body: string; all: string };
    groups: { works: string; agents: string };
  };
  /**
   * The home page (v3, .temp/sites/V3-SPEC.md; the reference mock .temp/sites/v3-home-mock.html):
   * the photograph hero, the nine kinds as a tile masonry, the statement, one identity across
   * kinds and languages, community and Zones, the five modules, developers and AI agents with
   * one real request, the principles, the closing. One idea per section; it names no work.
   */
  home: {
    hero: { headline: string; lede: string; primary: string; imageAlt: string };
    kinds: { eyebrow: string; headline: [string, string]; lines?: Partial<Record<KindId, string>> };
    statement: { text: string; sub: string };
    identity: { eyebrow: string; headline: string; body: [string, string]; link: string; imageAlt: string };
    community: { eyebrow: string; headline: string; body: [string, string]; link: string; imageAlt: string };
    platform: { eyebrow: string; headline: string; lead: string; modules: Record<ModuleId, string> };
    agents: { eyebrow: string; headline: string; lead: string; link: string; code: string; codeLabel: string; caption: string };
    principles: { eyebrow: string; headline: string; items: Principle[] };
    finale: { headline: string; body: string };
  };
  notFound: { meta: Meta; eyebrow?: string; headline: string; body: string; back: string; imageAlt: string; restart: string };

  footer: { tagline: string; sitemap: string; agents: string; source: string; sourceUrl: string; colophon: string; copyright: string };
}

/** One page of a mini-site: a tab in its site bar. */
export interface MiniSitePage {
  /** Path below the site's base: '' for the landing page, else a slug such as `editions`. */
  slug: string;
  /** The tab label in the site bar: at most 6 CJK characters. */
  label: string;
  meta: Meta;
}

/**
 * A mini-site: a kind, a module, the engine overview, developers or the roadmap. Each lives in
 * `src/content/sites/<id>.ts` as the default export and is discovered by the kit (src/kit).
 */
export interface MiniSite<Strings = Record<string, unknown>> {
  /** Unique id, equal to the file name; a kind or module id for those sites. */
  id: string;
  /** Base path with leading and trailing slash, e.g. `/books/` or `/engine/community/`. */
  base: string;
  /** The name in the site bar. */
  name: string;
  /**
   * Colours: a kind's or a module's field, or a site's own field (developers: REZICS ink blue
   * `#2f63ad` with paper text). Omit for the neutral ink field. Text on the field must pass AA.
   */
  theme?: { kind: KindId } | { module: ModuleId } | { field: string; on: 'paper' | 'ink' };
  /** Id of the site the "next site" finale leads to; defaults to the navigation order. */
  next?: string;
  /** Pages in tab order; the first is the landing page (slug ''). */
  pages: MiniSitePage[];
  /** An action of the site's own in its bar (「前往 REZICS」 is in the global header). */
  action?: { label: string; href: string };
  /** Everything else the site shows, shaped by the site itself. */
  strings: Strings;
}
