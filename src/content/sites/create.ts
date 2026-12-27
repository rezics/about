import type { MiniSite } from '../schema';
import type { ModuleFamilyStrings, ModuleSection, ModuleStatement } from './community';

export interface CreateStrings {
  hero: { headline: string; lede: string; imageAlt: string };
  contentsLabel: string;
  writing: ModuleSection;
  world: ModuleSection;
  chapters: ModuleSection;
  editions: ModuleSection & {
    specimen: {
      label: string;
      items: { title: string; value: string; unit: string; note: string }[];
      caption: string;
    };
  };
  copyright: ModuleStatement;
  rights: ModuleSection;
  sell: ModuleSection;
  /** Review checklist for the release. */
  account: ModuleSection & {
    rows: { label: string; detail: string; kind: 'paid' | 'deduct' | 'net' | 'share' }[];
    deduct: string;
    caption: string;
  };
  /** The module family (SITE.md): the ring's three labels and the page's closing line. */
  family: ModuleFamilyStrings;
}

const strings: CreateStrings = {
  contentsLabel: '本頁內容',
  hero: {
    headline: '寫下下一章。',
    lede: '在工作室建立一本私人書籍。寫好一個結局，或讓讀者決定末班車進站時會發生什麼事。',
    imageAlt: '深色書脊裝訂著邊緣帶有色彩的摺頁。',
  },
  writing: {
    label: '初稿',
    headline: '從腦海裡浮現的場景寫起。',
    lead: '末班車早已駛離，站長卻聽見一聲汽笛。即使還沒想好第一章的標題，也可以先寫下這一幕。',
    facts: [
      { title: '建立私人書籍', body: '在工作室選擇「新增書籍」。填入暫定書名和開篇文字，再核對授權條款。' },
      { title: '儲存場景', body: '選擇「新增章節」，寫下幾行字。使用「儲存草稿」，將這一版存入「章節草稿」。' },
      { title: '找回場景', body: '在已儲存的草稿中搜尋「汽笛」。尚未放進大綱的章節也會列入搜尋。' },
      { title: '回到先前的句子', body: '在「版本歷程」比較段落。把舊版文字複製到目前的草稿再修改。' },
      { title: '安排前先讀一遍', body: '預覽章節。決定場景放在哪裡之前，已儲存的內容仍為私人。' },
    ],
  },
  world: {
    label: '遊戲書',
    headline: '讓讀者打開閘門。',
    lead: '遊戲書能記住決定，讓後面的段落隨之改變。在這個短例中試著做個選擇。',
    facts: [
      { title: '打開閘門', body: '一個孩子走上月台。「你守約了。」她說。' },
      { title: '搖鈴', body: '列車長回以兩聲短哨。一扇車窗滑開。' },
      { title: '靜待不動', body: '列車悄然駛離。鐵軌之間躺著一只寫有你名字的信封。' },
      { title: '寫下選項', body: '在場景中插入「讀者選擇」。每個選項都可以就地繼續或前往另一章。' },
      { title: '記住決定', body: '記住讀者選了哪一項。稍後使用條件段落，讓孩子、汽笛聲或信封再度出現。' },
      { title: '試玩不同路線', body: '選擇「試玩草稿」。回到閘門前，試試另一條路，再儲存章節。' },
    ],
  },
  chapters: {
    label: '大綱',
    headline: '替場景找個位置。',
    lead: '草稿叫〈汽笛〉，目錄裡你更想用〈乘客〉。兩個標題都可以保留。',
    facts: [
      { title: '加入已儲存的版本', body: '檢閱文字與授權條款。為章節設定對外顯示的標題，再附加到私人大綱末尾。' },
      { title: '調整順序', body: '開啟「編輯大綱」，將這一幕放在站長鎖門之後。' },
      { title: '試著修訂', body: '改寫最後一句並儲存。大綱仍會沿用先前的版本。' },
      { title: '選擇替換版本', body: '檢閱大綱變更，比較兩段文字，確認想採用的版本。' },
      { title: '測試路線', body: '互動故事要逐一試過每個選項，確保所有目的地都在大綱內。' },
    ],
  },
  editions: {
    label: '發布',
    specimen: {
      label: '連載發布前的範例',
      items: [
        { title: '私人大綱', value: '13', unit: '章', note: '新結局和第四章的一處更正。' },
        { title: '讀者版本', value: '12', unit: '章', note: '第四章仍保留原文。' },
      ],
      caption: '只發布第十三章，第四章的更正仍會保密。',
    },
    headline: '只發布新結局。',
    lead: '讀者正等著第十三章，你卻還在斟酌第四章的修改。選擇這次要發布多少內容。',
    facts: [
      { title: '加入一章', body: '選擇「檢閱單章以供發布」。選取新章節，重讀這一版已儲存的文字。' },
      { title: '核對位置', body: '確認章節位置，包括各部標題和附加的語言版本。' },
      { title: '核對結果', body: '從已發布的快照開啟「閱讀」。循章節連結查看讀者能開啟哪些內容。' },
      { title: '更正一章', body: '第四章準備好後，替換已公開的修訂版。確認前先核對目前版本。' },
      { title: '移動或重新命名', body: '替換目錄即可移動章節或更改已發布的標題。' },
      { title: '替換整本書', body: '選取要提供給讀者的所有章節。發布前檢閱缺漏和變更。' },
    ],
    note: '首次發布時，先發布書籍開篇。所有章節仍設為私人時，也能分享簡介。',
  },
  copyright: {
    statement: '章節可以從一篇文章開始。',
    sub: '在一本書裡是開場，在另一本書裡則放在結局之後。',
  },
  rights: {
    label: '參與者',
    headline: '邀請另一位作者加入。',
    lead: '朋友寫了一篇貼文，談到啟發你創作的鐵路。你想把這篇文章收作後記。',
    facts: [
      { title: '選擇文字', body: '選取貼文確切的已儲存版本。文章保留原作者署名。' },
      { title: '約定使用方式', body: '若是私人貼文，須由作者授權在這本書中使用該版本。' },
      { title: '安排文章位置', body: '在大綱中為文章命名，放在最後一章之後。' },
      { title: '考慮更正', body: '若作者修訂貼文，自行決定書中是否改用新版。' },
      { title: '授權終止時', body: '若作者撤銷授權，即使是先前發布的版本，讀者也可能無法再閱讀該文。' },
      { title: '繼續寫作', body: '你自己的章節不受後記使用授權影響。' },
    ],
  },
  sell: {
    label: '譯本',
    headline: '讓另一種語言也保留完整選項。',
    lead: '「閘門」換個說法，仍應讓讀者遇見同一個孩子。檢閱用字時也要檢查路線。',
    facts: [
      { title: '選擇來源', body: '在新語言的章節草稿中開啟「翻譯」，選擇來源章節和語言。' },
      { title: '補齊缺漏', body: '完成標為「待翻譯」的句子。套用變更前先核對刪除項目。' },
      { title: '核對選項', body: '確認譯文中每個選項都有預期的規則和目的地。' },
      { title: '區分重複標題', body: '若兩章同名，請比較它們在大綱中的位置。' },
      { title: '附加草稿', body: '儲存譯文。到原章節開啟「章節正文語言」，附加該版本。' },
      { title: '閱讀兩條路線', body: '用兩種語言試玩這一幕。發布前檢閱所有附加文字。' },
    ],
  },
  account: {
    label: '最後檢查',
    headline: '再走一遍整本書。',
    lead: '確認讀者可以選哪些路線。互動版和純閱讀版可以共用同一份原稿。',
    rows: [
      { label: '開篇', detail: '核對發布時的書名、簡介和選填的目錄連結。', kind: 'paid' },
      { label: '章節', detail: '納入所有選項能到達的章節。', kind: 'deduct' },
      { label: '起點', detail: '指定遊戲從該章節第幾次出現的位置開始。', kind: 'deduct' },
      { label: '第一個選擇', detail: '確保新玩家即使沒有點數或線索也能選擇。', kind: 'deduct' },
      { label: '語言', detail: '核對附加版本與變更過的目的地。', kind: 'net' },
      { label: '發行版本', detail: '閱讀擬議變更，確認已檢閱的選取內容。', kind: 'share' },
      { label: '閱讀器', detail: '開啟「目錄」查看故事路線。讀者也能自由瀏覽章節。', kind: 'share' },
    ],
    deduct: '檢閱遊戲書發行版本',
    caption: '若發布中斷，請保持檢閱畫面開啟，重試同一操作。再次變更前先查看「發布歷程」。',
  },
  family: { closing: '選擇讀者能看到的內容。' },
};

export default {
  id: 'create',
  base: '/engine/create/',
  name: '工作室',
  theme: { module: 'create' },
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '在工作室寫作與發布',
        description: '試試遊戲書的選項，跟著章節從草稿走到發布，看看如何只發布新結局，讓先前的更正保持私人狀態。',
      },
    },
  ],
  strings,
} satisfies MiniSite<CreateStrings>;
