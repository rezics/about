import type { MiniSite } from '../schema';

export interface Item {
  title: string;
  body: string;
}

export interface RoadmapStrings {
  hero: { headline: string; lede: string; alt: string };
  order: { label: string; headline: string; lead: string; steps: Item[] };
  further: { label: string; headline: string; lead: string; items: Item[] };
  statement: [string, string];
  promises: { label: string; headline: string; lead: string; items: Item[] };
  constant: { label: string; headline: string; items: Item[] };
  closing: string;
}

export default {
  id: 'roadmap',
  base: '/roadmap/',
  name: '發展計畫',
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: 'REZICS 發展計畫',
        description: '首個公開版本以書籍和站內連載小說為主。看看讀者、作者和讀書會可以期待哪些功能，哪些構想仍在評估。',
      },
    },
  ],
  strings: {
    hero: {
      headline: '從書籍開始。',
      lede: 'REZICS 仍在開發中。首個公開版本將著重於找書、閱讀已開放章節，以及發布自己的作品。',
      alt: '深灰色長紙帶徐徐展開，上面依序排列著彩色紙標。',
    },
    order: {
      label: '首個公開版本',
      headline: '從翻開第一頁到下次回訪。',
      lead: '無論是書架上的藏書，還是作者在這裡發布的作品，我們希望你總有理由再翻開它。',
      steps: [
        { title: '找到你的版本', body: '輸入書名或 ISBN 找書。對照手中的書，核對語言、譯者與章節順序。' },
        { title: '閱讀或遊玩', body: '在閱讀器開啟可讀的文字。閱讀遊戲書時，可以依選項前進，也能自由瀏覽其他章節，保留原有路線進度。' },
        { title: '保留閱讀位置', body: '在收藏庫記下借來的平裝書。選擇「繼續」回到上次的閱讀階段。' },
        { title: '交流筆記', body: '儲存私人想法、提議更正維基，或與讀書會討論結局。' },
        { title: '發布章節', body: '在工作室寫作，選擇已儲存的版本發布，再到閱讀器查看結果。' },
      ],
    },
    further: {
      label: '上線之後',
      headline: '有些工具另有時程。',
      lead: '指南可能介紹仍在開發的功能。以下項目不在首個公開版本內。',
      items: [
        { title: '收藏庫資料轉移', body: '從其他目錄匯入閱讀紀錄及匯出個人收藏庫，預計在後續版本提供。' },
        { title: '更多搜尋方式', body: '進階篩選和依特定社群評分排序書籍的功能將在日後推出。' },
        { title: '專區即時清單', body: '社團可以先自行撰寫頁面。嵌入持續更新的目錄或收藏集需另取得權限。' },
        { title: '私人訊息', body: '首版著重討論串和收件匣通知。私訊暫不開放。' },
        { title: '購買', body: '收藏庫可記錄已有的書。結帳、訂單與創作者款項撥付暫不開放。' },
        { title: 'Vault', body: '代管版 Vault 測試計畫有獨立的開放名單。僅有 REZICS 帳號仍無法使用。' },
      ],
    },
    statement: ['明天，或許還能從', '十年前讀完的書中有新發現。'],
    promises: {
      label: '長期計畫',
      headline: '值得探索的關聯。',
      lead: '這些問題指引開發方向。每一項都需要證據支持，才能納入公開產品。',
      items: [
        { title: '片尾之後', body: '影集調換了兩章的順序。追完劇的人該從小說哪裡接著讀？' },
        { title: '熟悉的曲調', body: '遊戲片頭和電影片尾用的是同一段旋律。你聽到的是同一份錄音，還是兩次不同的演奏？' },
        { title: '另一個名字', body: '譯者用筆名在劇本上署名。哪一筆署名能將電影和書架上的書連起來？' },
        { title: '另一種看法', body: '兩間實驗室給同一個模型不同分數。他們是在相同條件下測試同一版本嗎？' },
        { title: '故事裡的地方', body: '三座城鎮同名。原版書中夾著的地圖上畫的是哪一座？' },
      ],
    },
    constant: {
      label: '延續的紀錄',
      headline: '保留屬於你的細節。',
      items: [
        { title: '確切版本', body: '再次印刷時，段落位置可能變動。引用時仍須標明你所讀版本的頁碼。' },
        { title: '佐證資料', body: '新來源或許能解決舊爭議。讀者應該能看到更正的依據。' },
        { title: '自己的書架', body: '把書送人，也可以留下閱讀時寫的筆記。' },
        { title: '社團的觀點', body: '兩個團體可以對同一個故事有不同看法，各自保留討論。' },
        { title: '作品存取權', body: '我們希望直接提供更多作品。能否開放取決於各版本、語言及地區的授權。' },
      ],
    },
    closing: '查看首版涵蓋的內容。',
  },
} satisfies MiniSite<RoadmapStrings>;
