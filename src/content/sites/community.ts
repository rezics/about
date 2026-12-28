import type { CoverText } from '../schema';
import type { Item, MiniSite } from '../schema';

/** A guide section with eyebrow, serif heading, lead text and an optional hairline facts list. */
export interface ModuleSection {
  label: string;
  headline: string;
  lead?: string | string[];
  facts?: Item[];
  note?: string;
}

/** The module family's strings: the ring of the five modules and the page's closing line. */
export interface ModuleFamilyStrings {
  closing: string;
}

/** A figure with contextual information including a numeral, its unit and one sentence. */
export interface Figure {
  value: string;
  unit: string;
  body: string;
}

/** A large serif statement; `sub` is its muted second half. */
export interface ModuleStatement {
  statement: string;
  sub: string;
  body?: string;
}

export interface CommunityStrings {
  hero: CoverText & { example: string };
  contentsLabel: string;
  person: ModuleSection;
  lead: ModuleSection & {
    lead: string;
    /** Preview the same question in either forum. */
    specimen: {
      toggleLabel: string;
      toggle: [string, string];
      you: string;
      realm: string;
      follow: string;
      post: string;
      caption: string;
    };
  };
  realm: ModuleSection;
  leave: ModuleStatement;
  ratings: ModuleSection & { figures: Figure[] };
  follow: ModuleSection;
  feed: ModuleSection;
  recognition: ModuleSection;
  /** The module family (SITE.md): the ring's three labels and the page's closing line. */
  family: ModuleFamilyStrings;
}

const strings: CommunityStrings = {
  contentsLabel: '本頁內容',
  hero: {
    headline: ['還有人，', '讀過這一頁。'],
    lede: '從一段喜歡的文字聊起，找到想一起讀下一本書的人。',
    example: '讀書會成員都以為末班車上空無一人，卻有一位讀者看到乘客。把兩個版本放在一起討論吧。',
  },
  person: {
    label: '回覆',
    headline: '回應讓你改變想法的那句話。',
    lead: '讀到討論串中段，有人貼出你漏看的細節。讓這段對話方便回查。',
    facts: [
      { title: '閱讀上層貼文', body: '開啟對方回覆的貼文。對方談的可能是連載版，你手上的卻是平裝版。' },
      { title: '選擇回覆', body: '選擇要回應的對象，確認你有回覆權限。' },
      { title: '引用段落', body: '選取一句話，選擇「在回覆中引用」。引文會連回你讀過的版本。' },
      { title: '註明頁碼', body: '在頁碼旁註明版本，方便他人核對原文。' },
      { title: '儲存閱讀位置', body: '在「貼文詳細資料」標記讀到哪裡。選擇「繼續閱讀」就能回到該篇貼文。' },
    ],
  },
  lead: {
    label: '討論',
    headline: '選擇提問地點。',
    lead: '每個社群都有自己的成員和規則。你也可以在「全站」綜合論壇發起討論。試試下方兩個去處。',
    specimen: {
      toggleLabel: '為這則範例討論選擇發表地點',
      toggle: ['全站', '夜車讀書會'],
      you: '向 REZICS 全站讀者提問。開啟「討論」，即可在綜合論壇找到討論串。',
      realm: '到讀書會的社群提問。請遵守讀書會規則，部分讀者可能得先加入。',
      follow: '追蹤討論',
      post: '「第 217 頁下車的是誰？」',
      caption: '僅供示範。在這裡選擇論壇不會發布問題。',
    },
    facts: [
      { title: '從書籍開始', body: '開啟「討論」並確認發表地點。書籍頁面可能顯示多個社群的討論串。' },
      { title: '連結兩個版本', body: '在首篇貼文的「主題」加入相關條目。讀者就能從多處進入同一場討論。' },
      { title: '保留結局的驚喜', body: '發布前標記劇透。標題別透露驚喜。' },
      { title: '保留草稿', body: '若要核對平裝版，先儲存草稿，回來時再確認讀書會規則。' },
    ],
    note: '回覆中的連結能補充背景。要變更哪些條目連到討論串，若功能開放，請編輯首篇貼文連結的「主題」。',
  },
  realm: {
    label: '社群',
    headline: '尋找閱讀喜好相近的人。',
    lead: '有的讀書會每週讀一章，有的讀完全書才比較譯本。各自都能訂定劇透規則。',
    facts: [
      { title: '先逛逛', body: '在社群目錄中開啟團體的「關於」頁面，看看近期討論。' },
      { title: '加入', body: '確認團體是否開放加入。若申請仍在審核中，請先確認成員資格再試一次。' },
      { title: '尋找小說', body: '若讀書會設有百科，開啟「作品」並選擇該書，就能找到相關討論。' },
      { title: '提出問題', body: '在社群發起討論串。即使書架上沒有這本書，也可以選取。' },
      { title: '分享閱讀順序', body: '把同一本書加入收藏集兩次，為每次聚會分別設定閱讀終點。' },
      { title: '成立團體', body: '需要管理成員和內容時可建立社群。單一討論可在「全站」發起。' },
    ],
  },
  leave: {
    statement: '退出讀書會後，可能無法再查看該會的討論串。',
    sub: '若也想停止接收更新，請查看「收藏庫」中的「追蹤中」。',
  },
  ratings: {
    label: '評論',
    headline: '每個分數都對應一個問題。',
    lead: [
      '你喜歡這部小說，卻覺得對話難懂。分別回答兩個問題，就能保留這兩種看法。',
      '你可以撰寫評論解釋任一分數。選擇「全站」或你已加入的社群，也可以單獨發布評論。',
    ],
    figures: [
      { value: '8', unit: '整體', body: '你對小說的評分。日後更改其他答案不會影響這項評分。' },
      { value: '6', unit: '對話', body: '讀書會另外詢問角色說話方式時，你給出的評分。' },
      { value: '5', unit: '有效票數', body: '在特定團體中，作品針對某個問題顯示平均分數所需的最低票數。' },
    ],
    note: '這些分數僅供示範。共用問題的私人回答可匿名計入。選擇「在評論中顯示」後，評論讀者就能看到選定分數。',
  },
  follow: {
    label: '追蹤中',
    headline: '選擇想持續關注的內容。',
    lead: '追蹤作者看貼文、追蹤小說看相關討論，或追蹤讀書會看動態。到「收藏庫」的「追蹤中」調整選項。',
    facts: [
      { title: '作者', body: '看到熟悉的名字，追蹤前先核對帳號。' },
      { title: '書籍', body: '看看其他讀者的看法，包括你沒有個別追蹤的人。' },
      { title: '讀書會', body: '關注社群動態。成員限定的討論串仍需權限才能查看。' },
      { title: '指南', body: '追蹤收藏集不會改變自己的閱讀進度。' },
      { title: '網站', body: '追蹤專區，就能在側邊欄找回讀書會的頁面。' },
      { title: '回覆', body: '在收件匣找到直接回覆，開啟討論串中的那篇貼文。' },
    ],
  },
  feed: {
    label: '動態消息',
    headline: '留個位置給你追蹤的作者。',
    lead: '除了平常探索新內容，也保留作者更新的動態消息。將喜愛的動態釘選到側邊欄，或設為首頁第一個分頁。',
    facts: [
      { title: '核對來源', body: '在「動態消息」選擇「作者」。「來源」列出作者，「動態」顯示他們發布的作品。' },
      { title: '重新排列首頁', body: '使用「編輯首頁分頁」，讓下次造訪時先看到指定的動態消息。' },
      { title: '依序閱讀', body: '在「作者更新」選擇「最舊優先」，標記系列讀到哪裡。' },
      { title: '試著調整', body: '使用「調整動態消息」就能把特定主題放到獨立分頁。先試用一次再決定是否儲存。' },
    ],
  },
  recognition: {
    label: '收件匣',
    headline: '讀書會又找到一本。',
    lead: '從回覆回到原文段落。看完後將通知標為已讀。首版預計提供回覆、提及和管理決定的站內通知。',
  },
  family: { closing: '為讀書會建立專屬空間。' },
};

export default {
  id: 'community',
  base: '/engine/community/',
  name: '社群',
  theme: { module: 'community' },
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: 'REZICS 社群',
        description: '選擇論壇、加入社群、比較評分或成立讀書會。追蹤作者與書籍，再決定首頁要顯示哪些更新。',
      },
    },
  ],
  strings,
} satisfies MiniSite<CommunityStrings>;
