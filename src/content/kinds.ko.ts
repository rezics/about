import type { Kind } from './schema';

/** Directory entries and the attributes displayed in each section. */
export const kinds: Kind[] = [
  {
    id: 'books',
    name: '라이브러리',
    group: 'works',
    summary: '한 작품의 모든 판본과 번역본',
    parts: ['identity', 'editions', 'credits', 'relations', 'progress', 'ratings', 'wiki', 'lists'],
  },
  {
    id: 'anime',
    name: '애니메이션',
    group: 'works',
    summary: '시즌과 에피소드, 방영 일정과 원작',
    parts: ['identity', 'schedule', 'credits', 'relations', 'progress', 'ratings', 'discussion', 'wiki'],
  },
  {
    id: 'manga',
    name: '만화',
    group: 'works',
    summary: '단행본과 에피소드, 각 언어의 번역본',
    parts: ['identity', 'editions', 'credits', 'relations', 'progress', 'ratings', 'discussion', 'offers'],
  },
  {
    id: 'games',
    name: '게임',
    group: 'works',
    summary: '플랫폼과 판본, 평점과 구매',
    parts: ['identity', 'editions', 'credits', 'relations', 'specs', 'ratings', 'discussion', 'offers'],
  },
  {
    id: 'software',
    name: '소프트웨어',
    group: 'works',
    summary: '실행 가능 여부와 다운로드 경로, 대안',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'offers', 'follow'],
  },
  {
    id: 'visual-novels',
    name: '비주얼 노벨',
    group: 'works',
    summary: '언어와 플랫폼, 번역자가 모두 맞는 판본',
    parts: ['identity', 'editions', 'names', 'credits', 'relations', 'facets', 'progress', 'wiki'],
  },
  {
    id: 'mcp',
    name: 'MCP Hub',
    group: 'agents',
    summary: 'MCP 서버 버전과 호환성 기록',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'lists', 'follow'],
  },
  {
    id: 'skills',
    name: 'Skill Hub',
    group: 'agents',
    summary: '스킬 파일과 의존 항목, 호환성 기록',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'lists', 'follow'],
  },
  {
    id: 'apis',
    name: 'API Hub',
    group: 'agents',
    summary: '공개 API 버전과 사양, 평점',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'follow', 'lists'],
  },
];
