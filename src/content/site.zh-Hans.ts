import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS｜开放的通用索引与社区',
    description:
      '在 REZICS 探索书籍、动画、漫画、游戏、视觉小说和软件，也能查找 MCP 服务器、技能与 API。整理清单、评分、参与讨论，和同好一起编写 Wiki+。',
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
  home: {
    hero: {
      headline: '你在意的一切，都在同一个索引里。',
      lede: '书籍、动画、漫画、游戏、软件和视觉小说，还有 AI 代理使用的工具。每样内容只有一个身份，讨论、评分和 Wiki 都围绕它展开。',
      primary: '前往 REZICS',
      imageAlt: '暖白色纸面上，九张不同颜色的方形纸片交叠散开，窗光从左上方斜照下来。',
    },
    kinds: {
      eyebrow: '九种内容',
      headline: ['每一种内容，都有自己的位置；', '背后共用同一个索引和账号。'],
      lines: {
        anime: '季度、集数与播出日程',
        manga: '单行本、每一话与译本',
        software: '能否运行、如何获取',
      },
    },
    statement: {
      text: '一部小说，以及它的漫画、动画和游戏，',
      sub: '在 REZICS 中有四个身份，关系都在同一张图上。任何人用任何语言更正一条事实，引用它的页面也会更新。',
    },
    identity: {
      eyebrow: '通用索引',
      headline: '不同语言的名称，指向同一个身份。',
      body: [
        '同一部作品在中文、日文和英文中各有名称，在 REZICS 都指向同一个身份。版本、译本和改编各自清晰，又彼此相连。',
        '你的书库、评分和进度都与这个身份关联。换一种语言浏览，看到的仍是同一条记录。',
      ],
      link: '查看通用索引',
      imageAlt: '五张大小相同、颜色不同的纸片依次错开叠放，像同一张纸的五种颜色。',
    },
    community: {
      eyebrow: '社区与专区',
      headline: '围绕作品相聚，也能拥有自己的网站。',
      body: [
        '讨论、评分和书单都关联到作品本身。社区让人们因故事、语言或共同兴趣相聚，各自拥有成员、规则和管理方式。',
        '通过 Zone 为社区搭建完整网站，自定义页面、导航和主题，数据仍来自同一张图。',
      ],
      link: '查看社区与专区',
      imageAlt: '一张深青色的纸折成小屋，立在纸面上，旁边散落着几张小小的彩色纸片。',
    },
    platform: {
      eyebrow: '五个模块',
      headline: '一个平台，同时提供书库、商店、数据库、论坛和 Wiki。',
      lead: '九种内容都由同样五个模块组成。新增一种内容只需配置，无须另做一个应用。',
      modules: {
        'universal-index': '一个身份、所有版本，以及跨语言的名称和关系',
        community: '社区、讨论、评分、书单和关注',
        zones: '每个社区都能在共享图谱上搭建自己的网站和 Wiki+',
        create: '写作、阅读、版本、发布和授权',
        trust: '来源与证据、权利、管理规则和隐私',
      },
    },
    agents: {
      eyebrow: '开发者与 AI 代理',
      headline: '同一套 API，连接网站和你的应用。',
      lead: '通过 API、MCP 服务器和 SDK，让你的应用或代理读取数据、管理书库并提交提案。代理按照你的授权操作，变更提案经人工审核后才会应用。',
      link: '查看开发者资源',
      code: ['# 搜索目录，无需登录', 'curl -G \\', '  "$REZICS_API/v1/search/catalogue" \\', '  --data-urlencode "q=轻小说" \\', '  -d language=zh-Hans -d limit=5'].join('\n'),
      codeLabel: '使用 curl 搜索 REZICS 目录的请求示例',
      caption: '将 REZICS_API 设为 API 服务地址。language 指定搜索结果的显示语言。',
    },
    principles: {
      eyebrow: '原则',
      headline: '我们对每位用户的承诺。',
      items: [
        { title: '源代码公开', body: 'REZICS 以 AGPL-3.0 许可公开源代码，任何人都可以阅读、搭建和改进。' },
        { title: '不使用广告追踪器', body: '我们不使用广告追踪器，也不出售个人数据。' },
        { title: '私人数据不用于训练', body: '默认不会用私人草稿和阅读记录训练 AI 模型。只有你明确选择加入后才会使用。' },
        { title: '数据可以带走', body: '书库、书单和草稿都可以导出，基本参与和导出不收费。' },
        { title: '自动化操作会明确标注', body: '官方和第三方自动化操作都会公开标明自动化身份，并注明负责的运营者。' },
      ],
    },
    finale: {
      headline: '带上你在意的内容，一起加入。',
      body: '创建一个账号，你的书库、书单和评分都会关联到同一张图。',
    },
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
