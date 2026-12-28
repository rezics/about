import type { KindId, MiniSite, PartId } from '../schema';

/** A title and its line: facts rows, tiles. */
export interface Row {
  title: string;
  body: string;
}
/** A still-life from the site's paper series (public/images/sites/anime/<src>-<w>.avif|webp). */
export interface Photo {
  src: 'hero' | 'weeks' | 'covered' | 'threads' | 'sources';
  alt: string;
}
/** An inner page's opening: the h1 and its line. */
export interface Head {
  headline: string;
  lede: string;
}
/** A section: eyebrow in columns 1 to 3, the h2, a lead. */
export interface Section {
  eyebrow: string;
  headline: string;
  lead?: string;
}
/** Large serif: `text`, then `muted` in muted ink, and an optional note under it. */
export interface Statement {
  text: string;
  muted: string;
  note?: string;
}
/** The final invitation, specific to the subject of each page. */
export interface ClosingCopy {
  headline: string;
  body: string;
}

export type AnimeStrings = {
  common: {
    /** Eyebrow of the section that leads to the next pages. */
    onward: string;
    /** Caption under generic example data. */
    example: string;
  };
  landing: {
    closing: ClosingCopy;
    hero: Head & { photo: Photo };
    pages: Section & { lines: { slug: string; line: string }[] };
    schedule: { eyebrow: string; headline: string; body: string; link: string; photo: Photo };
    next: Statement;
    spoilers: { eyebrow: string; headline: string; body: string; link: string; photo: Photo };
    parts: Section & { notes: Partial<Record<PartId, string>> };
    neighbours: Section & { tiles: { to: KindId; label: string }[] };
  };
  seasons: {
    closing: ClosingCopy;
    head: Head;
    marks: Section & { rows: Row[] };
    zones: { eyebrow: string; headline: string; body: string[]; photo: Photo };
    known: Section & { rows: Row[] };
    years: Section;
    /** One line that previews the next page. */
    next: string;
  };
  tracking: {
    closing: ClosingCopy;
    head: Head;
    statuses: Section & { rows: Row[] };
    seasons: Section & { tiles: Row[] };
    rewatch: Section;
    lists: Statement;
    next: string;
  };
  discussion: {
    closing: ClosingCopy;
    head: Head;
    spoiler: { eyebrow: string; headline: string; body: string; photo: Photo };
    position: Section & { rows: Row[] };
    conversations: Section & { rows: Row[] };
    spaces: Section & { tiles: Row[] };
    unseen: Statement;
    next: string;
  };
  ratings: {
    closing: ClosingCopy;
    head: Head;
    anatomy: Section & { rows: Row[] };
    episodes: Statement;
    targets: Section & { rows: Row[] };
    lists: Section & { tiles: string[] };
    next: string;
  };
  credits: {
    closing: ClosingCopy;
    head: Head;
    record: Section & { rows: Row[] };
    voice: { eyebrow: string; headline: string; body: string; photo: Photo };
    studio: Section;
    next: string;
  };
  adaptations: {
    closing: ClosingCopy;
    head: Head;
    example: { eyebrow: string; headline: string; body: string; photo: Photo };
    /** Generic family: each tile in the colour of its kind (null: a relation still to confirm). */
    family: Section & { tiles: { kind: KindId | null; relation: string; name: string }[] };
    scoped: Section;
    relations: Section & { rows: Row[] };
    orders: Statement;
    next: string;
  };
};

const site: MiniSite<AnimeStrings> = {
  id: 'anime',
  base: '/anime/',
  name: '動畫',
  theme: { kind: 'anime' },
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '動畫與場景配樂',
        description:
          '追尋虛構動畫單集中出現的旋律。比較兩段配樂、確認剪輯版，再從錄音找回對應場景。',
      },
    },
    {
      slug: 'seasons',
      label: '集數',
      meta: {
        title: '找出看過的單集剪輯版',
        description:
          '透過季別、單集標題、特別篇與剪輯版，了解配樂署名的脈絡。',
      },
    },
    {
      slug: 'tracking',
      label: '重看',
      meta: {
        title: '在另一個剪輯版重溫場景',
        description:
          '在聆聽筆記中記下單集與時間碼，方便其他觀眾核對場景。',
      },
    },
    {
      slug: 'discussion',
      label: '討論',
      meta: {
        title: '討論場景又不透露結局',
        description:
          '從單集和時間點開始聊。關於歌曲的推測和更正署名的提案要分開。',
      },
    },
    {
      slug: 'ratings',
      label: '評論',
      meta: {
        title: '評論你看過的那一集',
        description:
          '比較大家對場景、配音版和整季的看法。先看看各項評分回答了什麼問題。',
      },
    },
    {
      slug: 'credits',
      label: '製作名單',
      meta: {
        title: '從畫面上的署名追查錄音',
        description:
          '核對署名的職務、演奏者和單集版本，分辨錄音與樂曲。',
      },
    },
    {
      slug: 'adaptations',
      label: '改編',
      meta: {
        title: '追溯動畫原作',
        description:
          '查看製作名單列出哪部小說或漫畫，再找出改編時調動或省略的內容。',
      },
    },
  ],
  strings: {
    common: {
      onward: '接著看',
      example: '以虛構影集《The Tide Ledger》為例。',
    },
    landing: {
      closing: {
        headline: '從你記得的場景開始。',
        body: '從片尾的曲名和演奏者開始，即使沒有影片也能追查錄音。',
      },
      hero: {
        headline: '這首歌出現了兩次。',
        lede: '兩次用的是同一份錄音嗎？透過開發中的 REZICS 目錄，追查虛構動畫中的兩個場景。',
        photo: {
          src: 'hero',
          alt: '一條玫瑰色的長紙帶摺成十二面，立在暖白的紙上，末端壓著一張炭黑與一張灰紫的紙。',
        },
      },
      pages: {
        eyebrow: '探索系列',
        headline: '仔細看這一集。',
        lines: [
          { slug: 'seasons', line: '確認看過的剪輯版' },
          { slug: 'tracking', line: '重回渡海現場' },
          { slug: 'discussion', line: '詢問場景又不透露結局' },
          { slug: 'ratings', line: '評論配音版或整季' },
          { slug: 'credits', line: '循著演奏者的名字查找' },
          { slug: 'adaptations', line: '找出動畫跳過的章節' },
        ],
      },
      schedule: {
        eyebrow: '單集指南',
        headline: '特別篇可能讓集數往後移。',
        body: '朋友記得是第八集，你手上的版本卻標成第九集。先核對標題和剪輯版，再對照時間。',
        link: '確認單集',
        photo: {
          src: 'weeks',
          alt: '玫瑰色的窄紙條排成四行，像一週一週的日程；其中一條是灰紫色，一處空著。',
        },
      },
      next: { text: '下次從錄音開始查。', muted: '它能帶另一位聽眾回到港口。' },
      spoilers: {
        eyebrow: '討論',
        headline: '問起歌曲，也保留劇情驚喜。',
        body: '分享集數、剪輯版和時間點。其他人就能核對演奏者，還能保留誰拆了信的懸念。',
        link: '撰寫場景筆記',
        photo: {
          src: 'covered',
          alt: '一條摺成數面的玫瑰色紙帶平放著，後段被一張邊角微微翻起的炭黑紙蓋住。',
        },
      },
      parts: {
        eyebrow: '佐證資料',
        headline: '場景筆記檢查清單。',
        lead: '即使沒有影片可播放，具體的出處也能幫其他聽眾辨認音樂。',
        notes: {
          identity: '確認看過的單集標題和剪輯版。',
          schedule: '記下這個版本中歌曲開始的時間。',
          credits: '分清作曲者、演奏者和錄音。',
          relations: '找出專輯和確切的曲序。',
          progress: '留下聆聽筆記，方便重看。',
          ratings: '評論配音時可註明語言和版本。',
          discussion: '詢問配樂時別透露結局。',
          wiki: '提出修改建議時，請引用專輯內頁或片尾名單。',
        },
      },
      neighbours: {
        eyebrow: '單集之外',
        headline: '那艘船又出現了。',
        lead: '紙本裡，信在另一個時間點出現。遊戲裡，讀者可以選擇不拆信。',
        tiles: [
          { to: 'books', label: '比較連載版與平裝版' },
          { to: 'manga', label: '閱讀這一季略過的章節' },
          { to: 'visual-novels', label: '查看翻譯過的路線' },
          { to: 'games', label: '比較遊戲版本' },
        ],
      },
    },
    seasons: {
      closing: {
        headline: '找出你所看版本的配樂。',
        body: '先確認自己看的版本，再從「作品與組成部分」找到「使用的音樂」。',
      },
      head: {
        headline: '集數可能變動。',
        lede: '《The Tide Ledger》有個版本把特別篇放在兩集之間，另一版則排在最後。先從標題找起。',
      },
      marks: {
        eyebrow: '單集',
        headline: '在你的版本中找出〈Crossing〉。',
        rows: [
          { title: '系列', body: '核對節目和年份。重製版可能沿用原名。' },
          { title: '季別', body: '從故事發生在港口的那一季開始。' },
          { title: '單集', body: '找出〈Crossing〉和船隻離港的場景。' },
          { title: '特別篇', body: '查看發行商是否把特別篇算進正篇集數。' },
          { title: '剪輯版', body: '記錄時間時，以實際觀看的版本為準。' },
        ],
      },
      zones: {
        eyebrow: '不同剪輯版',
        headline: '時間碼取決於剪輯版。',
        body: [
          '一版從人潮擁擠的碼頭開始，另一版先回顧前情。同一時間點可能對應不同場景。',
          '朋友看的是較長的版本時，除了時間碼，也描述一下港口的鐘聲。',
        ],
        photo: {
          src: 'weeks',
          alt: '玫瑰色的窄紙條排成四行，像一週一週的日程；其中一條是灰紫色，一處空著。',
        },
      },
      known: {
        eyebrow: '來源',
        headline: '確認署名列出了哪些資訊。',
        rows: [
          {
            title: '使用的音樂',
            body: '查看單集或場景下的「作品與組成部分」。',
          },
          {
            title: '引用資料',
            body: '對照署名來源，核對時間和剪輯版。',
          },
          {
            title: '演奏',
            body: '同一旋律可能出現在兩份不同的錄音中。看看是否註明了錄音版本。',
          },
        ],
      },
      years: {
        eyebrow: '待解問題',
        headline: '已經找到單集，演奏者可能仍是謎。',
        lead: '如果名單只列出樂曲，先把演奏資訊留白。其他聽眾或許有原聲帶內頁。',
      },
      next: '方便重看時找到同一場景。',
    },
    tracking: {
      closing: {
        headline: '再看一次製作名單。',
        body: '記下場景、集數和時間，別人就能幫你辨認是哪一次演奏。',
      },
      head: {
        headline: '為下次觀看留下筆記。',
        lede: '只有找到同一集、同一剪輯版，「開播八分鐘後」才有用。多記幾條線索，方便重溫場景。',
      },
      statuses: {
        eyebrow: '聆聽筆記',
        headline: '記下足以找回場景的線索。',
        lead: '準備重看的私人筆記可以這樣寫。',
        rows: [
          { title: '單集', body: '第一季，〈Crossing〉。' },
          { title: '版本', body: '電視播出版，沒有前情提要。' },
          { title: '時間', body: '02:14，船剛離岸。' },
          { title: '聲音', body: '港口鐘聲中傳來鋼琴聲。下一段配樂從對岸開始。' },
          { title: '問題', body: '第二段配樂用的是三重奏樂團的專輯錄音嗎？' },
        ],
      },
      seasons: {
        eyebrow: '觀看順序',
        headline: '順序隨發行版本而異。',
        tiles: [
          { title: '電視播出版', body: '〈Crossing〉是第八集。' },
          { title: '盒裝版', body: '特別篇排在前面。請看第九集。' },
          { title: '特別篇', body: '另一段發生在港口的獨立故事。' },
        ],
      },
      rewatch: {
        eyebrow: '比較剪輯版',
        headline: '再找一次鐘聲。',
        lead: '在較長的剪輯版中，從船離岸的那一刻開始找。另記新的時間點，方便兩位觀眾核對。',
      },
      lists: {
        text: '私人筆記幫你找回場景。',
        muted: '場景出處讓別人也能聽聽看。',
      },
      next: '把找到的線索分享給其他觀眾。',
    },
    discussion: {
      closing: {
        headline: '讓下一位觀眾也能核對。',
        body: '貼文可以附上單集出處，邀請其他聽眾回覆。',
      },
      head: {
        headline: '問問那段鋼琴聲。',
        lede: '「船離岸時播的是哪一版錄音？」這樣問，其他觀眾就知道該查哪個場景，也不會提前知道航程的結局。',
      },
      spoiler: {
        eyebrow: '劇透',
        headline: '標題別透露結局。',
        body: '註明貼文談到第幾集。後續情節請加上劇透警告，尤其是比較動畫和原著時。',
        photo: {
          src: 'covered',
          alt: '一條摺成數面的玫瑰色紙帶平放著，後段被一張邊角微微翻起的炭黑紙蓋住。',
        },
      },
      position: {
        eyebrow: '場景出處',
        headline: '讓問題更容易回答。',
        rows: [
          { title: '標題與剪輯版', body: '註明看過的季別、單集標題和剪輯版。' },
          { title: '時間與動作', body: '02:14，船離開碼頭。簡短描述能幫看其他版本的觀眾找到這一幕。' },
          { title: '佐證資料', body: '引用製作名單或專輯內頁。說明哪些細節仍待確認。' },
        ],
      },
      conversations: {
        eyebrow: '三種對話',
        headline: '選擇適合提問的地方。',
        lead: '同一場景可以引出三種回應。',
        rows: [
          { title: '討論', body: '問問為什麼船快靠岸時，那段旋律又響起。' },
          { title: '評論', body: '描述配樂響起前的寂靜如何改變你對這一幕的感受。' },
          { title: '維基更正', body: '如果專輯內頁列出另一位演奏者，請在提案中引用該頁。' },
        ],
      },
      spaces: {
        eyebrow: '觀影社',
        headline: '給社員一個討論的地方。',
        lead: '社團可能想公開單集指南，另設社員專屬討論區。',
        tiles: [
          { title: 'Realm', body: '整理社團討論和規則。' },
          { title: 'Zone', body: '發布簡介和觀看順序。' },
        ],
      },
      unseen: { text: '分享這一刻。', muted: '讓讀者自己發現後續。' },
      next: '說說這一集為何讓你念念不忘。',
    },
    ratings: {
      closing: {
        headline: '聚焦場景本身來寫。',
        body: '了解 REZICS 的評論與評分方式。',
      },
      head: {
        headline: '整季和單一場景值得分開評論。',
        lede: '觀眾可能喜歡某段演奏，卻不喜歡結局。比較分數前，先看每個人評論的對象。',
      },
      anatomy: {
        eyebrow: '社團範例',
        headline: '讓社員意見分歧的一幕。',
        rows: [
          { title: '題目', body: '〈Crossing〉的配樂效果如何？' },
          { title: '尺度', body: '社團採用一到五分的量表。' },
          { title: '觀眾', body: '這是一個社團看完電視播出版後的看法。' },
          { title: '回應', body: '有些社員喜歡再次響起的主題旋律，另一些則懷念書裡的寂靜。' },
          { title: '脈絡', body: '整部影集的評分涵蓋的範圍更廣。' },
        ],
      },
      episodes: {
        text: '同一場景',
        muted: '在配音版裡聽起來可能不同。',
        note: '評論演出時，請註明音軌語言和版本。',
      },
      targets: {
        eyebrow: '評論重點',
        headline: '告訴讀者你看了哪一版。',
        lead: '指出特定版本的一處細節，就能幫人決定要看哪一版。',
        rows: [
          { title: '故事', body: '信比紙本裡更早送達。' },
          { title: '音樂', body: '到了對岸，鋼琴單旋律再度響起。' },
          { title: '翻譯', body: '原文透露的一條線索在字幕裡消失了。' },
          { title: '單集', body: '渡海的過程占了一整集。' },
          { title: '演員陣容', body: '配音版裡船長的聲音變了。' },
        ],
      },
      lists: {
        eyebrow: '收藏集',
        headline: '給朋友一個起點。',
        lead: '依推薦理由整理一份精選短單，附註選了哪個剪輯版。',
        tiles: ['首次觀看', '鋼琴場景', '演員訪談', '書本與螢幕'],
      },
      next: '核對演出者的姓名。',
    },
    credits: {
      closing: {
        headline: '從錄音找到專輯。',
        body: '同一首曲子在不同版本的原聲帶裡，可能排在不同的位置。請核對手上這一版的曲序。',
      },
      head: {
        headline: '同一首曲子可以有多位演奏者。',
        lede: '作曲者寫了〈Low Tide〉，The Quay Trio 錄了這首曲子。剪輯師在〈Crossing〉用了哪一版錄音？',
      },
      record: {
        eyebrow: '片尾名單',
        headline: '查看每個名字旁的職務。',
        rows: [
          { title: '樂曲', body: '不同演奏版本可能採用同一首樂曲。' },
          { title: '錄音', body: '錄音名稱可用來辨認單集採用的錄音版本。' },
          { title: '演奏者', body: '核對錄音中列名的樂手。' },
          { title: '發行版本', body: '查看收錄這段錄音的專輯。同一份錄音可能在曲目表上出現兩次。' },
          { title: '佐證資料', body: '對照單集製作名單和你手上那版專輯的內頁。' },
        ],
      },
      voice: {
        eyebrow: '演員陣容',
        headline: '船長還有另一個聲音。',
        body: '查一句台詞時，先看角色在這一集的戲分。確認音軌語言後，再找配音員的其他作品。',
        photo: {
          src: 'threads',
          alt: '一張玫瑰色的紙沿邊打了一排小孔，三條棉線從孔裡拉出，各繫著一張藍、灰紫與玫瑰色的小紙片。',
        },
      },
      studio: {
        eyebrow: '其他來源',
        headline: '比對手中的專輯。',
        lead: '核對唱片廠牌、目錄編號、日期和格式。再版時錄音可能移到另一個曲序。',
      },
      next: '從原作署名追溯紙本。',
    },
    adaptations: {
      closing: {
        headline: '回到製作名單列出的原作。',
        body: '從動畫可以查到原作，從原作也能找到改編的動畫。',
      },
      head: {
        headline: '找出這一集的原著。',
        lede: '小說、漫畫和動畫可能說的是同一個故事。請核對畫面上實際列出哪部原作。',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        headline: '信在另一天送達。',
        body: '這部虛構動畫改編自小說。漫畫版多用了一章描寫畫家。同一場景可能出現在各部作品的不同段落。',
        photo: {
          src: 'sources',
          alt: '一張直式的深綠紙、一張較小的炭黑紙與一張橫式的玫瑰色紙層層錯開疊放，旁邊另有一張藍色小紙。',
        },
      },
      family: {
        eyebrow: '相關作品',
        headline: '一個故事在港口分出幾條支線。',
        lead: '相似的標題是線索，原作署名才是佐證。',
        tiles: [
          { kind: 'books', relation: '原作', name: '小說' },
          { kind: 'manga', relation: '改編自小說', name: '漫畫' },
          { kind: 'anime', relation: '改編自小說', name: '第一季' },
          { kind: 'anime', relation: '第一季之後', name: '第二季' },
          { kind: 'books', relation: '關於畫家', name: '外傳' },
          { kind: 'games', relation: '改編自動畫', name: '冒險遊戲' },
          { kind: 'visual-novels', relation: '改編自小說', name: '視覺小說' },
          { kind: null, relation: '來源不詳', name: '廣播劇' },
        ],
      },
      scoped: {
        eyebrow: '比較場景',
        headline: '看完大結局，可能還有一章沒讀。',
        lead: '記下漫畫中描寫畫家的章節。直接跳到下一件事，就會錯過這趟航行的緣由。',
      },
      relations: {
        eyebrow: '關係',
        headline: '從兩端看關聯。',
        lead: '從小說找改編作品，從單集核對原作。',
        rows: [
          { title: '改編', body: '影集取材自小說。' },
          { title: '續作', body: '第二季延續第一季。' },
          { title: '系列', body: '港口系列故事有先後順序。' },
          { title: '重製', body: '全新製作再述這趟航程。' },
          { title: '外傳', body: '配角成了主角。' },
        ],
      },
      orders: {
        text: '發行順序告訴你作品何時問世。',
        muted: '閱讀指南告訴你從哪裡開始。',
        note: '向社員推薦閱讀路線時，說明為何把畫家的故事排在最前面。',
      },
      next: '選擇漫畫閱讀路線。',
    },
  },
};

export default site;
