import type { Item, KindId, MiniSite, ModuleId, PartId } from '../schema';

/** A section head in the v3 grid: eyebrow in columns 1 to 3, serif h2, optional lead. */
export interface MangaHead {
  eyebrow: string;
  heading: string;
  lead?: string;
}
/** A large serif statement: the first half in ink, the second in muted ink. */
export interface MangaStatement {
  text: string;
  muted?: string;
}
/** One of this site's paper still-life pictures (public/images/sites/manga/). */
export interface MangaPicture {
  name: 'hero' | 'series' | 'progress' | 'adaptations' | 'publish';
  alt: string;
}
/** The intro of an inner page: chapter eyebrow, h1 and lede. */
export interface MangaIntro {
  eyebrow: string;
  headline: string;
  lede: string;
}
/** The closing: a final statement, the action into REZICS, then the next page or site. */
export interface MangaClosing {
  statement: string;
  /** The small label of the next link, e.g. 下一話　第 2 話. */
  nextLabel: string;
  /** The next page's or site's name. */
  nextName: string;
}

export interface MangaStrings {
  /** The action into REZICS (the product's address comes from `site.productUrl`). */
  action: string;
  landing: {
    hero: Omit<MangaIntro, 'eyebrow'> & { picture: MangaPicture };
    parts: MangaHead & { notes: Partial<Record<PartId, string>> };
    pages: MangaHead & { tiles: { slug: string; chapter: string; line: string }[] };
    statement: MangaStatement;
    neighbours: MangaHead & { tiles: { kind: KindId; line: string }[] };
    closing: MangaClosing;
  };
  series: {
    intro: MangaIntro;
    levels: MangaHead & { picture: MangaPicture; items: Item[] };
    catalogue: MangaHead & { items: Item[]; footnotes: string[] };
    names: MangaHead & { body: string[]; items: Item[] };
    closing: MangaClosing;
  };
  progress: {
    intro: MangaIntro;
    language: MangaHead & { picture: MangaPicture };
    caught: MangaHead & { items: Item[] };
    statement: MangaStatement;
    travels: MangaHead & { items: Item[]; footnote: string };
    closing: MangaClosing;
  };
  creators: {
    intro: MangaIntro;
    roles: MangaHead & { items: Item[]; footnotes: string[] };
    person: MangaHead & { tiles: { kind: KindId; line: string }[] };
    statement: MangaStatement;
    closing: MangaClosing;
  };
  adaptations: {
    intro: MangaIntro;
    example: MangaHead & { picture: MangaPicture; items: Item[]; footnote: string };
    relations: MangaHead & { items: Item[]; footnote: string };
    apart: MangaHead;
    statement: MangaStatement;
    closing: MangaClosing;
  };
  community: {
    intro: MangaIntro;
    spoilers: MangaHead & { items: Item[] };
    ratings: MangaHead;
    gather: MangaHead & { items: Item[]; footnote: string; tiles: { module: ModuleId; line: string }[] };
    closing: MangaClosing;
  };
  publish: {
    intro: MangaIntro;
    steps: MangaHead & { picture: MangaPicture; items: Item[] };
    decides: MangaHead & { items: Item[] };
    elsewhere: MangaHead;
    closing: MangaClosing;
  };
}

export default {
  id: 'manga',
  base: '/manga/',
  name: '漫畫',
  theme: { kind: 'manga' },
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '一季動畫落幕後的漫畫',
        description:
          '動畫改編時略過一章，又移動了另一章。看看該從哪裡開始讀漫畫。',
      },
    },
    {
      slug: 'series',
      label: '版本',
      meta: {
        title: '追查漫畫章節的紙本版本',
        description:
          '根據署名和目錄，比較雜誌連載、單行本和譯本。',
      },
    },
    {
      slug: 'progress',
      label: '進度',
      meta: {
        title: '在另一版漫畫找回閱讀位置',
        description:
          '從雜誌換到單行本時，比對故事、章節和上次讀到的最後一格。',
      },
    },
    {
      slug: 'creators',
      label: '作者',
      meta: {
        title: '找出漫畫頁面的繪者',
        description:
          '分辨原作、作畫、封面和翻譯署名。跨書籍和遊戲追查繪者。',
      },
    },
    {
      slug: 'adaptations',
      label: '改編',
      meta: {
        title: '比較最終集與漫畫',
        description:
          '比對場景和章節，看看單集調動場景後，建議的閱讀順序如何變化。',
      },
    },
    {
      slug: 'community',
      label: '討論',
      meta: {
        title: '和讀書會討論一頁漫畫',
        description:
          '討論時註明版本和談到的最後一章，朋友就能加入，又不會提前知道後續轉折。',
      },
    },
    {
      slug: 'publish',
      label: '書單',
      meta: {
        title: '分享看完動畫後的閱讀順序',
        description:
          '說明你的漫畫閱讀路線，再確認訪客在分享的收藏集裡能看到什麼。',
      },
    },
  ],
  strings: {
    action: '選擇閱讀路線',
    landing: {
      hero: {
        headline: '讀最終集之後的故事。',
        lede: '動畫移動了一章，又跳過另一章。在這個 REZICS 虛構範例中，試試兩種讀漫畫的方式。',
        picture: {
          name: 'hero',
          alt: '一張近黑色的厚紙，像漫畫的一頁那樣切出幾個大小不一的窗口，其中一個窗口底下透出玫瑰色的紙。',
        },
      },
      parts: {
        eyebrow: '閱讀筆記',
        heading: '核對書架上的那一卷。',
        notes: {
          identity: '漫畫與原作小說可能同名。請比對繪者署名。',
          editions: '單行本可能在熟悉的章節之間加收短篇。',
          credits: '譯者署名有助於辨認朋友讀的版本。',
          relations: '動畫除了漫畫，也可能取材自原作小說。',
          progress: '在所讀版本記下最後讀到的那一格。',
          ratings: '評論譯文時，註明版本最能幫助讀者。',
          discussion: '告訴讀者討論範圍到第幾章。',
          offers: '別只看書商標的卷數，先核對版本。',
        },
      },
      pages: {
        eyebrow: '閱讀指南',
        heading: '從書背到最後一格。',
        tiles: [
          { slug: 'series', chapter: '第 1 話', line: '比較雜誌和單行本' },
          { slug: 'progress', chapter: '第 2 話', line: '在譯本找回閱讀位置' },
          { slug: 'creators', chapter: '第 3 話', line: '追查繪者署名' },
          { slug: 'adaptations', chapter: '第 4 話', line: '比對場景和章節' },
          { slug: 'community', chapter: '第 5 話', line: '討論你讀過的那一頁' },
          { slug: 'publish', chapter: '第 6 話', line: '分享閱讀順序' },
        ],
      },
      statement: {
        text: '最終集在港口落幕。',
        muted: '你錯過的那一章從內陸開始。',
      },
      neighbours: {
        eyebrow: '其他改編作品',
        heading: '信走了另一條路。',
        lead: '看看一章故事、一段配樂或玩家的一次選擇，如何改變觀眾掌握的資訊。',
        tiles: [
          { kind: 'books', line: '核對紙本順序' },
          { kind: 'anime', line: '了解港口那一幕的聲音' },
          { kind: 'games', line: '找出加收章節的版本' },
          { kind: 'visual-novels', line: '確認一條路線的語言' },
        ],
      },
      closing: {
        statement: '開啟版本比較指南。',
        nextLabel: '下一話　第 1 話',
        nextName: '版本',
      },
    },
    series: {
      intro: {
        eyebrow: '第 1 章　版本',
        headline: '同一章可能移到另一卷。',
        lede: '從記得的場景開始。雜誌連載、單行本和譯本可能把它放在不同位置。',
      },
      levels: {
        eyebrow: '書架',
        heading: '翻開這一卷。',
        lead: '封面能告訴你這是哪個系列，目錄則指出該去哪裡找那封信。',
        picture: {
          name: 'series',
          alt: '十幾本近黑色的薄冊整齊疊成一落，上面幾本用一條深綠色紙帶束在一起。',
        },
        items: [
          { title: '系列', body: '找出收錄港口故事的連載。' },
          {
            title: '單行本',
            body: '核對章節標題和加收內容。',
          },
          {
            title: '話',
            body: '尋找場景標題。只看編號，可能在另一個版本找到不同章節。',
          },
          { title: '合訂本', body: '一本可能合收好幾卷。核對編號是否重新開始。' },
          {
            title: '譯本',
            body: '查找譯者署名與翻譯底本。',
          },
        ],
      },
      catalogue: {
        eyebrow: '比對藏書',
        heading: '除了書背，也讀讀版權頁。',
        items: [
          { title: '形式', body: '這是單期雜誌、平裝書還是合訂本？' },
          { title: '出版年份', body: '查核再刷時，使用該版本的年份。' },
          { title: '卷數', body: '看看是否標有部別，或新系列從第一卷重新編號。' },
          { title: '目錄', body: '查看附錄頁出現的位置。' },
        ],
        footnotes: [
          '分享每項細節時都保留出處。',
          '若找不到該期雜誌，請說明核對了哪一版單行本。',
        ],
      },
      names: {
        eyebrow: '標題',
        heading: '熟悉的場景換了名字。',
        body: [
          '有個譯本把〈The Crossing〉改為〈The Far Shore〉。比較開頭第一格和船靠岸的地方。',
          '若場景相符，推薦時附上兩個標題，方便讀者使用任一版本。',
        ],
        items: [
          { title: 'ISBN', body: '用書上印的編號查找版本。' },
          { title: '標題語言', body: '核對內文語言。譯名只是線索。' },
        ],
      },
      closing: {
        statement: '依目錄確認順序。',
        nextLabel: '下一話　第 2 話',
        nextName: '進度',
      },
    },
    progress: {
      intro: {
        eyebrow: '第 2 話　進度',
        headline: '從記得的最後一格開始。',
        lede: '你的雜誌停在港口。借來的單行本以同一艘船開場，章節編號卻變了。',
      },
      language: {
        eyebrow: '新譯本',
        heading: '翻頁前先比對場景。',
        lead: '《The Tide Ledger》的線索是最後一格裡密封的信封。在新版找到它，再找下一個標題。前面可能還有番外篇。',
        picture: {
          name: 'progress',
          alt: '一條近黑色的長紙條摺成一段一段，右端幾段已經摺平疊好，摺平處夾著一張玫瑰色的小紙片。',
        },
      },
      caught: {
        eyebrow: '閱讀紀錄',
        heading: '決定還想讀什麼。',
        items: [
          { title: '追完譯本進度', body: '你已讀完該語言的最新一卷。原文進度可能更快。' },
          { title: '追上雜誌進度', body: '你已讀到最新一期。日後單行本可能加收新頁面。' },
          { title: '系列完結', body: '出版社已標明最終章。確認你的版本是否收錄。' },
          { title: '比對結果未定', body: '在第二個版本找到場景之前，保留第一個版本的閱讀位置。' },
          { title: '外傳', body: '決定現在讀，或等讀完本篇再回來。' },
        ],
      },
      statement: {
        text: '書架上的一卷漫畫',
        muted: '可能還等著你第一次翻開。',
      },
      travels: {
        eyebrow: '收藏庫',
        heading: '保留日後用得上的閱讀筆記。',
        items: [
          { title: '版本', body: '註明這一卷的出版社和語言。' },
          { title: '章節', body: '照錄手上版本的標題。' },
          {
            title: '位置',
            body: '若知道頁碼和格數，請一併加上。',
          },
          {
            title: '最後一幕',
            body: '簡短的畫面線索能幫你在其他格式中找到它。',
          },
          { title: '下次閱讀', body: '註明要開始新章，還是讀完目前的場景。' },
        ],
        footnote: '首版計畫以書籍和連載為主。這個漫畫範例說明版本為何會影響閱讀進度。',
      },
      closing: {
        statement: '看看「繼續」如何處理重讀。',
        nextLabel: '下一話　第 3 話',
        nextName: '作者',
      },
    },
    creators: {
      intro: {
        eyebrow: '第 3 話　作者',
        headline: '找出畫下港口那一幕的人。',
        lede: '你在小說封面認出同樣纖細的線條。先從記得的那一頁查找署名。',
      },
      roles: {
        eyebrow: '署名',
        heading: '查看名字旁的職務。',
        items: [
          { title: '原作', body: '這一幕是誰寫的？' },
          { title: '作畫', body: '誰畫了分鏡和背景？' },
          { title: '插畫', body: '誰繪製封面或彩色插頁？' },
          { title: '譯者', body: '你讀的版本由誰斟酌用字？' },
          { title: '監修', body: '原作者有為這部改編作品提供建議嗎？' },
        ],
        footnotes: ['即使繪者現在改用其他名字，也請保留印刷署名的拼法。', '只憑封面署名，仍無法確認內頁繪者。'],
      },
      person: {
        eyebrow: '跨索引探索',
        heading: '跟著繪者走進另一個領域。',
        lead: '一位繪者可能畫漫畫、為原作小說繪製插圖，還為遊戲設計場景。連結名字前，請逐一核對各職務的來源。',
        tiles: [
          { kind: 'books', line: '小說封面' },
          { kind: 'anime', line: '系列設計' },
          { kind: 'games', line: '遊戲背景美術' },
        ],
      },
      statement: {
        text: '製作名單上的名字',
        muted: '也能帶你找到從未註冊帳號的繪者。',
      },
      closing: {
        statement: '查找署名背後的人物。',
        nextLabel: '下一話　第 4 話',
        nextName: '改編',
      },
    },
    adaptations: {
      intro: {
        eyebrow: '第 4 話　改編',
        headline: '動畫走了捷徑。',
        lede: '想在漫畫裡找到接續位置，請比較本季最終集前後的場景。',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        heading: '航程中少停的一站。',
        lead: '在這個虛構故事中，動畫先到了對岸，才回頭交代那封信。漫畫則在途中跟著畫家深入內陸。',
        picture: {
          name: 'adaptations',
          alt: '深綠、近黑與玫瑰色三張紙，從左上到右下排成一列，角與角相碰。',
        },
        items: [
          { title: '第 9 章 · 碼頭', body: '第八集 02:14，船離開碼頭。' },
          { title: '第 10 章 · 信', body: '動畫把這一幕留到第八集結尾。' },
          { title: '第 11 章 · 畫家', body: '這一季跳過了內陸之旅。想補讀故事就從這裡開始。' },
          { title: '第 12 章 · 登岸', body: '18:32，船抵達對岸，那段旋律再度響起。' },
          { title: '第 13 章 · 燈塔', body: '本季之後的第一件新事件。想直接接續故事就從這裡開始。' },
        ],
        footnote: '雖然本季演到了第 12 章，畫面上的最後一幕卻出自第 10 章。',
      },
      relations: {
        eyebrow: '佐證資料',
        heading: '說明每一處比對的依據。',
        items: [
          { title: '來源', body: '核對製作名單列出的原作。動畫和漫畫可能各自改編自小說。' },
          { title: '單集', body: '確認季別、單集標題和剪輯版。' },
          { title: '章節', body: '記下所核對版本的卷數與章節。' },
          { title: '共通場景', body: '用讀者認得的細節，例如船離岸的那一刻。' },
          { title: '新增場景', body: '描述動畫新增的內容，不必替它指定章節編號。' },
          { title: '閱讀順序', body: '說明為什麼有人可能想先回頭讀一章再繼續。' },
        ],
        footnote: '無法確認的對應關係先留白，等另一位讀者比對場景。',
      },
      apart: {
        eyebrow: '進度',
        heading: '看過動畫，仍有初讀的驚喜。',
        lead: '即使看完整季，畫家那一章仍等著你去發現。在打算閱讀的書中記下位置。',
      },
      statement: {
        text: '動畫告訴你船何時靠岸。',
        muted: '漫畫告訴你畫家為何離去。',
      },
      closing: {
        statement: '比較剪輯版與紙本場景。',
        nextLabel: '下一話　第 5 話',
        nextName: '討論',
      },
    },
    community: {
      intro: {
        eyebrow: '第 5 話　討論',
        headline: '提供頁碼和閱讀終點。',
        lede: '你想討論第 10 章的一封信。動畫看到同一進度的人，可能已經知道登岸時發生了什麼。',
      },
      spoilers: {
        eyebrow: '社團討論',
        heading: '保留初讀的驚喜。',
        items: [
          { title: '書名', body: '註明章節，別在標題透露轉折。' },
          { title: '版本', body: '指明譯本，方便其他讀者核對句子。' },
          { title: '範圍', body: '說明回覆能否提及動畫或後續章節。' },
          {
            title: '後續事件',
            body: '談到結局時，另開有明確警告的討論。',
          },
        ],
      },
      ratings: {
        eyebrow: '評論',
        heading: '寫寫手上這一卷。',
        lead: '要挑譯本的讀者需要知道你讀了哪一版。即使手上的版本字體不同，對整個故事的評論仍有參考價值。',
      },
      gather: {
        eyebrow: '同好',
        heading: '聚集讀書會成員。',
        items: [
          {
            title: 'Realm',
            body: '約定讀書會的劇透規則，以及由誰管理討論。',
          },
          { title: 'Zone', body: '為訪客提供列出建議閱讀順序的起始頁。' },
          {
            title: '維基',
            body: '更正出版日期時引用版權頁。',
          },
          { title: '收藏集', body: '解釋為何書單要回到第 11 章。' },
          { title: '追蹤', body: '透過動態消息查看你追蹤的人發布的新貼文。' },
        ],
        footnote: '分享閱讀順序時，每位成員的實際進度仍可保密。',
        tiles: [
          { module: 'community', line: '安排團體討論' },
          { module: 'zones', line: '規劃公開閱讀指南' },
        ],
      },
      closing: {
        statement: '把這一章帶到讀書會。',
        nextLabel: '下一話　第 6 話',
        nextName: '書單',
      },
    },
    publish: {
      intro: {
        eyebrow: '第 6 章　書單',
        headline: '分享你的讀法。',
        lede: '把推薦整理成一份短指南，送給剛看完動畫的人。收藏集可以排列書籍順序，說明每個選擇。',
      },
      steps: {
        eyebrow: '建議順序',
        heading: '先讀錯過的章節。',
        lead: '以《The Tide Ledger》為例。朋友想先補讀錯過的內容，再繼續故事。',
        picture: {
          name: 'publish',
          alt: '一張近黑色的紙摺成三面的小屏風立著，每一面切出幾個窗口，光從窗口透到影子裡；旁邊疊著幾張散頁。',
        },
        items: [
          { title: '選擇版本', body: '註明你核對的譯本。' },
          { title: '加入卷冊', body: '納入收錄內陸之旅的那一卷。' },
          { title: '撰寫筆記', body: '告訴讀者從第 11 章開始。' },
          { title: '接續故事', body: '指出下一件新事件在第 13 章。' },
          { title: '解釋跳章原因', body: '提到這一季已演過第 12 章。' },
        ],
      },
      decides: {
        eyebrow: '分享前',
        heading: '以新讀者的角度讀一遍。',
        items: [
          {
            title: '書名',
            body: '註明指南接續的是哪一季。',
          },
          { title: '劇透', body: '筆記裡別透露畫家離開的原因。' },
          { title: '譯本', body: '註明哪些章節用了不同的標題。' },
          { title: '觀眾', body: '確認誰能開啟收藏集並查看其中的條目。' },
          { title: '第二條路線', body: '讓急著往下讀的人直接跳到燈塔。' },
        ],
      },
      elsewhere: {
        eyebrow: '持續更新',
        heading: '新版推出時，重新核對路線。',
        lead: '出版社可能合併卷冊或加收外傳。舊路線仍與原版連結，另說明新版有哪些差異。',
      },
      closing: {
        statement: '為下一位讀者建立收藏集。',
        nextLabel: '下一站',
        nextName: '遊戲',
      },
    },
  },
} satisfies MiniSite<MangaStrings>;
