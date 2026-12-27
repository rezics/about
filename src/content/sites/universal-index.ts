import type { MiniSite } from '../schema';


export interface Item {
  title: string;
  body: string;
}

export interface IndexStrings {
  hero: { eyebrow: string; headline: string; lede: string; alt: string };
  names: {
    label: string;
    headline: string;
    lead: string;
    /** `lang` is a BCP 47 tag; the Japanese title is set in a Japanese face (Noto Sans TC lacks 録). */
    names: { name: string; lang: string; label: string }[];
    caption: string;
  };
  people: { label: string; headline: string; lead: string; rows: Item[]; characters: string };
  layers: { label: string; headline: string; lead: string; alt: string; items: Item[]; aside: string };
  relations: {
    label: string;
    headline: string;
    lead: string;
    /** Illustrative works, where `kind` colours its tile. */
    items: { id: string; rel: string; name: string; line: string; kind: 'books' | 'manga' | 'anime' | 'visual-novels' }[];
    note: string;
  };
  values: { label: string; headline: string; lead: string; items: Item[] };
  merge: { label: string; headline: string; lead: string; items: Item[] };
  closing: string;
}

export default {
  id: 'universal-index',
  base: '/engine/universal-index/',
  name: '目錄',
  theme: { module: 'universal-index' },
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: 'REZICS 目錄',
        description: '從不同書名、譯本和版本追查同一本書。比較兩份目錄，引用手上版本的段落。',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: '使用方式',
      headline: '從書名找到那本書。',
      lede: '朋友用日文書名推薦小說，譯本早已在你的書架上。目錄能將兩者連起來。',
      alt: '深色紙上排著許多方形紙片，其中一張翹起一角。',
    },
    names: {
      label: '標題',
      headline: '三張封面，同一部小說。',
      lead: '朋友記得的書名只出現在一張封面上。先用那個書名查找，再核對作者，瀏覽各個版本。',
      names: [
        { name: '00:01', lang: 'zh-Hant', label: '臺灣版書名' },
        { name: '午前零時の駅', lang: 'ja', label: '日文原名' },
        { name: 'The Last Train', lang: 'en', label: '英文書名' },
      ],
      caption: '虛構範例。只憑相同書名，也可能找到完全不同的書。',
    },
    people: {
      label: '署名',
      headline: '仔細看小字。',
      lead: '書名頁上有三個名字。從你感興趣的部分查找對應署名。',
      rows: [
        { title: '作者', body: '開啟小說家的條目，找找上一本書。' },
        { title: '譯者', body: '英文版用筆名署名。署名可保留原拼法，並連到譯者的其他作品。' },
        { title: '繪者', body: '蝴蝶頁上的地圖是這次印刷才有的。別急著把功勞歸給作者，先查查是誰畫的。' },
      ],
      characters: '故事裡的名字會帶你去別處。從書籍開啟「角色」，找到站長。',
    },
    layers: {
      label: '收藏庫',
      headline: '選擇你讀的那一本。',
      lead: '對結局的評論、第 217 頁的引文，以及妹妹借走平裝書的紀錄，各有適合存放的地方。',
      alt: '深灰、灰色與綠色紙張交疊，一角向上捲起。',
      items: [
        { title: '作品', body: '開啟小說，追蹤故事相關討論或撰寫評論。' },
        { title: '版本', body: '選擇語言、出版社和格式。引用第 217 頁時，請選這個條目。' },
        { title: '你的藏書', body: '在收藏庫分別存放平裝書和電子書。藏書詳細資料僅供自己查看。' },
      ],
      aside: '即使 REZICS 沒有正文可提供，目錄也能記載章節資料。請在想讀的版本上尋找閱讀連結。',
    },
    relations: {
      label: '相關作品',
      headline: '另一條回到車站的路。',
      lead: '假設讀者第一次見到乘客是在螢幕上。當目錄從書籍延伸到其他媒體，這些範例展示了作品關聯可能帶讀者去的地方。',
      items: [
        { id: 'shinyaku', rel: '續作', name: 'First Light', line: '乘客在黎明時分歸來。', kind: 'books' },
        { id: 'souyaku', rel: '前傳', name: 'Before Midnight', line: '站長第一次值班。', kind: 'books' },
        { id: 'manga', rel: '改編作品', name: '漫畫', line: '另一位畫家從對面畫下車站。', kind: 'manga' },
        { id: 'anime', rel: '改編作品', name: '動畫', line: '第一集以尾聲開場。', kind: 'anime' },
        { id: 'railgun', rel: '外傳', name: 'The Ticket Office', line: '售票員聽見列車，卻始終看不見它。', kind: 'manga' },
        { id: 'vn', rel: '改編作品', name: '視覺小說', line: '玩家可以登上列車。', kind: 'visual-novels' },
      ],
      note: '這些都是虛構作品。首個公開版本著重於探索書籍、系列和版本。',
    },
    values: {
      label: '比較',
      headline: '尋找加收的章節。',
      lead: '平裝版以〈The Passenger〉作為尾聲。線上連載到第十二章為止。開啟作品的「版本」，比較章節清單。',
      items: [
        { title: '試試其他順序', body: '核對目錄順序。有些版本可能把尾聲當作序章。' },
        { title: '核對兩個位置', body: '同一章可能在一個版本裡出現兩次。開啟你記得的那一次。' },
        { title: '別只看第一頁', body: '先載入更多章節，再判斷是否缺少尾聲。接著核對印刷版目錄。' },
      ],
    },
    merge: {
      label: '引用',
      headline: '告訴朋友去哪裡找。',
      lead: '有相同平裝版的讀者不用電子檔也能核對第 217 頁。提供他們需要的細節。',
      items: [
        { title: '尋找版本', body: '在「引用」輸入 ISBN 或貼上公開條目連結。核對出版社和日期。' },
        { title: '加入位置', body: '在版本旁輸入「The Passenger，第 217 頁」，再加入引文。' },
        { title: '加入第二段引文', body: '再次使用「引用」，加入先前發生在同一月台的場景，另註頁碼。' },
        { title: '核對清單', body: '匯出前，對照手上的書檢閱有變更的紀錄。' },
        { title: '分享結果', body: '複製文內引用與對應的參考書目。兩段引文可以指向同一來源。' },
      ],
    },
    closing: '看看兩個版本有哪些共同之處。',
  },
} satisfies MiniSite<IndexStrings>;
