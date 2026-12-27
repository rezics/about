import type { MiniSite } from '../schema';


export interface Item {
  title: string;
  body: string;
}

export interface ZonesStrings {
  hero: { eyebrow: string; headline: string; lede: string; alt: string };
  routes: {
    label: string;
    headline: string;
    lead: string;
    caption: string;
    /** Route title and its path; `depth` indents a child route. */
    entries: { title: string; path: string; depth?: 1; note?: string }[];
    note: string;
  };
  templates: { label: string; headline: string; lead: string; steps: Item[]; note: string };
  themes: { label: string; headline: string; lead: string; items: Item[] };
  wiki: { label: string; headline: string; lead: string; items: Item[] };
  shared: { label: string; headline: string; lead: string; more: string; alt: string };
  log: { label: string; headline: string; lead: string; caption: string; entries: Item[]; items: Item[] };
  closing: string;
}

export default {
  id: 'zones',
  base: '/engine/zones/',
  name: '專區',
  theme: { module: 'zones' },
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '讀者與社團的專區',
        description: '造訪讀書會網站，找出本週章節或製作自己的指南。了解專區能分享什麼，以及哪些討論僅限成員參與。',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: '使用方式',
      headline: '讓新讀者知道從哪裡開始。',
      lede: '專區是為特定主題或團體設立的網站。為社團建置首頁、列出閱讀順序，並說明如何加入。',
      alt: '門後是一棟摺紙屋，每個房間都有一張色紙。',
    },
    routes: {
      label: '夜車讀書會',
      headline: '新讀者週五加入。',
      lead: '大多數成員已讀完十二章。新讀者想趕上進度，又怕先看到結局。把本週的頁面傳給對方吧。',
      caption: '虛構讀書會的專區頁面範例',
      entries: [
        { title: '歡迎', path: '/' },
        { title: '閱讀順序', path: '/reading' },
        { title: '本週五', path: '/reading/friday', depth: 1 },
        { title: '該帶哪個版本', path: '/editions' },
        { title: '最後一章之後', path: '/ending', note: '劇透' },
        { title: '加入方式', path: '/join' },
        { title: '讀書會歷史資料', path: '/archive' },
      ],
      note: '這些路徑屬於讀書會網站。使用「複製連結」就能把已儲存頁面的完整網址交給訪客。',
    },
    templates: {
      label: '建立專區',
      headline: '先做兩個頁面。',
      lead: '第一次聚會有歡迎頁和閱讀指南就夠了。首個公開版本以自行撰寫的頁面為主。',
      steps: [
        { title: '為網站命名', body: '在「我的專區」選擇「建立專區」。先用「簡易頁面」加入標題和文字。' },
        { title: '歡迎訪客', body: '說明團體讀什麼、多久聚會一次，以及從哪裡開始。' },
        { title: '新增閱讀指南', body: '在第二頁寫上章名和閱讀終點，再把頁面加入導覽列。' },
        { title: '回頭讀一遍', body: '儲存網站。在儲存後的預覽中，走一次新成員會走的路徑。' },
      ],
      note: '新頁面儲存完成後再傳送連結。',
    },
    themes: {
      label: '瀏覽權限',
      headline: '選擇誰能造訪。',
      lead: '變更專區的瀏覽對象會影響所有頁面。發布前請確認設定。',
      items: [
        { title: '私人', body: '草擬修改內容、準備自行檢閱時，先將網站設為私人。' },
        { title: '不公開列出', body: '持有有效連結的人都能造訪。請勿寫入私人聚會細節。' },
        { title: '公開', body: '廣泛分享閱讀指南。以訪客身分查看發布結果。' },
      ],
    },
    wiki: {
      label: '閱讀順序',
      headline: '一本書，兩個週五。',
      lead: '在「清單」建立收藏集，方便讀者跟上進度。可從專區連到這份公開指南。',
      items: [
        { title: '第一次聚會', body: '加入小說，把閱讀終點設在第十二章。問問大家，誰可能還在月台等候？' },
        { title: '第二次聚會', body: '再加入同一本書，把閱讀終點設為尾聲，並為這次聚會另寫討論題。' },
        { title: '每週一次', body: '以訪客身分預覽清單。分享本週項目的連結，讓讀者直接看到對應的討論題。' },
        { title: '保留驚喜', body: '讀者準備好後可展開排定的討論題。凡是能查看該項目的人都能閱讀。' },
      ],
    },
    shared: {
      label: '讀書會',
      headline: '在社群裡討論。',
      lead: '專區說明參與方式。社群則有成員、規則和討論。指南裡可以放討論串連結。',
      more: '公開指南可以連到成員限定的討論。讀者仍須有社群存取權才能開啟。',
      alt: '兩座摺紙建築分立在同一條淡藍色紙帶上。',
    },
    log: {
      label: '後續編輯',
      headline: '聚會改到週六。',
      lead: '專區設為公開或不公開列出後，儲存的修改會立即顯示。大幅改寫前，請先將網站改回私人。',
      caption: '變更後讀書會主辦人要核對的事項',
      entries: [
        { title: '網站', body: '更新歡迎頁和本週說明。' },
        { title: '時程', body: '修改收藏集項目的日期。原有連結會指向更新後的項目。' },
        { title: '討論', body: '在社群裡通知大家。只追蹤專區的讀者可能看不到限制瀏覽的回覆。' },
      ],
      items: [
        { title: '分享單一頁面', body: '開啟已儲存的頁面，使用「複製連結」。' },
        { title: '追蹤網站動態', body: '追蹤專區。登入後可在側邊欄找到已追蹤的專區。' },
        { title: '顯示即時清單', body: '首個公開版本之外，嵌入收藏集、已儲存的搜尋及即時目錄結果需另取得權限。' },
      ],
    },
    closing: '為下一位新成員製作指南。',
  },
} satisfies MiniSite<ZonesStrings>;
