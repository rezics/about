import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS｜开放的通用索引与社区',
  },
  nav: {
    products: '产品',
    engine: '模块',
    developers: '开发者',
    roadmap: '路线图',
    menu: '菜单',
    close: '关闭',
    skip: '跳到主要内容',
    action: '前往 REZICS',
    productsIntro: {
      title: '九种内容，同一个索引',
      body: '每一种都有自己的页面，背后共用同一套组成部分和同一张图。',
      all: '查看全部',
    },
    engineIntro: {
      title: '五个模块，十五个组成部分',
      body: '每一种内容都由这些模块组成，社区和开发者也用它们来搭建。',
      all: '查看引擎全貌',
    },
    groups: { works: '作品与软件', agents: 'AI 代理与开发者' },
  },
  notFound: {
    meta: {
      title: '找不到这个页面',
      description:
        'REZICS 上没有与此地址对应的页面。你可以返回首页、浏览目录，或选择指南查找作品、发行版或开发者工具。',
    },
    eyebrow: '404',
    headline: '这个页面不在这里。',
    body: '链接可能已更改。请返回首页，或选择下方主题。',
    back: '返回首页',
    imageAlt: '一张淡蓝色的纸中间剪出一个方形的洞，露出下面的纸面，被剪下的那一块不见了。',
    restart: '继续查找',
  },
  footer: {
    tagline: '开放的通用索引与社区',
    sitemap: '网站导航',
    agents: 'AI 代理',
    source: '源代码',
    sourceUrl: 'https://github.com/rezics/rezics-next',
    colophon: '本站不进行流量分析，也不加载第三方资源。',
    copyright: '© 2026 REZICS Inc.',
  },
};
