import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS｜開放的通用索引與社群',
  },
  nav: {
    products: '產品',
    engine: '模組',
    developers: '開發者',
    roadmap: '路線圖',
    menu: '選單',
    close: '關閉',
    skip: '跳到主要內容',
    action: '前往 REZICS',
    productsIntro: {
      title: '九種東西，同一個索引',
      body: '每一種都有自己的頁面，底下是同一套部件與同一張圖。',
      all: '看全部',
    },
    engineIntro: {
      title: '五個模組，十五個部件',
      body: '每一種東西都由這些模組組成，社群與開發者也用它們來建造。',
      all: '看引擎全貌',
    },
    groups: { works: '作品與軟體', agents: 'AI 代理與開發者' },
  },
  notFound: {
    meta: {
      title: '找不到這個頁面',
      description:
        'REZICS 上找不到這個網址對應的頁面。你可以返回首頁、瀏覽作品目錄或選擇指南，繼續尋找作品、發行版本或開發工具。',
    },
    eyebrow: '404',
    headline: '這一頁不在這裡。',
    body: '連結可能已變更。請返回首頁或選擇下方主題。',
    back: '回到首頁',
    imageAlt: '一張淡藍色的紙中間剪去一個方形的洞，透出底下的紙面，被剪下的那一塊不見了。',
    restart: '繼續搜尋',
  },
  footer: {
    tagline: '開放的通用索引與社群',
    sitemap: '網站導覽',
    agents: 'AI 代理',
    source: '原始碼',
    sourceUrl: 'https://github.com/rezics/rezics-next',
    colophon: '本站不做流量分析，也不載入第三方資源。',
    copyright: '© 2026 REZICS Inc.',
  },
};
