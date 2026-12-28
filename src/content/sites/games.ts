import type { KindId, MiniSite } from '../schema';

export type Lang = 'zh' | 'ja' | 'en';
export type Platform = 'pc' | 'console' | 'handheld' | 'mobile';
export type Edition = 'std' | 'deluxe' | 'complete';

export interface Titled {
  title: string;
  body: string;
}

/** A section: the eyebrow, the serif heading and its lead text. */
export interface Head {
  label: string;
  headline: string;
  lead?: string;
}

/** A large statement: the first half in ink, the second half muted. */
export interface Said {
  text: string;
  more: string;
  /** A sentence or two in body size under the statement. */
  note?: string;
}

/** One release of the example game, as the release filter shows it. */
export interface ExampleRelease {
  id: string;
  platform: Platform;
  edition: Edition;
  /** Shown inside the table cell when a cell holds more than one release (regions). */
  region?: string;
  langs: Lang[];
  /** A state instead of languages (announced, no date yet). */
  state?: string;
}

export type GamesStrings = {
  /** The line under every page's closing statement, above 前往 REZICS. */
  closingBody: string;
  /** Alternative text of the paper still-life photographs (public/images/sites/games/). */
  pictures: Record<'hero' | 'store' | 'library' | 'guides' | 'creators', string>;
  example: {
    langNames: Record<Lang, string>;
    platforms: Record<Platform, string>;
    editions: Record<Edition, string>;
    releases: ExampleRelease[];
  };
  landing: {
    hero: { headline: string; lede: string };
    releases: Head & { items: (Titled & { id: string })[]; caption: string; link: string };
    versions: Said;
    store: Head & { link: string };
    pages: Head & { lines: Record<string, string> };
    connections: Head & { tiles: { to: KindId; line: string }[] };
    closing: string;
  };
  releases: {
    hero: { headline: string; lead: string };
    filter: Head & {
      groups: { lang: string; platform: string };
      clear: string;
      none: string;
      result: string;
      resultNone: string;
      corner: string;
      caption: string;
    };
    states: Head & { items: Titled[] };
    languages: Head & { items: Titled[] };
    bundles: Head & { tiles: Titled[]; caption: string };
    requirements: Head & { tiles: Titled[] };
    offers: Said;
    closing: string;
  };
  store: {
    hero: { headline: string; lead: string };
    checkout: Head & { items: Titled[] };
    purchase: Head & { steps: Titled[] };
    keep: Head & { lead: string; more: string };
    privacy: Said;
    refuses: Head & { items: Titled[] };
    closing: string;
  };
  library: {
    hero: { headline: string; lead: string };
    status: Head & { items: Titled[] };
    slots: Head & { columns: [string, string, string]; rows: { slot: string; release: string; state: string }[]; caption: string };
    together: Head & { tiles: { to: KindId; name: string; at: string }[]; caption: string };
    playtime: Head & { items: Titled[]; note: string };
    takeout: Said;
    closing: string;
  };
  reviews: {
    hero: { headline: string; lead: string };
    versions: Head & { tiles: Titled[]; caption: string };
    who: Head & { items: Titled[] };
    targets: Head & { tiles: Titled[] };
    rules: Head & { items: Titled[] };
    talk: Said;
    closing: string;
  };
  guides: {
    hero: { headline: string; lead: string };
    fog: Head;
    guides: Head & { lead: string; more: string };
    rules: Head & { items: Titled[] };
    adaptations: Head & { lead: string; chain: { to: KindId; name: string; line: string; rel?: string }[]; note: string; caption: string };
    zone: Said;
    closing: string;
  };
  creators: {
    hero: { headline: string; lead: string };
    rights: Head & { items: Titled[] };
    ledger: Head & { rows: { label: string; op?: string; total?: boolean }[]; note: string; reserve: string; caption: string };
    name: Head & { tiles: { to?: KindId; name: string; role: string }[]; caption: string };
    home: Head & { lead: string; more: string };
    rules: Said;
    closing: string;
  };
};

const strings: GamesStrings = {
  closingBody: '遊戲工具還在開發中。你可以先看看各個版本在內容和安裝條件上的差異。',
  pictures: {
    hero: '暖白的紙面上，一張大的藍色紙板，從它的一角扇形展開深淺不同的藍、紫與青綠色紙片。',
    store: '一張淺藍色的紙片，穿過藍色紙板上切開的一道縫，下半段輕輕捲起。',
    library: '藍色紙摺成的淺盒，盒面切出一排細縫，藍、淺藍、玫瑰色與綠色的紙片立在縫裡，最後一道縫空著。',
    guides: '一條藍色長紙摺成好幾折，前三折攤開，其餘的收成一疊，上面蓋著一張白紙。',
    creators: '一張藍色紙板摺成立著的小亭子，旁邊放著一張紫色和一張淺藍色的紙片。',
  },
  example: {
    langNames: { zh: '繁中', ja: '日文', en: '英文' },
    platforms: { pc: '電腦', console: '家用主機', handheld: '掌機', mobile: '手機' },
    editions: { std: '標準版', deluxe: '豪華版', complete: '完整版' },
    releases: [
      { id: 'pc-std', platform: 'pc', edition: 'std', langs: ['zh', 'ja', 'en'] },
      { id: 'pc-deluxe', platform: 'pc', edition: 'deluxe', langs: ['zh', 'ja', 'en'] },
      { id: 'console-std', platform: 'console', edition: 'std', langs: ['ja', 'en'] },
      { id: 'console-complete', platform: 'console', edition: 'complete', langs: ['zh', 'ja', 'en'] },
      { id: 'handheld-asia', platform: 'handheld', edition: 'std', region: '亞洲版', langs: ['zh', 'ja'] },
      { id: 'handheld-japan', platform: 'handheld', edition: 'std', region: '日本版', langs: ['ja'] },
      { id: 'handheld-complete', platform: 'handheld', edition: 'complete', langs: ['ja'] },
      { id: 'mobile-std', platform: 'mobile', edition: 'std', langs: [], state: '已公布' },
    ],
  },

  landing: {
    hero: {
      headline: '找對發行版本。',
      lede: '這款遊戲有中文翻譯。你的掌機版有收錄嗎？試試《The Tide Ledger》的範例。',
    },
    releases: {
      label: '虛構冒險故事',
      headline: '一款遊戲，幾種答案。',
      lead: '選擇語言和平台。醒目標示的版本同時列出這兩項。在同一款掌機上改選英文，看看哪些版本沒有翻譯。',
      items: [
        { id: 'handheld-asia', title: '掌機', body: '亞洲版包含繁體中文和日文。日本版只列出日文。' },
        { id: 'pc-std', title: 'PC', body: '標準版與豪華版都包含英文、日文和繁體中文。' },
        { id: 'console-complete', title: '家用主機', body: '完整版在標準版既有語言之外加入繁體中文。' },
        { id: 'mobile-std', title: '行動裝置', body: '公告未提供語言詳情。即使 PC 版符合條件，也無法據此判斷這一版。' },
      ],
      caption: '比較四種平台',
      link: '試用發行版本表',
    },
    versions: {
      text: '語言包也有自己的版本。',
      more: '確認它需要哪個遊戲版本。',
    },
    store: {
      label: '附加內容',
      headline: '燈塔章節另行推出。',
      lead: '家用主機同捆包收錄額外章節。PC 版則列為附加內容。選擇套件前，先核對遊戲本體和所需版本。',
      link: '查看同捆包內容',
    },
    pages: {
      label: '遊玩與參與貢獻',
      headline: '從第一次安裝到撰寫評論。',
      lines: {
        releases: '查看發行詳情',
        store: '比對套件與遊戲本體',
        library: '在啟動器尋找存檔',
        reviews: '註明遊玩的版本',
        guides: '為單一場景撰寫提示',
        creators: '為精靈圖繪者署名',
      },
    },
    connections: {
      label: '跨索引探索',
      headline: '認出另一部作品裡的場景。',
      lead: '這款虛構遊戲中的船最早出現在小說裡。循著音樂、美術或故事，看看哪些地方有變動。',
      tiles: [
        { to: 'visual-novels', line: '尋找 PC 版的翻譯' },
        { to: 'books', line: '在遊戲書選擇路線' },
        { to: 'anime', line: '追查鋼琴錄音' },
        { to: 'manga', line: '閱讀缺漏的章節' },
        { to: 'software', line: '核對工具需求' },
      ],
    },
    closing: '選擇發行版本，再核對附加內容。',
  },

  releases: {
    hero: {
      headline: '同時確認平台和語言。',
      lead: '外盒標題有翻譯，裡面的內容卻未必有。比較這款虛構遊戲的各種版本。',
    },
    filter: {
      label: '發行版本表',
      headline: '試試其他平台。',
      lead: '掌機的亞洲版列有繁體中文。切換到家用主機，找找完整版。',
      groups: { lang: '文字語言', platform: '平台' },
      clear: '清除條件',
      none: '未列出發行版本',
      result: '相符的發行版本 · {count}',
      resultNone: '沒有發行版本同時列出這兩項。',
      corner: '版本',
      caption: 'The Tide Ledger · 發行版本與文字語言範例',
    },
    states: {
      label: '佐證資料',
      headline: '結合脈絡看日期。',
      lead: '預定發行的資料來源，未必能說明玩家現在能取得什麼。',
      items: [
        { title: '公告', body: '確認發行商指的是哪款遊戲和哪個平台。' },
        { title: '時程', body: '將預定日期與公告一起保留。' },
        { title: '發行版本', body: '核對玩家實際拿到的版本。' },
        { title: '延期', body: '查看同一發行商後來是否公布新日期。' },
        { title: '下架', body: '商店可能已下架遊戲，玩家手上仍有副本。' },
      ],
    },
    languages: {
      label: '語言',
      headline: '別只看譯名。',
      lead: '選單看得懂、對話聽得懂、字幕跟得上嗎？逐一核對需要的部分支援哪些語言。',
      items: [
        { title: '內含文字', body: '查看你所在平台和地區的發行版本。' },
        { title: '獨立修補程式', body: '核對來源版本、譯者及涵蓋的劇情。' },
        { title: '後續更新', body: '先確認哪一版加入了該語言，再判斷能否使用。' },
      ],
    },
    bundles: {
      label: '目錄',
      headline: '看看完整版裡有什麼。',
      lead: '這個範例的同捆包包含遊戲本體、擴充包和原聲帶。重製版與模組各有不同的需求。',
      tiles: [
        { title: '完整版', body: '家用主機同捆包一組' },
        { title: '本體', body: '港口的故事' },
        { title: '擴充內容', body: '燈塔新章節' },
        { title: '原聲帶', body: '三重奏樂團的錄音' },
        { title: '重製版', body: '獨立改編故事' },
        { title: '模組', body: '需要原始 PC 版' },
      ],
      caption: '《The Tide Ledger》內容範例。請核對你的版本所列內容。',
    },
    requirements: {
      label: '相容性',
      headline: '確認證據對應的版本。',
      lead: '發行商的規格和玩家的體驗回答的是不同問題。',
      tiles: [
        { title: '發行商', body: '目標平台和需求' },
        { title: '玩家回報', body: '測試的硬體、設定與版本' },
        { title: '不詳', body: '這組設定尚無佐證資料' },
      ],
    },
    offers: {
      text: '同一款遊戲',
      more: '可能需要不同的安裝版本。',
      note: '選擇模組前，請對照現有版本核對套件需求。',
    },
    closing: '從目錄一路追查裝置上的發行版本。',
  },

  store: {
    hero: {
      headline: '尋找額外章節。',
      lead: '家用主機同捆包裡有燈塔。你的 PC 版卻在港口就結束了。看看獨立擴充包需要什麼。',
    },
    checkout: {
      label: '同捆包內容',
      headline: '核對遊戲隨附內容。',
      lead: '先開啟適用平台的發行版本，查看「內容」。同捆包名稱只是線索。',
      items: [
        { title: '遊戲本體', body: '在清單中尋找原始故事。' },
        { title: '擴充包', body: '確認額外章節能否獨立執行。' },
        { title: '平台', body: '確認套件適用於你的裝置。' },
        { title: '地區', body: '核對取得遊戲所在地的發行版本。' },
        { title: '語言', body: '除了主線故事，也要確認額外章節的語言。' },
        { title: '遊戲版本', body: '比較所需版本與目前安裝的版本。' },
        { title: '其他套件', body: '確認是否缺少執行環境或另一項附加內容。' },
        { title: '來源', body: '尋找發行商版本資訊的出處。' },
      ],
    },
    purchase: {
      label: '範例',
      headline: '從語言包追查使用需求。',
      lead: '語言包和遊戲的版本號不同。請一併核對。',
      steps: [
        { title: '遊戲', body: 'The Tide Ledger' },
        { title: '版本', body: 'PC 標準版' },
        { title: '附加內容', body: '燈塔' },
        { title: '套件', body: '版本 3.1' },
        { title: '需要', body: '遊戲 1.0' },
        { title: '核對', body: '已安裝的版本' },
      ],
    },
    keep: {
      label: '語言包',
      headline: '尋找另售的翻譯。',
      lead: '遊戲指南的「發行版本」顯示各版列出的語言。獨立翻譯可能沒有出現在結果中。',
      more: '選取平台後使用「顯示所有語言」。開啟發行版本，查看「修補程式、語言包與其他套件」。',
    },
    privacy: {
      text: '收藏庫可以先記下購買紀錄，',
      more: '即使遊戲還沒裝到這台電腦上。',
      note: '記下購買地點有助於日後找回遊戲。下載仍由商店管理。',
    },
    refuses: {
      label: '四種可能的結果',
      headline: '判斷還缺什麼。',
      items: [
        { title: '已包含', body: '同捆包列出了你想要的章節和語言。' },
        { title: '另行提供', body: '這一章需要適用於你所持版本的套件。' },
        { title: '版本不同', body: '語言包指定較舊的遊戲版本。請查看作者的相容性說明。' },
        { title: '尚未確認', body: '清單未列出所需版本。請查找其他來源。' },
      ],
    },
    closing: '選擇套件前先核對遊戲本體。',
  },

  library: {
    hero: {
      headline: '一款遊戲，兩份安裝。',
      lead: '同一台 PC 上保留了翻譯版和原版。上週日的存檔在哪一份裡？',
    },
    status: {
      label: '找對紀錄',
      headline: '先想想要回答什麼問題。',
      items: [
        { title: '哪個發行版本', body: '目錄標明平台與版本。' },
        { title: '哪一份遊戲', body: '收藏庫記錄你擁有的版本及取得地點。' },
        { title: '哪一份安裝', body: '啟動器為每份本機安裝記錄程式、工作資料夾與存檔位置。' },
        { title: '哪條路線', body: '視覺小說的閱讀日誌對應一份安裝。' },
        { title: '多久', body: '足跡能同時保留平台總時數和每次遊玩紀錄。' },
      ],
    },
    slots: {
      label: '玩家筆記',
      headline: '為每份遊戲記下位置。',
      lead: '同一款冒險遊戲可以同時存在卡匣和 PC 上兩個不同的資料夾中。',
      columns: ['遊戲副本', '發行版本', '上次遊玩'],
      rows: [
        { slot: '卡匣', release: '掌機，亞洲版', state: '完成渡海' },
        { slot: '原版', release: 'PC，版本 1.0', state: '抵達碼頭' },
        { slot: '翻譯版', release: 'PC，版本 1.2', state: '抵達燈塔' },
      ],
      caption: '虛構玩家的筆記。只看購買紀錄無法得知上次玩到哪一幕。',
    },
    together: {
      label: '收藏集',
      headline: '別錯過故事的其他部分。',
      lead: '讀書會可能讀小說、看動畫，再玩改編遊戲。每種媒體都提供不同的討論起點。',
      tiles: [
        { to: 'games', name: '遊戲', at: '燈塔章節' },
        { to: 'books', name: '小說', at: '信' },
        { to: 'anime', name: '動畫', at: '第八集' },
        { to: 'manga', name: '漫畫', at: '第 11 章' },
        { to: 'visual-novels', name: '視覺小說', at: '畫家的路線' },
      ],
      caption: '《The Tide Ledger》建議停留點。',
    },
    playtime: {
      label: '遊玩時間',
      headline: '檢查紀錄是否重疊。',
      lead: '平台顯示你玩了 90 小時，筆電也記錄了週日的遊玩時間。平台總數可能已經算進去了。',
      items: [
        { title: '平台總時數', body: '總數和來源一起保留。' },
        { title: '本機執行', body: '記下這台裝置上的安裝項目與時間。' },
        { title: '缺少開始時間', body: '若只記得日期或時長，記下這些就好。' },
        { title: '共用電腦', body: '傳送到足跡前，只選取自己已結束的遊玩紀錄。' },
      ],
      note: '只看時數無法判斷故事是否已玩完。',
    },
    takeout: {
      text: '移動遊戲時，',
      more: '存檔可能留在原處。',
      note: 'Windows x64 版啟動器仍在開發中。指南說明如何在移動後核對安裝資料夾。',
    },
    closing: '找到存有上次進度的安裝項目。',
  },

  reviews: {
    hero: {
      headline: '說明玩的是哪一版。',
      lead: '你的評論提到存檔問題，一週後更新修好了。註明版本號，兩種記錄就都說得通。',
    },
    versions: {
      label: '發行歷程',
      headline: '一項修正改變了推薦意見。',
      lead: '先比較玩家實際試過的版本，再判斷回報是否互相矛盾。',
      tiles: [
        { title: '1.0', body: '碼頭存檔失敗' },
        { title: '1.1', body: '修補程式修復了該存檔' },
        { title: '1.2', body: '新增章節' },
        { title: '2.0', body: '更改地圖' },
        { title: '完整版', body: '包含擴充包' },
      ],
      caption: '《The Tide Ledger》的虛構發行歷程。',
    },
    who: {
      label: '觀眾',
      headline: '看看評分回答了什麼問題。',
      lead: '有的團體在意翻譯品質，另一個團體可能評的是整趟冒險。',
      items: [
        { title: '主題', body: '確認評論者選的是哪個發行版本或作品。' },
        { title: '團體', body: '看看哪些人給出了這個分數。' },
        { title: '佐證資料', body: '閱讀附上的評論，了解判斷依據。' },
      ],
    },
    targets: {
      label: '重點',
      headline: '提供對其他玩家有用的細節。',
      lead: '選擇想描述的體驗。',
      tiles: [
        { title: '故事', body: '碼頭上的選擇' },
        { title: '翻譯', body: '信裡的措辭' },
        { title: '製作', body: '鋼琴與港口鐘聲' },
        { title: '發行版本', body: 'PC 版存檔修正' },
        { title: '演奏', body: '配音版裡船長的聲音' },
      ],
    },
    rules: {
      label: '撰寫評論',
      headline: '提出別人能核對的推薦。',
      items: [
        { title: '說明環境', body: '提供試玩的平台與版本。' },
        { title: '列出附加內容', body: '擴充包可能就是你看到不同結局的原因。' },
        { title: '標記劇透', body: '討論最後的選擇前先提醒讀者。' },
        { title: '註明觀察日期', body: '後續更新可能改變下一位玩家遇到的情況。' },
      ],
    },
    talk: {
      text: '評論描述你的體驗。',
      more: '更正需要來源。',
      note: '透過維基提議修改所列需求。提供更正後版本的資料來源。',
    },
    closing: '讓評論送到適合的讀者面前。',
  },

  guides: {
    hero: {
      headline: '一個版本，一則提示。',
      lead: '碼頭上看不到船。揭曉解法前，先核對章節和玩家的版本。',
    },
    fog: {
      label: '第一則提示',
      headline: '答案留到後面。',
      lead: '告訴玩家往哪裡找。完整解法另放一節，加上明確警告。',
    },
    guides: {
      label: '版本',
      headline: '擴充地圖改了登岸地點。',
      lead: '版本 1.0 的攻略指引玩家往東走。到了版本 2.0，西邊開通了一座人行橋。',
      more: '分別提供各版本的指引，註明是否使用燈塔擴充包。',
    },
    rules: {
      label: '維基',
      headline: '把玩家的發現整理成更正提案。',
      items: [
        { title: '尋找版本', body: '確認相關 PC 版本和附加內容。' },
        { title: '尋找來源', body: '在版本資訊中找到地圖。' },
        { title: '核對條目', body: '將現有位置與該來源比對。' },
        { title: '提議修改', body: '註明版本，指出相關地圖。' },
        { title: '檢閱結果', body: '在「歷程」追蹤提案，回應其他證據。' },
      ],
    },
    adaptations: {
      label: '其他版本',
      headline: '跟著這艘船探索不同改編作品。',
      lead: '原著小說描寫了一封信。遊戲裡，你可以選擇不拆信。逐一追查每個場景出自哪部作品。',
      chain: [
        { to: 'books', name: '小說', line: '信抵達港口' },
        { to: 'manga', name: '漫畫', line: '畫家前往內陸', rel: '改編自小說' },
        { to: 'anime', name: '動畫', line: '碼頭響起鋼琴聲', rel: '改編自小說' },
        { to: 'visual-novels', name: '視覺小說', line: '信開啟一條路線', rel: '改編自小說' },
        { to: 'games', name: '遊戲', line: '船在黎明離岸', rel: '改編自動畫' },
      ],
      note: '建議順序可以有別於出版順序。請說明選擇這個順序的原因。',
      caption: '橫跨《The Tide Ledger》多部虛構作品的範例。',
    },
    zone: {
      text: '社團可以比較路線，',
      more: '並與新成員分享指南。',
      note: '在社群裡討論。專區則可用來介紹指南和閱讀順序。',
    },
    closing: '引用更正所依據的版本。',
  },

  creators: {
    hero: {
      headline: '為精靈圖繪者署名。',
      lead: '燈塔管理員出現在標題畫面與遊戲中。從美術作品開始，確認遊戲使用哪個版本。',
    },
    rights: {
      label: '創作素材',
      headline: '追查圖片來源。',
      items: [
        { title: '美術作品', body: '辨認原始插圖或精靈圖集。' },
        { title: '創作者', body: '將署名和職務與作品一起保留。' },
        { title: '版本', body: '核對這一版使用的檔案格式與大小。' },
        { title: '條款', body: '查找你想用的那份檔案所引用的條款。' },
      ],
    },
    ledger: {
      label: '精靈圖集',
      headline: '對照檔案核對格線。',
      rows: [
        { label: '燈塔管理員' },
        { label: '128 × 64 px', op: '圖集' },
        { label: '4 × 2', op: '格線' },
        { label: '32 × 32 px', op: '單格' },
        { label: '8 格', op: '總計', total: true },
        { label: '行走循環共 6 影格' },
      ],
      note: '八格的圖集可以包含六個影格的動畫。另外兩格可能存放另一幕的姿勢。',
      reserve: '較大的修訂版即使沿用相同格線，單格尺寸也可能不同。',
      caption: '《The Tide Ledger》美術範例。',
    },
    name: {
      label: '製作名單',
      headline: '循著一個名字查找多部作品。',
      lead: '同一位繪者可能繪製封面，也為改編作品設計角色。每筆署名都應註明實際職務。',
      tiles: [
        { to: 'games', name: '遊戲', role: '精靈圖繪者' },
        { to: 'books', name: '小說', role: '封面繪者' },
        { name: '原聲帶', role: '唱片封套插畫家' },
        { to: 'anime', name: '動畫', role: '角色設計' },
      ],
      caption: '同一位繪者可能有的署名。',
    },
    home: {
      label: '版本',
      headline: '為下一位繪者留下實用的參考資料。',
      lead: '為美術作品命名，註明創作者並連結遊戲使用的版本。',
      more: '若後續版本改變格線，請在該版記下新尺寸，並保留原先的來源。',
    },
    rules: {
      text: '預覽有助於辨認美術作品。',
      more: '檔案另有使用條款。',
      note: '請核對檔案本身的來源。圖庫預覽可能適用不同條款。',
    },
    closing: '比較美術作品和手上的檔案。',
  },
};

export default {
  id: 'games',
  base: '/games/',
  name: '遊戲',
  theme: { kind: 'games' },
  next: 'software',
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '依發行版本和平台找遊戲',
        description:
          '試用虛構冒險遊戲的發行版本表。比對語言和平台，再核對該版本的內容。',
      },
    },
    {
      slug: 'releases',
      label: '發行版本',
      meta: {
        title: '選擇你能遊玩的遊戲版本',
        description:
          '尋找修補程式前，先在同一發行版本核對地區、平台、語言和收錄章節。',
      },
    },
    {
      slug: 'store',
      label: '附加內容',
      meta: {
        title: '核對遊戲同捆包內容',
        description:
          '看看遊戲本體附帶什麼、擴充包是否需要其他套件，以及語言包需要哪個版本。',
      },
    },
    {
      slug: 'library',
      label: '遊戲庫',
      meta: {
        title: '找對遊戲副本',
        description:
          '區分收藏庫的購買紀錄，以及啟動器裡的本機安裝、存檔與模組。',
      },
    },
    {
      slug: 'reviews',
      label: '評論',
      meta: {
        title: '評論你玩過的版本',
        description:
          '註明評論所依據的平台和版本，方便其他玩家確認變更是否影響自己。',
      },
    },
    {
      slug: 'guides',
      label: '攻略',
      meta: {
        title: '為特定遊戲版本撰寫攻略',
        description:
          '給提示或提議更正前，先確認場景、發行版本與選用內容。',
      },
    },
    {
      slug: 'creators',
      label: '創作者',
      meta: {
        title: '為遊戲美術署名',
        description:
          '從場景追查精靈圖的創作者、檔案版本和來源。',
      },
    },
  ],
  strings,
} satisfies MiniSite<GamesStrings>;
