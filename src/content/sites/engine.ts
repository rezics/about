import type { CoverText } from '../schema';
import type { MiniSite, ModuleId, PartId } from '../schema';

export interface EngineStrings {
  hero: CoverText & { example: string };
  picker: {
    label: string;
    headline: string;
    lead: string;
    legend: string;
    /** `{kind}` */
    listTitle: string;
    /** `{kind}` */
    link: string;
    note: string;
  };
  statement: [string, string];
  parts: { label: string; headline: string; lead: string; toggle: string; example: string; examples: Record<PartId, string> };
  modules: { label: string; headline: string; lead: string; roles: Record<ModuleId, string> };
  config: { label: string; headline: string; lead: string; items: { title: string; body: string }[]; note: string };
  closing: string;
}

export default {
  id: 'engine',
  base: '/engine/',
  name: '使用方式',
  next: 'universal-index',
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: 'REZICS 的運作方式',
        description: '從平裝書追查缺漏的章節，一路找到讀書會。探索目錄、比較來源，為自己的寫作選擇工作區。',
      },
    },
  ],
  strings: {
    hero: {
      headline: ['作品之間，', '處處有線索。'],
      lede: '一部小說可以有幾種結局。循著版本、章節和讀者留下的線索，看看 REZICS 如何把它們連起來。',
      example: '你讀完小說時，月台上空無一人。朋友卻記得有人下車。你們讀的是同一本書。',
    },
    config: {
      label: 'The Last Train',
      headline: '翻開兩個版本。',
      lead: '在 REZICS 查找這本書。到「版本」比較線上連載和朋友手上平裝版的章節。',
      items: [
        { title: '線上連載', body: '午夜，站長鎖上閘門。時刻表一片空白。' },
        { title: '平裝版', body: '剛過午夜，一列火車進站。一名乘客下了車。' },
        { title: '核對順序', body: '平裝版有相同的十二章，接著是名為〈The Passenger〉的尾聲。' },
        { title: '核對來源', body: '朋友在第 217 頁找到尾聲。目錄頁證實了標題和位置。' },
        { title: '帶回討論', body: '回覆時引用平裝版與頁碼。其他讀者就能拿自己的書核對結局。' },
      ],
      note: '目錄有缺漏，也可能只是還沒有人加入該章。下結論前先核對書本。',
    },
    statement: ['章節可以在 REZICS 擁有自己的頁面，', '即使它只收錄在紙本書裡。'],
    modules: {
      label: '使用方式',
      headline: '跟著乘客走。',
      lead: '尾聲給了讀書會一個值得討論的新結局，也給了作者另一個故事的靈感。',
      roles: {
        'universal-index': '尋找收錄尾聲的版本',
        community: '問問誰看見了乘客',
        zones: '為讀書會製作指南',
        create: '寫下另一個結局',
        trust: '核對證據',
      },
    },
    picker: {
      label: '工作區',
      headline: '帶著自己的問題來。',
      lead: '選擇任務，開啟對應指南。REZICS 仍在開發中，首版優先支援書籍與站內連載小說。',
      legend: '工作區指南',
      listTitle: '探索{kind}',
      link: '了解{kind}',
      note: '把工作區加入書籤，下次就能直接從這裡開始。分享作品時，請使用成品連結。',
    },
    parts: {
      label: '書籍之外',
      headline: '一條線索能跨越不同領域。',
      lead: '想像一下，在電影裡再次見到那座車站，或在遊戲裡聽到它的發車音樂。涵蓋更廣的索引能幫你回答以下問題。',
      toggle: '探索更多關聯',
      example: '舉例來說',
      examples: {
        identity: '小說家也寫了遊戲劇本。哪些署名屬於這位作者？',
        names: '譯者把車站名稱譯成什麼？',
        editions: '哪一刷的蝴蝶頁上有地圖？',
        credits: '旋律由誰創作，又由誰演奏？',
        relations: '哪部改編作品的最後一幕取自平裝版？',
        facets: '哪些翻譯推理小說以夜車為背景？',
        ratings: '讀書會評的是故事還是譯文？',
        discussion: '哪些讀者注意到第二位乘客？',
        wiki: '哪一段提到車站的名字？',
        lists: '你會在看電影之前還是之後讀尾聲？',
        progress: '改讀紙本之前，連載讀到哪裡了？',
        follow: '想看作者更新，還是這本書的相關討論？',
        offers: '某家書店賣的是哪個版本？',
        specs: '互動改編版能在你的裝置上執行嗎？',
        schedule: '讀書會何時聚會討論最後一章？',
      },
    },
    closing: '找個起點。',
  },
} satisfies MiniSite<EngineStrings>;
