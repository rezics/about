import type { Kind } from './schema';

/** Directory entries and the attributes displayed in each section. */
export const kinds: Kind[] = [
  {
    id: 'books',
    name: '书库',
    group: 'works',
    summary: '一部作品，涵盖所有版本和译本',
    parts: ['identity', 'editions', 'credits', 'relations', 'progress', 'ratings', 'wiki', 'lists'],
  },
  {
    id: 'anime',
    name: '动画',
    group: 'works',
    summary: '季度、集数、播出日程和原作',
    parts: ['identity', 'schedule', 'credits', 'relations', 'progress', 'ratings', 'discussion', 'wiki'],
  },
  {
    id: 'manga',
    name: '漫画',
    group: 'works',
    summary: '单行本、每一话和各语言译本',
    parts: ['identity', 'editions', 'credits', 'relations', 'progress', 'ratings', 'discussion', 'offers'],
  },
  {
    id: 'games',
    name: '游戏',
    group: 'works',
    summary: '平台、版本、评价与购买',
    parts: ['identity', 'editions', 'credits', 'relations', 'specs', 'ratings', 'discussion', 'offers'],
  },
  {
    id: 'software',
    name: '软件',
    group: 'works',
    summary: '能否运行、如何获取、有哪些替代品',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'offers', 'follow'],
  },
  {
    id: 'visual-novels',
    name: '视觉小说',
    group: 'works',
    summary: '语言、平台和译者都合适的版本',
    parts: ['identity', 'editions', 'names', 'credits', 'relations', 'facets', 'progress', 'wiki'],
  },
  {
    id: 'mcp',
    name: 'MCP Hub',
    group: 'agents',
    summary: 'MCP 服务器的版本和兼容记录',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'lists', 'follow'],
  },
  {
    id: 'skills',
    name: 'Skill Hub',
    group: 'agents',
    summary: '技能文件、依赖和兼容记录',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'lists', 'follow'],
  },
  {
    id: 'apis',
    name: 'API Hub',
    group: 'agents',
    summary: '公开 API 的版本、规范与评价',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'follow', 'lists'],
  },
];
