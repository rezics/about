import type { MiniSite } from '../schema';
import type { ZonesStrings } from './zones';

export default {
  id: 'zones',
  base: '/engine/zones/',
  name: 'Zone',
  theme: { module: 'zones' },
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: '读者和社团的 Zone',
        description: '访问读书小组的站点，找到本周章节，或制作自己的指南。了解 Zone 可以分享什么，哪些讨论需要成员资格。',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: '运作方式',
      headline: '给新读者一个起点。',
      lede: 'Zone 是围绕主题或小组建立的站点。为读书会设置首页、阅读顺序和加入说明。',
      alt: '一扇门通向折纸屋，每个房间里都有一张彩纸。',
    },
    routes: {
      label: '夜车读书会',
      headline: '新人从周五开始。',
      lead: '大多数社员已读完十二章。新读者想赶上进度，又不想看到结局。把本周页面发给对方。',
      caption: '虚构读书会 Zone 中的页面示例',
      entries: [
        { title: '欢迎', path: '/' },
        { title: '阅读顺序', path: '/reading' },
        { title: '本周五', path: '/reading/friday', depth: 1 },
        { title: '带哪个版本', path: '/editions' },
        { title: '最后一章之后', path: '/ending', note: '剧透' },
        { title: '如何加入', path: '/join' },
        { title: '读书会档案', path: '/archive' },
      ],
      note: '这些路径属于读书会站点。使用“复制链接”可向访客提供已保存页面的完整地址。',
    },
    templates: {
      label: '创建 Zone',
      headline: '先建两个页面。',
      lead: '第一次聚会，有欢迎页和阅读指南就够了。首个公开版本重点支持自己编写的页面。',
      steps: [
        { title: '给站点起名', body: '在“我的 Zone”中选择“创建 Zone”。先用“简单页面”填写标题和正文。' },
        { title: '欢迎访客', body: '介绍小组读什么、多久聚一次，以及从哪里开始。' },
        { title: '添加阅读指南', body: '在第二页写明章节标题和读到哪里，再把页面加入导航。' },
        { title: '回读', body: '保存站点。在保存后的预览中，沿新成员的访问路径走一遍。' },
      ],
      note: '新页面保存完成后再发送链接。',
    },
    themes: {
      label: '可见范围',
      headline: '选择谁可以访问。',
      lead: '更改 Zone 的受众会影响其中所有页面。发布前先核对选择。',
      items: [
        { title: '私密', body: '起草需要先审核的改动时，让站点保持私密。' },
        { title: '未列出', body: '持有效链接的人可以访问。正文里别写私密的聚会信息。' },
        { title: '公开', body: '向更多人分享阅读指南。以访客身份核对发布结果。' },
      ],
    },
    wiki: {
      label: '阅读顺序',
      headline: '一本书，两个周五。',
      lead: '在“清单”中创建合集，安排读者可以跟着走的日程。从 Zone 添加指向这份公开指南的链接。',
      items: [
        { title: '第一次聚会', body: '添加小说，设为读到第十二章。问问还有谁可能在站台等候。' },
        { title: '第二次聚会', body: '再次添加同一本书。设为读到尾声，给这次聚会单独准备一个问题。' },
        { title: '每次安排一周', body: '以访客身份预览清单。分享本周条目的链接，让读者直接看到对应的问题。' },
        { title: '保留惊喜', body: '读者准备好后，可以展开日程中的问题。任何有权访问该条目的人都能阅读。' },
      ],
    },
    shared: {
      label: '读书会',
      headline: '在 Realm 里讨论。',
      lead: 'Zone 解释如何参与。Realm 是社区，有成员、规则和讨论。指南里的链接可以指向某场讨论。',
      more: '公开指南可以链接到仅限成员的讨论。读者仍需有权访问该 Realm 才能打开。',
      alt: '两座折纸建筑分立在同一条浅蓝色纸带上。',
    },
    log: {
      label: '后续编辑',
      headline: '聚会改到周六。',
      lead: 'Zone 设为公开或未列出后，保存的改动立即可见。大幅改写前，先把站点改回私密。',
      caption: '改期后读书会组织者的检查事项',
      entries: [
        { title: '站点', body: '更新欢迎页和本周说明。' },
        { title: '日程', body: '更改合集条目的日期。指向该条目的链接会跟随更新。' },
        { title: '讨论', body: '在 Realm 里通知小组。只关注 Zone 的读者可能会错过受限回复。' },
      ],
      items: [
        { title: '分享单个页面', body: '打开已保存的页面，使用“复制链接”。' },
        { title: '跟进站点更新', body: '关注 Zone。登录后，在侧边栏查找关注的 Zone。' },
        { title: '显示实时列表', body: '嵌入合集、已保存的搜索和实时目录结果需要额外权限，不在首个公开版本范围内。' },
      ],
    },
    closing: '为下一位新成员制作指南。',
  },
} satisfies MiniSite<ZonesStrings>;
