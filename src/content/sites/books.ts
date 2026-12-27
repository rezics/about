import type { MiniSite } from '../schema';

export type TitledText = {
  title: string;
  body: string;
};

/** A section: eyebrow label, serif heading, lead text. */
type Head = { label: string; headline: string; lead?: string };

/** A large serif statement: `text`, then its muted continuation `sub`; `note` sits under it. */
export type StatementText = { text: string; sub: string; note?: string };

/** A paper still-life picture: its alt text. Files live in public/images/sites/books/. */
type Picture = { alt: string };

export type BooksStrings = {
  /** Shared labels across the site's pages; `closing` ends every page. */
  common: { contents: string; nextPage: string; nextSite: string; closing: { title: string; body: string } };
  landing: {
    hero: { headline: string; lede: string } & Picture;
    /** Photo row: the editions picture beside one fictional series' editions (示意). */
    editions: Head & { lead: string; caption: string; link: string } & Picture;
    /** Facts list: how the bookmark counts across editions and languages (示意). */
    progress: Head & { steps: TitledText[] };
    reading: StatementText;
    /** Photo row: the folded strip beside writing and publishing. */
    writing: Head & { body: string[]; link: string } & Picture;
    /** Tile masonry of the site's own pages: a short line per tile. */
    pages: Head & { rows: { slug: string; line: string }[] };
    parts: Head;
    /** Tile masonry of neighbouring kinds. */
    connections: Head & { tiles: { kind: 'anime' | 'manga' | 'visual-novels' | 'games'; line: string }[] };
  };
  work: {
    hero: { headline: string; lede: string };
    /** The example's title page (text only, per EXAMPLE-WORK.md). */
    example: { title: string; original: string; author: string; caption: string };
    sections: Head & { rows: (TitledText & { example: string })[] };
    action: Head & { rows: TitledText[]; caption: string };
    ratings: Head & { rows: TitledText[] };
    edit: Head & { rows: TitledText[] };
    languages: StatementText;
    /** The heading of the way on to the next page. */
    finaleLead: string;
  };
  wiki: {
    /** The page head beside the cut-out picture. */
    hero: { headline: string; lede: string } & Picture;
    flow: Head & { steps: TitledText[] };
    position: Head & {
      control: string;
      positions: { label: string; chapter: number }[];
      groups: { people: string; events: string };
      source: string;
      aliases: string;
      entries: { group: 'people' | 'events'; name: string; aliases?: string; chapter: number; note: string }[];
      /** What a folded entry says: the chapter it appears in (`{n}`). */
      later: string;
      status: string;
      statusAll: string;
      rail: string;
      rules: string[];
    };
    text: StatementText & { facts: TitledText[] };
    /** Tile masonry of a wiki's own pages (示意, not links). */
    zone: Head & { tiles: { name: string; line?: string }[]; caption: string };
    review: Head & { states: TitledText[]; rules: string[] };
    /** The heading of the way on to the next page. */
    finaleLead: string;
  };
  editions: {
    /** The page head beside the stack picture. */
    hero: { headline: string; lede: string } & Picture;
    releases: Head & { kinds: TitledText[] };
    translations: Head & { rows: TitledText[]; stateLabel: string; states: string[]; notes: string[] };
    sameWork: Head & { rows: TitledText[]; caption: string };
    orders: Head & {
      rows: [string, string];
      tiles: string[];
      /** Reading order as indexes into `tiles`. */
      reading: number[];
      notes: TitledText[];
    };
    isbn: StatementText;
    /** The heading of the way on to the next page. */
    finaleLead: string;
  };
  library: {
    /** The page head beside the three strips. */
    hero: { headline: string; lede: string } & Picture;
    /** Three reads of one book as three strips, the photograph seen flat (`share`: its length). */
    reads: Head & { rows: (TitledText & { share: number })[]; caption: string };
    move: Head & { steps: TitledText[]; retention: string };
    continue: StatementText;
    shelf: Head & { rows: TitledText[] };
    privacy: Head & { rows: TitledText[] };
    /** The heading of the way on to the next page. */
    finaleLead: string;
  };
  serial: {
    /** The page head beside the folded strip. */
    hero: { headline: string; lede: string } & Picture;
    safe: Head & { rows: TitledText[] };
    mirror: Head & { rows: TitledText[]; notes: string[] };
    ai: Head & { rows: TitledText[]; notes: string[] };
    world: Head & { items: string[] };
    backup: StatementText;
    /** The heading of the way on to the next page. */
    finaleLead: string;
  };
  publish: {
    hero: { headline: string; lede: string };
    buy: Head & { steps: TitledText[]; caption: string };
    statement: Head & { rows: TitledText[]; note: string };
    distributed: Head & { rows: TitledText[]; policy: TitledText[] };
    community: StatementText;
    /** The heading of the way on to the next page. */
    finaleLead: string;
  };
};

const strings: BooksStrings = {
  common: {
    contents: '本頁內容',
    nextPage: '下一頁',
    nextSite: '跨索引探索',
    closing: {
      title: '跟著一本書從草稿走到讀者手中。',
      body: '從書名或 ISBN 開始。對照手上的版本核對目錄。',
    },
  },

  landing: {
    hero: {
      headline: '找出移了位置的章節。',
      lede: '你在連載看過這一幕，朋友有平裝版。比較兩個版本，找出同一段文字。',
      alt: '一排深綠色的紙依序展開，中間夾著一條淡綠色的紙條，像一張書籤。',
    },
    editions: {
      label: '兩個版本',
      headline: '紙本裡的信來得較晚。',
      lead: '連載中，信在渡海之前送達。平裝版則把這一幕放在對岸。兩位讀者都記對了章節。',
      caption: '以虛構小說《The Tide Ledger》為例。',
      link: '比較版本',
      alt: '大小不同的綠色紙張疊在一起，左下角對齊，其中一張是淡藍色。',
    },
    progress: {
      label: '一起閱讀',
      headline: '讓朋友知道從哪裡開始。',
      lead: '章名能指出大概位置，版本和頁碼則能帶你找到那一行。',
      steps: [
        { title: '選擇書籍', body: '在「書籍」用書名或 ISBN 搜尋。若多部作品同名，請核對作者。' },
        { title: '比較目錄', body: '開啟「版本」，選擇連載版和平裝版，再依目錄順序比較「章節」。' },
        { title: '尋找那封信', body: '查看各版的對應條目。若有正文，可在閱讀器開啟。' },
        { title: '引用平裝版', body: '使用手上書籍的書名、版本和頁碼。即使線上沒有該章正文，這筆引用仍然有效。' },
        { title: '保留閱讀位置', body: '將版本存入「我的收藏庫」。「繼續」會帶你回到該語言的閱讀階段。' },
      ],
    },
    reading: {
      text: '章節在索引中有一席之地，',
      sub: '即使還沒有人能在線上讀到它。',
    },
    writing: {
      label: '工作室',
      headline: '寫下下一次渡海。',
      body: [
        '建立私人原稿。儲存章節，在大綱中為它命名，預覽讀者會看到的內容。',
        '想讓讀者決定是否拆信嗎？發布前，在遊戲書裡試試兩條路線。',
      ],
      link: '在工作室寫連載',
      alt: '一條深綠色的長紙摺成一頁一頁，後半段還平攤著，摺痕處放著一小張淡綠色的紙。',
    },
    pages: {
      label: '書籍',
      headline: '從書名到發布章節。',
      rows: [
        { slug: 'work', line: '從譯名找到原書' },
        { slug: 'wiki', line: '引用手上書籍的頁面' },
        { slug: 'editions', line: '確認章節移到哪裡' },
        { slug: 'library', line: '回到已儲存的段落' },
        { slug: 'serial', line: '在草稿中試選路線' },
        { slug: 'publish', line: '每次發布一章' },
      ],
    },
    parts: {
      label: '書籍功能',
      headline: '目錄串起的關聯。',
      lead: '追查署名、比對來源，或留下自己的閱讀紀錄。',
    },
    connections: {
      label: '改編',
      headline: '跟著故事走出書頁。',
      lead: '首版以書籍為主。以下範例探索同一批線索日後可能延伸到哪些地方。',
      tiles: [
        { kind: 'anime', line: '辨認改編作品裡的歌曲' },
        { kind: 'manga', line: '找出這一季跳過的章節' },
        { kind: 'visual-novels', line: '核對一條路線的譯文' },
        { kind: 'games', line: '從加收章節追查遊戲版本' },
      ],
    },
  },

  work: {
    hero: {
      headline: '從你記得的書名開始。',
      lede: '一部作品匯集旗下各版本。先從作品探索故事，再選擇和手上書籍相符的出版品。',
    },
    example: {
      title: 'The Tide Ledger',
      original: '書信體小說',
      author: 'Mira Vale',
      caption: '虛構範例。朋友有平裝版，你記得的是線上連載。',
    },
    sections: {
      label: '目錄',
      headline: '從線索找到段落。',
      lead: '你記得一只密封的信封，朋友知道譯者姓名。',
      rows: [
        {
          title: '書名',
          body: '除了書名，也核對作者。',
          example: '兩本書同名，只有一本署名 Mira Vale。',
        },
        {
          title: '系列',
          body: '查找前後作品及排列順序。',
          example: '港口的故事為系列揭開序幕。',
        },
        {
          title: '版本',
          body: '比較語言、出版社和格式。',
          example: '平裝版的書名頁上有譯者署名。',
        },
        {
          title: '目錄',
          body: '閱讀各版的章節標題。',
          example: '平裝版中，〈The Letter〉排在〈Crossing〉之後。',
        },
        {
          title: '章節',
          body: '開啟條目，尋找閱讀連結。',
          example: '連載有正文。紙本章節則標有頁碼。',
        },
        {
          title: '署名',
          body: '依該版本使用的拼法查找。',
          example: '譯者在後記署上筆名。',
        },
        {
          title: '來源',
          body: '查看哪些證據支持這筆署名。',
          example: '出版社附註說明了筆名的由來。',
        },
        {
          title: '收藏集',
          body: '與團體分享建議閱讀順序。',
          example: '想照原始連載順序閱讀，先讀〈The Letter〉。',
        },
      ],
    },
    action: {
      label: '三種入口',
      headline: '從手上的資料開始。',
      lead: '目錄條目和可閱讀的書籍能回答不同問題。',
      rows: [
        { title: 'ISBN', body: '尋找相符版本並核對語言。' },
        { title: '書名', body: '選擇作品，開啟「版本」比較出版品。' },
        { title: '已開啟的書', body: '選擇「繼續」回到閱讀階段。' },
      ],
      caption: '即使只有紙本，也能核對署名或引用段落。',
    },
    ratings: {
      label: '評論',
      headline: '註明你讀的版本。',
      lead: '譯文評論能幫讀者在不同平裝版之間做選擇。',
      rows: [
        { title: '主題', body: '談到特定譯本時，請選擇版本。' },
        { title: '觀眾', body: '確認分數代表一個社群還是更廣泛的群體。' },
        { title: '範圍', body: '最喜歡的系列，第一卷也可能讀得很吃力。' },
      ],
    },
    edit: {
      label: '更正',
      headline: '讓更正送到適當的讀者面前。',
      rows: [
        { title: '你的書架', body: '在「我的收藏庫」變更狀態或藏書。' },
        { title: '共用資料', body: '查看「來源」，對目錄條目提出更正。' },
      ],
    },
    languages: {
      text: '熟悉的書名',
      sub: '可能帶你找到另一種語言的書。',
      note: '你搜到的譯名可能只有書名經過翻譯。開始閱讀前請核對版本語言。',
    },
    finaleLead: '從手上書籍的差異查到維基。',
  },

  wiki: {
    hero: {
      headline: '手上的書就是來源。',
      lede: '目錄列出的出版年份不同。提出修改前，先核對手中這一刷。',
      alt: '一張深綠色的紙上割出幾道長短不同的空隙，割下的紙片整齊地排在一旁的淡藍色卡紙上。',
    },
    flow: {
      label: '更正',
      headline: '從版權頁追查年份。',
      steps: [
        { title: '比對版本', body: '對照手上的書核對出版社、語言和 ISBN。' },
        {
          title: '檢視來源',
          body: '開啟「詳細資料」，選擇「為何採用這個值」查看日期依據。',
        },
        {
          title: '提議修改',
          body: '引用版權頁。若只列年份，月份和日期請留白。',
        },
        {
          title: '追蹤結果',
          body: '送出前檢閱比較結果。開啟「歷程」追蹤提案。',
        },
      ],
    },
    position: {
      label: '章節出處',
      headline: '看看來源透露了什麼。',
      lead: '在這份虛構閱讀指南中試選一章。下方筆記只會顯示到所選章節。',
      control: '讀到',
      positions: [
        { label: '第 1 章', chapter: 1 },
        { label: '第 3 章', chapter: 3 },
        { label: '第 9 章', chapter: 9 },
        { label: '第 16 章', chapter: 16 },
        { label: '第 22 章', chapter: 22 },
        { label: '全部', chapter: 30 },
      ],
      groups: { people: '人物', events: '事件' },
      source: '第 {n} 章',
      aliases: '又稱',
      entries: [
        { group: 'people', name: 'Mira', aliases: 'M.', chapter: 1, note: '敘事者在港都長大。' },
        { group: 'people', name: 'Ada', chapter: 1, note: 'Mira 的姊妹在書店工作。' },
        { group: 'people', name: '新鄰居', chapter: 3, note: '陌生人搬進對面的房子。' },
        { group: 'people', name: '畫家', chapter: 16, note: '港口旅店的一位客人記得這對姊妹。' },
        { group: 'events', name: '書店重新開張', chapter: 1, note: 'Ada 掛上新招牌。' },
        { group: 'events', name: '港口晚宴', chapter: 9, note: 'Mira 第一次和鄰居說話。' },
        { group: 'events', name: '信送到了', chapter: 16, note: '一封信揭開畫家歸來的原因。' },
        { group: 'events', name: '船離港', chapter: 22, note: 'Ada 捎來船已離港的消息。' },
      ],
      later: '出自第 {n} 章',
      status: '目前顯示到第 {n} 章的筆記。',
      statusAll: '已顯示所有筆記。',
      rail: '共 30 章的小說指南範例。',
      rules: [
        '比較第 9 章和第 16 章，看看信在何時出現。',
        '晚宴的資料無法告訴你畫家為何歸來。',
        '即使角色較早登場，也要為每項說法引用能佐證的章節。',
        '更動範例不會影響你的閱讀紀錄。',
      ],
    },
    text: {
      text: '頁碼能派上用場，',
      sub: '前提是下一位讀者知道版本。',
      facts: [
        { title: '作品', body: '提供書名和作者。' },
        { title: '版本', body: '註明語言、格式和出版社。' },
        { title: '章節', body: '附上章名，若出現兩次，也註明位置。' },
        { title: '段落', body: '記下頁碼或選取實際使用的已發布文字。' },
      ],
    },
    zone: {
      label: '追查出處',
      headline: '一章能回答好幾個問題。',
      lead: '對讀書會來說，一筆引用就能指向角色、地點或事件。',
      tiles: [
        { name: 'The Tide Ledger', line: '小說' },
        { name: 'Ada' },
        { name: '港口' },
        { name: '晚宴' },
        { name: '信' },
        { name: '姊妹' },
      ],
      caption: '虛構書籍指南可能收錄的條目。',
    },
    review: {
      label: '佐證資料',
      headline: '核對頁面實際能證明什麼。',
      lead: '版權頁能確認日期，譯者的問題卻可能仍無答案。',
      states: [
        { title: '同一刷', body: '使用標明版本的頁面。' },
        { title: '不同刷次', body: '確認兩個日期是否可能都正確。' },
        { title: '兩個名字', body: '尋找能將筆名連到同一人的署名。' },
        { title: '缺少來源', body: '先留白，等其他讀者有機會核對。' },
      ],
      rules: [
        '送出替代資料前，先核對現有證據。',
        '說明兩個刷次的差異。',
        '引用時保留姓名的原始拼法。',
        '社群可以為自己的讀者另選有充分依據的值。',
        '提案即使已獲接受，仍可能要等人選用才會顯示。',
      ],
    },
    finaleLead: '依目錄順序比較兩個版本。',
  },

  editions: {
    hero: {
      headline: '打開兩份目錄。',
      lede: '同一章可能提前、延後或出現兩次。先比較位置，再判斷編輯改了什麼。',
      alt: '大小不同的綠色紙張疊在一起，左下角對齊，其中一張是淡藍色。',
    },
    releases: {
      label: '尋找版本',
      headline: '從熟悉的那一本開始。',
      lead: '從作品開啟「版本」。選擇兩到三種出版品，選取「比較」並開啟「章節」。',
      kinds: [
        { title: '平裝版', body: '核對版權頁上的 ISBN、出版社和語言。' },
        { title: '線上連載', body: '核對系列和作者。在已發布的章節上尋找閱讀連結。' },
        { title: '譯本', body: '比對譯者署名與正文語言。' },
        { title: '合訂版', body: '查看收錄的作品，以及紙本加收的章節。' },
      ],
    },
    translations: {
      label: '製作名單',
      headline: '循著譯者姓名查找。',
      rows: [
        { title: '書名頁', body: '照錄署名的拼法，包括筆名。' },
        { title: '語言', body: '確認書中正文的語言。' },
        { title: '來源', body: '尋找譯者採用哪種出版品的證據。' },
        { title: '其他作品', body: '從署名找到譯者參與的其他書籍。' },
      ],
      stateLabel: '目錄查找路徑',
      states: ['書籍', '版本', '署名', '人物'],
      notes: [
        '書名可能早在譯本問世前就已有譯名。',
        '出版社可以沿用舊書名推出新譯本。',
        '再刷可能保留舊譯文，另添新序。',
        '更正署名前，先核對手中書籍的版權頁。',
      ],
    },
    sameWork: {
      label: '比較',
      headline: '讀完兩份清單，再判斷是否缺章。',
      lead: '選擇「目錄順序」。若已顯示的條目中找不到對應章節，請在較短的一側載入更多項目。',
      rows: [
        { title: '同名', body: '核對背後的條目。兩章可能同名。' },
        { title: '新章名', body: '譯者可能替熟悉的章節另取名字。' },
        { title: '新位置', body: '在書中更早或更晚的地方找同一章。' },
        { title: '重複章節', body: '兩個位置都保留。一封信可能為全書揭幕，又在最後一幕出現。' },
        { title: '加收章節', body: '紙本版可能收錄連載沒有的尾聲。' },
        { title: '未顯示相符項目', body: '下結論前，核對其餘目錄和書籍實物。' },
      ],
      caption: '若目錄缺少章節，提議補登條目時請引用書中目錄。',
    },
    orders: {
      label: '範例',
      headline: '一封信渡過海。',
      lead: '追查虛構小說兩個版本中的〈The Letter〉。',
      rows: ['線上連載', '平裝版'],
      tiles: ['The Port', 'The Letter', 'Crossing', 'Landfall'],
      reading: [0, 2, 1, 3],
      notes: [
        { title: '連載版', body: '船離岸前，讀者就知道信中寫了什麼。' },
        { title: '紙本版', body: '渡海後，讀者才得知祕密。' },
        { title: '討論時', body: '有的團體可能想依原始順序閱讀。在收藏集裡說明你的選擇。' },
        { title: '引用時', body: '提供版本、章節和頁碼，讓朋友能找到這段文字。' },
      ],
    },
    isbn: {
      text: '從 ISBN 開始。',
      sub: '核對找到的書。',
      note: 'ISBN 能帶你找到版本。加入「我的收藏庫」前，先對照手中的書核對出版社、語言與目錄。',
    },
    finaleLead: '將平裝書和閱讀階段分開記錄。',
  },

  library: {
    hero: {
      headline: '回到你的版本。',
      lede: '「我的收藏庫」記錄你和書的關係。「繼續」會帶你回到先前閱讀的版本和語言。',
      alt: '三條長短不同的深綠色紙條平行排著，最短的一條旁邊放著一小張淡綠色的紙。',
    },
    reads: {
      label: '閱讀階段',
      headline: '再讀一次同一個故事。',
      lead: '重讀會另開閱讀階段。讀完後，先前的紀錄仍完整保留。',
      rows: [
        { title: '第一次', body: '借來的平裝版，暫時讀到渡海。', share: 0.62 },
        { title: '第二次', body: '讀完電子譯本。', share: 1 },
        { title: '第三次', body: '用原文重回港口。', share: 0.24 },
      ],
      caption: '同一部小說的三種閱讀紀錄。每條色帶顯示這位讀者讀到哪裡。',
    },
    move: {
      label: '儲存版本',
      headline: '留下朋友傳來的書。',
      steps: [
        { title: '核對連結', body: '對照朋友的書，比較語言、格式和譯者。' },
        { title: '加入收藏庫', body: '必要時先登入。核對「我的收藏庫」旁的帳號。' },
        { title: '選擇狀態', body: '選擇「想讀」，檢閱瀏覽權限後確認。' },
        { title: '查看書架', body: '開啟「我的收藏庫」尋找版本。用「書架紀錄」查看詳細資料。' },
      ],
      retention: '儲存版本後就有地方可找。閱讀階段需另外開始。',
    },
    continue: {
      text: '重讀一句話。',
      sub: '保留閱讀位置。',
      note: '在「繼續」開啟「帳號書籤」，就能查看段落，同時保留目前位置。',
    },
    shelf: {
      label: '書架上',
      headline: '即使把書送人，書架上仍能保留這本書。',
      rows: [
        { title: '藏書', body: '分別記錄平裝書和電子書。' },
        { title: '借出與借入', body: '借出的平裝書可以和你仍在使用的電子書並列。' },
        { title: '標籤', body: '還沒擁有這本書時，先用私人標籤記下心願。' },
        { title: '追蹤中', body: '追蹤作者，在動態消息查看新貼文。' },
        { title: '收藏集', body: '依序排好團體要讀的版本，並說明原因。' },
      ],
    },
    privacy: {
      label: '分享',
      headline: '選擇要分享的內容。',
      rows: [
        { title: '藏書', body: '分享閱讀狀態時，你擁有哪些藏書仍是私人資訊。' },
        { title: '進度', body: '確切閱讀位置和歷次閱讀階段僅供自己查看。' },
        { title: '評論', body: '已發布的評論有各自的瀏覽對象。' },
        { title: '舊藏書', body: '移除藏書後，筆記、標籤和進度仍會保留。' },
      ],
    },
    finaleLead: '以作者身分開始下一章。',
  },

  serial: {
    hero: {
      headline: '在工作室寫下一章。',
      lede: '從私人原稿開始。目錄條目可以之後再建。',
      alt: '一條深綠色的長紙摺成一頁一頁，後半段還平攤著，摺痕處放著一小張淡綠色的紙。',
    },
    safe: {
      label: '私人大綱',
      headline: '選擇書中要收錄的內容。',
      rows: [
        { title: '新增書籍', body: '輸入書名和開篇，核對授權條款，再建立私人書籍。' },
        { title: '新增章節', body: '寫下碼頭那一幕，儲存草稿。' },
        { title: '檢閱要加入大綱的內容', body: '核對文字，選擇目錄上要用的標題。' },
        { title: '預覽', body: '重讀段落。儲存新版後，要等你選用該版本，大綱才會變更。' },
      ],
    },
    mirror: {
      label: '兩種檢視畫面',
      headline: '讀者追進度時，你可以繼續寫。',
      rows: [
        { title: '儲存更正', body: '第三章的修改保留在草稿裡。' },
        { title: '檢閱大綱', body: '選取更正後的文字，準備日後發布。' },
        { title: '發布第十二章', body: '使用單章選項，保留第三章目前的公開版本。' },
        { title: '閱讀結果', body: '開啟已發布的快照，循章節連結進入閱讀器。' },
      ],
      notes: [
        '在書中的實際位置查看新場景。',
        '替換前，比較已發布章節和更正內容。',
        '透過「版本歷程」將較早的版本帶入目前的草稿。',
      ],
    },
    ai: {
      label: '遊戲書',
      headline: '讓讀者做選擇。',
      rows: [
        { title: '讀者選擇', body: '在碼頭上，讀者可以拆信，也可以保持密封。' },
        { title: '記住這個選項', body: '保留這項決定，供後續場景使用。' },
        { title: '條件段落', body: '若讀者拆了信，登岸時就顯示另一句話。' },
      ],
      notes: ['在「試玩草稿」試試兩條路線。倒回選擇處，改選另一個答案。', '編輯規則後，重玩場景，把想用的版本存入大綱。'],
    },
    world: {
      label: '譯本',
      headline: '把決定帶到另一種語言。',
      lead: '從來源草稿翻譯章節，就能一併帶入選項和規則。',
      items: [
        '補上仍待翻譯的句子。',
        '確認每個選項通往的章節，尤其要留意重複的標題。',
        '儲存譯文，在「章節正文語言」下附加譯本。',
        '發布遊戲書前，逐一檢查各語言版本。',
      ],
    },
    backup: {
      text: '先分享開篇，',
      sub: '第一章仍可保持私人狀態。',
      note: '發布簡介並分享連結。章節準備好後，再回到工作室。',
    },
    finaleLead: '指定讀者實際開啟的版本。',
  },

  publish: {
    hero: {
      headline: '每次發布一章。',
      lede: '第十二章準備好了。第三章有一處更正，你想稍後再發布。在工作室可以只檢閱新增的章節。',
    },
    buy: {
      label: '連載更新',
      headline: '加入第十二章。',
      steps: [
        { title: '準備大綱', body: '儲存章節，將該版本加入私人大綱。' },
        { title: '選擇一章', body: '開啟「檢閱單章以供發布」，選擇「新增公開章節」。' },
        { title: '驗證版本', body: '選取已儲存的章節，重讀文字，核對其他語言版本。' },
        { title: '確認位置', body: '核對上層項目和位置。確認發布前，先檢閱編輯內容。' },
      ],
      caption: '首次發布時，先發布開篇。再選取要讓讀者看到的章節。',
    },
    statement: {
      label: '完整發布',
      headline: '替換目錄會變更整本書。',
      rows: [
        { title: '選取內容', body: '納入新版中要繼續公開的所有章節。' },
        { title: '版本', body: '檢視文字。若選取整份大綱，可能會一併納入第三章的更正。' },
        { title: '順序', body: '核對各部和章節順序，包括重複的標題。' },
        { title: '語言', body: '檢閱每份附加的譯文。' },
        { title: '遊戲書', body: '選擇起始章節，納入選項能到達的目的地。' },
      ],
      note: '在閱讀器開啟發布版本查看結果。目前的草稿仍可能與讀者看到的內容不同。',
    },
    distributed: {
      label: '後續變更',
      headline: '只調整需要改動的部分。',
      rows: [
        { title: '修正段落', body: '替換公開修訂版，保留現有標題和位置。' },
        { title: '移動章節', body: '檢閱準備替換的目錄。' },
        { title: '更新簡介', body: '發布開篇更新，保留原有章節位置。' },
        { title: '分享章節', body: '從已發布的快照開啟章節，分享閱讀器連結。' },
      ],
      policy: [
        { title: '重用貼文', body: '選取確切修訂版。保留原作者署名。' },
        { title: '確認授權', body: '私人貼文的作者日後可以撤銷該段文字的存取權。' },
      ],
    },
    community: {
      text: '同一篇文章可以是序言，',
      sub: '在另一本書裡則是第四章。',
      note: '每位編輯自行決定貼文的位置和版本。更新一本書不會影響另一位編輯的選擇。',
    },
    finaleLead: '從影視改編作品的線索追查錄音。',
  },
};

export default {
  id: 'books',
  base: '/books/',
  name: '書籍',
  theme: { kind: 'books' },
  next: 'anime',
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '書籍與站內連載小說',
        description:
          '比較平裝版和連載版，從章節進入閱讀器，看看作者如何在工作室發布下一回。',
      },
    },
    {
      slug: 'work',
      label: '作品',
      meta: {
        title: '用書名或 ISBN 找書',
        description:
          '根據作者、系列和譯者分辨同名書籍，找到想要的版本。',
      },
    },
    {
      slug: 'wiki',
      label: '維基',
      meta: {
        title: '在維基更正書籍條目',
        description:
          '對照手上的書核對資料，引用版本和頁碼，讓其他讀者能驗證更正。',
      },
    },
    {
      slug: 'editions',
      label: '版本',
      meta: {
        title: '比較兩份目錄',
        description:
          '從連載版追查平裝版的章節，即使編輯移動位置或收錄兩次，也能找到。',
      },
    },
    {
      slug: 'library',
      label: '我的收藏庫',
      meta: {
        title: '回到「我的收藏庫」中的版本',
        description:
          '再次翻開一本書時，分別保留借來的書、閱讀階段及段落書籤。',
      },
    },
    {
      slug: 'serial',
      label: '連載',
      meta: {
        title: '在工作室寫連載或遊戲書',
        description:
          '準備章節、測試選項，選取已儲存的草稿加入私人大綱。',
      },
    },
    {
      slug: 'publish',
      label: '出版',
      meta: {
        title: '在工作室發布章節',
        description:
          '發布單章或替換整本書的目錄，再以讀者身分開啟查看結果。',
      },
    },
  ],
  strings,
} satisfies MiniSite<BooksStrings>;
