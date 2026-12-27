import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS｜開放的通用索引與社群',
    description:
      '在 REZICS 探索書籍、動畫、漫畫、遊戲、視覺小說和軟體，也能查找 MCP 伺服器、技能與 API。整理清單、評分、參與討論，和同好一起編寫 Wiki+。',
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
  home: {
    hero: {
      headline: '你在乎的一切，都在同一個索引裡。',
      lede: '書、動畫、漫畫、遊戲、軟體與視覺小說，還有 AI 代理用的工具。每一樣東西只有一個身分，討論、評分與 Wiki 都跟著它。',
      primary: '前往 REZICS',
      imageAlt: '暖白紙面上，九張不同顏色的方形色紙交疊散開，窗光從左上方斜斜落下。',
    },
    kinds: {
      eyebrow: '九種東西',
      headline: ['每一種東西，都有自己的地方；', '背後是同一個索引，同一個帳號。'],
      lines: {
        anime: '季、集與播出日程',
        manga: '單行本、每一話與譯本',
        software: '能不能跑、去哪取得',
      },
    },
    statement: {
      text: '一部小說、它的漫畫、動畫與遊戲，',
      sub: '在 REZICS 是四個身分、一張關係圖；有人在任何語言更正一筆事實，用到它的頁面也會更新。',
    },
    identity: {
      eyebrow: '通用索引',
      headline: '不同語言的名字，指向同一個身分。',
      body: [
        '同一部作品在中文、日文與英文裡各有名稱，在 REZICS 都指向同一個身分。版本、譯本與改編各自分明，又彼此相連。',
        '你的書庫、評分與進度跟著這個身分走，換一種語言瀏覽，看到的仍是同一筆紀錄。',
      ],
      link: '看通用索引',
      imageAlt: '五張同樣大小、不同顏色的紙片依序錯開疊放，像同一張紙的五種顏色。',
    },
    community: {
      eyebrow: '社群與站點',
      headline: '圍著作品相聚，也有自己的網站。',
      body: [
        '討論、評分與清單都連到作品本身。Realm 讓人圍著故事、語言或共同興趣相聚，各有成員、規則與管理。',
        '用 Zone 為社群建立完整網站，自訂頁面、導覽與主題，資料仍取自同一張圖。',
      ],
      link: '看社群與站點',
      imageAlt: '一張深青色的紙摺成一座小屋立在紙面上，旁邊散著幾張小小的彩色紙片。',
    },
    platform: {
      eyebrow: '五個模組',
      headline: '一個平台，同時是書庫、商店、資料庫、論壇與 Wiki。',
      lead: '九種東西都由同樣五個模組組成。新增一種東西靠的是設定，不必另做一個應用程式。',
      modules: {
        'universal-index': '一個身分、所有版本、跨語言的名稱與關聯',
        community: 'Realm、討論、評分、清單與追蹤',
        zones: '每個社群在共享的圖上架起自己的網站與 Wiki+',
        create: '寫作、閱讀、版本、上架與授權',
        trust: '來源與證據、權利、管理規則與隱私',
      },
    },
    agents: {
      eyebrow: '開發者與 AI 代理',
      headline: '同一套 API，從網站到你的應用程式。',
      lead: '用 API、MCP 伺服器與 SDK，讓你的應用程式或代理讀取資料、管理書庫與送出提案。代理依照你的授權行事，變更提案經人審核後才套用。',
      link: '看開發者資源',
      code: ['# 搜尋目錄，不需要登入', 'curl -G \\', '  "$REZICS_API/v1/search/catalogue" \\', '  --data-urlencode "q=輕小說" \\', '  -d language=zh-Hant -d limit=5'].join('\n'),
      codeLabel: '用 curl 搜尋 REZICS 目錄的請求範例',
      caption: '將 REZICS_API 設為 API 服務網址。language 指定搜尋結果的顯示語言。',
    },
    principles: {
      eyebrow: '原則',
      headline: '我們對每一位使用者的承諾。',
      items: [
        { title: '原始碼公開', body: 'REZICS 以 AGPL-3.0 授權公開原始碼，任何人都能閱讀、架設與改進。' },
        { title: '沒有廣告追蹤器', body: '我們不使用廣告追蹤器，不出售個人資料。' },
        { title: '私人資料不拿來訓練', body: '預設不拿私人草稿與閱讀紀錄訓練 AI 模型，需要你另外明確加入。' },
        { title: '資料帶得走', body: '書庫、清單與草稿都能匯出，基本參與與匯出不收費。' },
        { title: '自動化一定標明', body: '官方與第三方的自動化操作都會公開自己是自動化，並寫明負責的營運者。' },
      ],
    },
    finale: {
      headline: '帶著你在乎的東西進來。',
      body: '建立一個帳號，你的書庫、清單與評分都放進同一張圖。',
    },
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
