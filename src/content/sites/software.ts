// REZICS development examples follow rezics-next/docs/products/knowledge/analytics.md and docs/products/creation/distribution.md.
import type { Item, KindId, MiniSite } from '../schema';

export type StateId = 'compatible' | 'incompatible' | 'unknown' | 'stale' | 'unavailable';
/** One compatibility observation: a state, and the date of the adopted measurement where there is one. */
export type Cell = readonly [StateId, string?];
/** A section's opening: the eyebrow, the serif heading and its lead text. */
export interface Head {
  label: string;
  headline: string;
  lead?: string;
}
/** A still-life picture in public/images/sites/software/ (`<name>-<width>.avif|webp`). */
export interface Picture {
  name: string;
  alt: string;
}

export interface SoftwareStrings {
  common: { nextPage: string; nextSite: string; sample: string; go: string };
  pictures: Record<'hero' | 'versions' | 'holes' | 'slit' | 'tabs', Picture>;
  states: Record<StateId, string>;
  channels: { stable: string; beta: string };
  sample: {
    program: string;
    /** Newest first. */
    releases: { version: string; channel: 'stable' | 'beta'; date: string; platforms: string; note?: string }[];
    environments: { name: string; short: string }[];
    /** Rows follow `environments`, columns follow `releases`. */
    cells: Cell[][];
  };
  landing: {
    hero: { label: string; headline: string; lede: string };
    pages: Head & { lines: Record<string, string> };
    compatibility: Head & { link: string };
    statement: { text: string; sub: string };
    program: Head & { items: Item[] };
    neighbours: Head & { link: string; tiles: { kind: KindId; line: string }[] };
    closing: string;
  };
  catalogue: {
    hero: { headline: string; lede: string };
    releases: Head;
    list: { caption: string; columns: [string, string, string, string]; points: Item[] };
    statement: { text: string; sub: string };
    identity: Head & { rows: Item[] };
    browse: Head & { points: Item[] };
    closing: string;
  };
  compatibility: {
    hero: { headline: string; lede: string };
    anatomy: Head & { rows: Item[] };
    states: Head & { body: Record<StateId, string>; caption: string; corner: string };
    conditions: Head & { example: string; candidates: Item[]; result: string };
    statement: { text: string; sub: string; note: string };
    closing: string;
  };
  reviews: {
    hero: { headline: string; lede: string };
    rules: Head & { facts: Item[] };
    anatomy: Head & { points: Item[] };
    statement: { text: string; sub: string };
    picks: Head & { rows: Item[] };
    closing: string;
  };
  updates: {
    hero: { headline: string; lede: string };
    levels: Head & { rows: Item[] };
    targets: Head & { rows: Item[] };
    changelog: Head & { more: string; caption: string; start: string };
    statement: { text: string; sub: string };
    closing: string;
  };
  publishing: {
    hero: { headline: string; lede: string };
    record: Head & { caption: string; fields: Item[] };
    steps: Head & { steps: Item[]; note: string };
    licence: Head & { points: Item[] };
    lock: Head & { points: Item[] };
    statement: { text: string; sub: string; note: string };
    maintenance: Head & { rows: Item[] };
    closing: string;
  };
  connections: {
    hero: { headline: string; lede: string };
    relations: Head & { rows: Item[] };
    kinds: Head & { rows: { kind: KindId; line: string; body: string }[] };
    people: Head;
    statement: { text: string; sub: string };
    closing: string;
  };
}

const site = {
  id: 'software',
  base: '/software/',
  name: '軟體',
  theme: { kind: 'software' },
  next: 'visual-novels',
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '比較軟體發行版本',
        description:
          '對照裝置核對版本，查看功能的佐證資料，分辨應用程式和電腦上安裝的副本。',
      },
    },
    {
      slug: 'catalogue',
      label: '發行版本',
      meta: {
        title: '選擇合適的軟體發行版本',
        description:
          '比較虛構編輯器五個版本的版本資訊、日期與平台。了解哪些資料屬於應用程式。',
      },
    },
    {
      slug: 'compatibility',
      label: '相容性',
      meta: {
        title: '在使用的裝置上確認相容性',
        description:
          '透過實例了解為何測試版運作成功，穩定版卻可能仍待確認。',
      },
    },
    {
      slug: 'reviews',
      label: '評價',
      meta: {
        title: '撰寫註明軟體版本的評論',
        description:
          '描述發布工作、試用版本、環境和其他讀者可以重現的部分。',
      },
    },
    {
      slug: 'updates',
      label: '變更',
      meta: {
        title: '更新前先讀版本資訊',
        description:
          '追查已安裝的編輯器與預定升級版本之間的變更。切換前先檢查是否缺少外掛程式。',
      },
    },
    {
      slug: 'publishing',
      label: '套件',
      meta: {
        title: '規劃套件更新',
        description:
          '核對相依項目和授權依據，用專案快照保留選擇，再比較下一個發行版本。',
      },
    },
    {
      slug: 'connections',
      label: '關聯',
      meta: {
        title: '追查軟體相依性',
        description:
          '從翻譯包找到所需版本，分辨隨附內容、必要軟體和選用工具。',
      },
    },
  ],
  strings: {
    common: { nextPage: '下一頁', nextSite: '下一個網站', sample: 'Proofroom 為虛構軟體。逐一選取系統，比較相同的三個版本。日期代表測試人員開啟範例章節的時間。', go: '比較發行版本' },
    pictures: {
      hero: { name: 'hero', alt: '深青色的紙片一張疊著一張依序錯開，像扇子一樣展開，最上面一張是淡藍色。' },
      versions: { name: 'versions', alt: '三個深青色的紙封依序排開，各用一條灰藍色紙帶束住。' },
      holes: { name: 'holes', alt: '一張深青色的紙上打著整齊的圓孔，有幾個位置沒有打穿。' },
      slit: { name: 'slit', alt: '一張深青色的紙片，穿過灰藍色紙上的一道切口。' },
      tabs: { name: 'tabs', alt: '深青色的紙片用兩條紙扣，分別連起一張芥黃色紙與一張淺綠色紙。' },
    },
    states: { compatible: '相容', incompatible: '不相容', unknown: '未知', stale: '過時', unavailable: '無法取得' },
    channels: { stable: '穩定版', beta: '測試版' },
    sample: {
      program: 'Proofroom',
      releases: [
        { version: '4.1', channel: 'beta', date: '2026-10-06', platforms: '系統 A · 系統 B · 系統 C', note: '新增分割檢視，方便對照譯文與原文。' },
        { version: '4.0', channel: 'stable', date: '2026-08-25', platforms: '系統 A · 系統 B · 系統 C', note: '新增專案工作區，停止支援舊版註解外掛格式。' },
        { version: '3.2', channel: 'stable', date: '2026-03-17', platforms: '系統 A · 系統 B · 系統 C', note: '新增行動版，改善長章節內的搜尋功能。' },
        { version: '3.1', channel: 'stable', date: '2025-11-04', platforms: '系統 A · 系統 B' },
        { version: '3.0', channel: 'stable', date: '2025-06-10', platforms: '系統 A · 系統 B' },
      ],
      environments: [
        { name: '系統 A · 64 位元', short: 'A 64' },
        { name: '系統 A · 32 位元', short: 'A 32' },
        { name: '系統 B · 64 位元', short: 'B 64' },
        { name: '系統 C · 行動裝置', short: 'C 行動' },
      ],
      // Columns follow `releases` (4.1, 4.0, 3.2, 3.1, 3.0).
      cells: [
        [['unknown'], ['compatible', '2026-08-29'], ['compatible', '2026-03-20'], ['compatible', '2025-11-09'], ['compatible', '2025-06-14']],
        [['unavailable'], ['unavailable'], ['incompatible', '2026-03-22'], ['compatible', '2025-11-10'], ['stale', '2025-06-15']],
        [['compatible', '2026-10-09'], ['unknown'], ['compatible', '2026-03-20'], ['compatible', '2025-11-12'], ['unknown']],
        [['unknown'], ['compatible', '2026-09-02'], ['stale', '2026-03-25'], ['unavailable'], ['unavailable']],
      ],
    },

    landing: {
      hero: {
        label: '軟體',
        headline: '為專案選擇版本。',
        lede: '翻譯團隊需要適用於 64 位元系統 A 和系統 B 的穩定版編輯器。最近三版只有一版有兩個系統的測試結果。探索開發中的軟體比較功能。',
      },
      pages: {
        label: '發行版本指南',
        headline: '確認升級會有哪些變動',
        lines: {
          catalogue: '選擇應用程式或特定版本',
          compatibility: '閱讀附日期的測試結果',
          reviews: '描述試過的工作',
          updates: '查看 3.2 之後的變更',
          publishing: '檢閱相依性計畫',
          connections: '從套件追查所需軟體',
        },
      },
      compatibility: {
        label: '相容性',
        headline: '一次測試只能回答部分問題',
        lead: '三個版本中，只有 3.2 是在兩個 64 位元系統都測試成功的穩定版。團隊可以繼續使用，同時安排人員在系統 B 測試 4.0。註解外掛仍需另行測試。',
        link: '閱讀測試紀錄',
      },
      statement: {
        text: '沒有結果，問題就還沒答案。',
        sub: '需要另一次測試才能確認。',
      },
      program: {
        label: '比較條目',
        headline: '並排檢閱證據',
        items: [
          { title: '先選兩個條目', body: '在「比較」兩側分別輸入名稱，或貼上公開條目連結或 ID。選定前先核對發行者與版本。' },
          { title: '選擇適合的層級', body: '要比較授權與服務，請選應用程式。要比較版本號、元件與版本資訊，請選確切的發行版本。' },
          { title: '設定需求', body: '在關注的欄位選擇「比較值」，或選取一個需要的值。無關的欄位維持「略過」。' },
          { title: '閱讀來源', body: '選擇「顯示來源」，再選「為何採用這個值」。商店頁面可以列出平台。請在確切版本的文件裡查找功能。' },
          { title: '分享問題', body: '「複製連結」會保留順序、檢視方式與需求。每次造訪都會查詢當前公開紀錄，同事可能看到較新的答案。' },
          { title: '保留查閱結果', body: '匯出文字，保留檢閱過的值。檔案中的來源連結仍可能變動或失效。' },
        ],
      },
      neighbours: {
        label: '關聯工具',
        headline: '從兩端追查相依性',
        lead: '從擴充功能查找所需程式，或從程式確認升級後哪些擴充功能可能失效。',
        link: '追查相依性',
        tiles: [
          { kind: 'games', line: '比對模組與遊戲版本' },
          { kind: 'mcp', line: '確認助理可用的工具' },
          { kind: 'skills', line: '閱讀任務指南' },
          { kind: 'apis', line: '比較 API 版本' },
        ],
      },
      closing: '把比較結果帶回專案。',
    },

    catalogue: {
      hero: {
        headline: '根據內容選版本。',
        lede: '翻譯團隊需要註解外掛和行動裝置支援。只看版本號，無法確認是否兩者兼有。',
      },
      releases: {
        label: '發行歷程',
        headline: '一款編輯器的五個版本',
        lead: '虛構編輯器 Proofroom 在 3.2 加入行動裝置支援。4.0 有較新的工作區，卻停止支援團隊的外掛格式。彙整資料前請先橫向看完同一列。',
      },
      list: {
        caption: '這張表以虛構軟體 Proofroom 為例，列出各版發行公告提及的平台。',
        columns: ['版本', '發行管道', '日期', '平台'],
        points: [
          { title: '發行管道', body: '團隊需要穩定版。4.1 測試版能展示的功能，穩定版可能仍未提供。' },
          { title: '版本', body: '團隊用過 3.2。從這裡往新版讀變更說明，別漏掉停止支援的項目。' },
          { title: '平台', body: '每列都有系統 A。選擇特定組建前，請核對處理器架構與測試工作。' },
        ],
      },
      statement: {
        text: '發行者列出了平台。',
        sub: '團隊仍需試用自己的外掛。',
      },
      identity: {
        label: '識別資料',
        headline: '判斷該開啟哪個條目',
        rows: [
          { title: '應用程式', body: '先在 Proofroom 查看專案名稱、開發者和授權條款。其他登錄庫中相似的名稱需要另找證據。' },
          {
            title: '發行版本',
            body: '開啟 3.2 查看第一個行動版和可用檔案。另一個組建包含的元件可能不同。',
          },
          { title: '個人副本', body: '在收藏庫記錄已擁有或想取得的版本。僅憑已儲存的條目，無法知道今天安裝了哪些檔案。' },
          { title: '安裝項目', body: '啟動器可管理這台電腦上已安裝且受支援的軟體。兩個工作資料夾可以指向同一個目錄條目。' },
        ],
      },
      browse: {
        label: '需求',
        headline: '在「比較」核對兩個版本',
        lead: '使用 3.2 和 4.0 的確切發行版本連結。選擇「需求」，再選取可能影響團隊工作的欄位。',
        points: [
          { title: '比較元件', body: '並排核對元件清單和版本標籤。若外掛另行發行，請核對它自己的需求。' },
          { title: '閱讀雙方說明', body: '使用「兩個條目」查看共通資料。選擇「不同的值」聚焦變更。一側顯示的欄位可能未記錄在另一側。' },
          { title: '確認決定', body: '閱讀每項說法所依據的版本資訊。移轉團隊工作前，先單獨測試外掛。' },
        ],
      },
      closing: '尋找確切版本的證據。',
    },

    compatibility: {
      hero: {
        headline: '核對實際使用的系統。',
        lede: '發行頁列出系統 A，同事也回報啟動成功。採信前，先確認對方是否在相同處理器上試用同一組建。',
      },
      anatomy: {
        label: '一筆實測',
        headline: '描述別人能重現的結果',
        lead: '在這個範例中，測試人員在系統 A 啟動虛構的 Proofroom 編輯器，開啟範例章節。下列每個結果都只涵蓋這項工作。',
        rows: [
          { title: '工作', body: '開啟提供的章節，確認編輯器顯示第一段文字。' },
          { title: '方法', body: '使用全新的設定檔。開啟同一份文件，重試前記下所有警告。' },
          { title: '環境', body: '記錄系統版本、處理器和相關設定。64 位元版成功，32 位元版仍未測試。' },
          { title: '檔案', body: '記下版本與安裝程式來源。若有提供檢查碼，其他測試人員就能核對使用的檔案內容。' },
          { title: '日期', body: '作業系統更新可能改變結果。除了發行日期，也要列出測試日期。' },
          { title: '限制', body: '測試人員從未開啟註解外掛。承諾可用之前，先另行測試。' },
        ],
      },
      states: {
        label: '測試紀錄',
        headline: '看懂表格裡的空白',
        lead: '先看系統 B 那一列。最新版有成功的結果，旁邊的穩定版在範例中卻沒有結果。',
        body: {
          compatible: '在所示日期，編輯器曾在該環境開啟範例章節。',
          incompatible: '測試人員能用這個版本和設定重現失敗情況。',
          unknown: '範例中沒有這個組合的結果。',
          stale: '這次測試後系統已有變動。採信舊結果前請重新核對。',
          unavailable: '範例未提供這個組合的組建。',
        },
        caption: '在 Proofroom 這個虛構範例中，日期代表測試章節的時間，與發布日期無關。',
        corner: '環境',
      },
      conditions: {
        label: '選擇版本',
        headline: '所有需求都要由同一版本滿足',
        lead: '團隊需要 4.0 或更新的穩定版，且在 64 位元系統 B 上有成功的結果。',
        example: '兩個候選版本進入最後檢查。',
        candidates: [
          { title: '4.1 測試版', body: '在系統 B 成功開啟章節。這一版仍是測試版。' },
          { title: '4.0 穩定版', body: '這是穩定版。在系統 A 測試成功，仍無法回答系統 B 的問題。' },
        ],
        result: '兩個候選版本都未滿足全部三項需求。請在系統 B 測試 4.0，若團隊能延後升級，也可繼續使用 3.2。',
      },
      statement: {
        text: '資料缺漏可能改變你的選擇，',
        sub: '但不足以證明軟體執行失敗。',
        note: '保留決策依據。若團隊日後測試 4.0，請將結果與原始需求比對。',
      },
      closing: '比較發行資料，追查來源。',
    },

    reviews: {
      hero: {
        headline: '評論用過的版本。',
        lede: '要為長篇翻譯挑選編輯器的人，會想知道你用哪一版開啟原稿，以及註解是否保留下來。',
      },
      rules: {
        label: '目標',
        headline: '把評論放在能幫到人的地方',
        facts: [
          { title: '應用程式', body: '若已關注專案多年，可以討論編輯器整體表現。請指明實際試過的版本。' },
          { title: '單一版本', body: '回報 3.2 的行動版體驗時，請選擇 3.2。即使 4.0 問世，該版的評分仍可能有用。' },
          { title: '特定讀者', body: '社團可能根據譯者需求評價工具。與更廣泛的評分比較前，先核對問題和對象。' },
        ],
      },
      anatomy: {
        label: '範例',
        headline: '其他譯者用得上的評論',
        lead: '假設評論者用練習章節測試虛構的 Proofroom 編輯器。',
        points: [
          { title: '設定', body: '「我在 64 位元系統 A 電腦上開啟 Proofroom 3.2，並啟用舊版註解外掛。」' },
          { title: '工作', body: '「我在兩個段落加上註解，關閉章節後再開啟。兩則註解仍指向正確的行。」' },
          { title: '評價', body: '「這樣就夠我們在桌機上審稿了。若要在火車上用，我還是會先試試行動版。」' },
        ],
      },
      statement: {
        text: '這個結果只涵蓋桌機上的兩則註解。',
        sub: '行動版的問題仍待確認。',
      },
      picks: {
        label: '閱讀評論',
        headline: '判斷是否適用於你的工作',
        rows: [
          { title: '哪個發行版本', body: '查找確切版本、發行管道和平台。' },
          { title: '哪項工作', body: '成功啟動無法說明註解是否順利儲存。' },
          { title: '哪一項比較', body: '4.0 的評論可能描述從 3.2 升級後的變更。請確認評論者在哪個部分試過兩次。' },
          { title: '哪個問題', body: '易用性分數與計時結果回答的是不同問題。' },
          { title: '哪些讀者', body: '若有資料，請查看評分群體與評分數量。平均分數隱藏時，無法推斷沒有人投票。' },
        ],
      },
      closing: '衡量評論前先選擇發行版本。',
    },

    updates: {
      hero: {
        headline: '從已安裝版本往新版讀。',
        lede: '新版可能在同次更新中新增一項功能，又移除另一項。追查團隊正在使用的註解外掛有何變化。',
      },
      levels: {
        label: '升級計畫',
        headline: '比較 3.2 和 4.0',
        lead: '用虛構的 Proofroom 編輯器演練一次。團隊想用專案工作區，卻仰賴專為 3.2 打造的外掛。',
        rows: [
          { title: '確認安裝項目', body: '核對應用程式顯示的版本。商店頁面可能已在介紹下一版。' },
          { title: '找出變更', body: '閱讀 4.0 關於外掛格式的說明。新工作區聽來很實用，還得看看這版移除了什麼。' },
          { title: '核對相依項目', body: '找出外掛本身的版本資訊。尋找支援新格式又保留現有註解的版本。' },
          { title: '選擇測試', body: '用預定組合開啟範例章節的副本。移轉專案前，核對註解和所在位置。' },
        ],
      },
      targets: {
        label: '佐證資料',
        headline: '分開記錄這些日期',
        rows: [
          { title: '公告', body: '預定更新讓團隊知道何時開始檢查。' },
          { title: '發行版本', body: '發行者說明各平台實際推出的內容。' },
          { title: '測試', body: '團隊成員可以確認特定外掛在測試機器上載入成功。' },
          { title: '安裝項目', body: '每位成員自行選擇何時更新自己的副本。兩人可能用不同版本工作。' },
        ],
      },
      changelog: {
        label: '更新說明',
        headline: '閱讀編輯器本身的歷程',
        lead: '從 3.2 開始往上讀。4.0 的說明解釋了團隊為何需要另外檢查外掛。',
        more: '測試版加入分割檢視。這裡未提到恢復支援外掛格式。',
        caption: '虛構編輯器 Proofroom 的版本資訊範例。',
        start: '已安裝的版本',
      },
      statement: {
        text: '分割檢視可以等等。',
        sub: '團隊需要保留註解。',
      },
      closing: '用相同需求核對下一版。',
    },

    publishing: {
      hero: {
        headline: '規劃套件更新。',
        lede: '翻譯團隊想替換註解外掛。在任何人變更安裝之前，相依性計畫可以列出新套件需要的編輯器版本。',
      },
      record: {
        label: '套件範例',
        headline: '核對預定替代方案',
        lead: '假設 Proofroom 4.0 需要新的外掛格式。維護者提供名為 Margins 的替代品。請一併閱讀需求和發行者提供的檔案詳情。',
        caption: '範例中的軟體、套件、檔案和條款皆為虛構。',
        fields: [
          { title: '套件', body: 'Margins' },
          { title: '發行版本', body: '2.1' },
          { title: '用途', body: '為譯文加入段落註解' },
          { title: '主程式需求', body: 'Proofroom 4.0' },
          { title: '已包含', body: '註解面板和範例章節' },
          { title: '選用', body: '第二本字典' },
          { title: '發行者提供的證據', body: '2.1 的版本資訊和檔案清單' },
          { title: '缺少的證據', body: '字典的檢查碼' },
          { title: '待解問題', body: '外掛能重新開啟用舊格式寫的筆記嗎？' },
        ],
      },
      steps: {
        label: '相依性計畫',
        headline: '下載前檢閱選取內容',
        steps: [
          { title: '開啟套件', body: '在目錄查看所選的發行版本。分清楚隨附內容和還要取得的項目。' },
          { title: '解析相依性', body: '在「相依性計畫」比較可用版本與現有軟體。請自行確認已安裝版本。' },
          { title: '決定附加項目', body: '選取選用元件。若專案有需要，請鎖定確切版本。只有想考慮替代品時才允許其他選項。' },
          {
            title: '再次解析',
            body: '檢視衝突、缺少的相依項目和略過的元件。「儲存版本鎖定」會保留選定的套件與發行版本 ID。',
          },
          { title: '儲存快照', body: '若有「檔案與授權」，請先檢閱。下載專案快照，一併保留選取內容與現有的檔案及授權依據。' },
        ],
        note: '規劃功能仍在開發中，不會變更安裝項目。首個公開版本不含付費發行。',
      },
      licence: {
        label: '檔案與授權',
        headline: '為每個元件保留對應條款',
        lead: '即使外掛包含字典連結，字典仍可能有自己的發行者與條款。',
        points: [
          { title: '閱讀各項授權', body: '核對確切版本、範圍和來源。決定如何發行專案前，先記下缺漏。' },
          { title: '檢閱署名', body: '在已解析相依性的專案中選擇「檢閱署名」。逐行對照原始來源，只納入已檢閱的署名。' },
          { title: '集中保存檔案', body: '將署名表與專案快照一併儲存。即使檔案都相符，條款變動也可能需要重新檢閱。' },
        ],
      },
      lock: {
        label: '專案歷程',
        headline: '比較下一份提案',
        lead: '在相同的目錄環境下，從同一個套件或它的另一個版本開啟先前的專案。',
        points: [
          { title: '選擇先前的快照', body: '使用原始 JSON 檔。檔案會留在你的裝置上。' },
          { title: '確認本機版本', body: '快照保留了執行環境的版本需求範圍。請核對電腦目前實際安裝的版本。' },
          { title: '解析新選項的相依性', body: '若新執行環境與編輯器衝突，請保留先前的紀錄，再決定要改什麼。' },
          { title: '檢視有變動的檔案', body: '若有檢查碼，請加以比對。僅憑相同檔名和大小，無法確認檔案相同。' },
        ],
      },
      statement: {
        text: '儲存的計畫記錄了選擇。',
        sub: '機器上仍可能執行著昨天的組建。',
        note: '檢閱提案後，先用章節副本測試新外掛，再變更團隊的安裝項目。',
      },
      maintenance: {
        label: '維護',
        headline: '為下次更新留下實用的證據',
        rows: [
          { title: '版本', body: '分別發布套件和主程式的變更說明。' },
          { title: '相依項目', body: '註明哪些元件一併發行、哪些必要、哪些選用。' },
          { title: '檔案', body: '列出確切檔名，盡可能附上檢查碼，並標明鏡像站。' },
          { title: '製作人員', body: '在每項授權旁保留創作者、發行版本與來源。發布署名前補齊缺漏資料。' },
        ],
      },
      closing: '檢閱完整套件計畫。',
    },

    connections: {
      hero: {
        headline: '從翻譯包追查主程式。',
        lede: '編號 3.1 的翻譯包可能需要遊戲版本 1.0。要判斷是否適用，先找到確切的遊戲版本。',
      },
      relations: {
        label: '需求',
        headline: '從平台和語言開始',
        lead: '在遊戲的「發行版本」查看是否內含翻譯。若沒看到，請保留平台選項，顯示所有語言，檢視該版本列出的套件。',
        rows: [
          { title: '必要軟體', body: '翻譯可能需要特定遊戲版本和載入器。從翻譯包的需求追查這兩項。' },
          { title: '隨附檔案', body: '若翻譯包已內含字型，再散布前請確認創作者與條款。' },
          { title: '選用項目', body: '字典可能對讀者有幫助，啟動遊戲卻未必需要它。' },
          { title: '衝突', body: '兩個修補程式可能替換同一檔案。請核對該組合和版本的佐證資料。' },
          { title: '替代方案', body: '新版遊戲可能已內含該語言。加入獨立翻譯前先核對內容。' },
        ],
      },
      kinds: {
        label: '遊戲之外',
        headline: '了解各項工具的作用',
        rows: [
          {
            kind: 'games',
            line: '尋找相符的遊戲',
            body: '核對版本、平台與內含語言。修補程式可以有自己的發行編號。',
          },
          {
            kind: 'mcp',
            line: '檢視可用工具',
            body: '若主程式提供對應工具，助理就能透過主程式檢視目錄條目。',
          },
          { kind: 'skills', line: '閱讀任務指南', body: '指示可以說明該查哪個版本，以及缺少證據時該在哪裡停下。' },
          { kind: 'apis', line: '檢視合約', body: '用戶端和它呼叫的 API 可以各有發行歷程。切換版本前請一併核對。' },
        ],
      },
      people: {
        label: '製作名單',
        headline: '找出翻譯背後的人',
        lead: '譯者可能參與多款遊戲和一部小說。認定兩個名字屬於同一人前，先追查署名並核對來源。',
      },
      statement: {
        text: '同一位譯者能串起兩部作品。',
        sub: '修補程式仍對應特定版本。',
      },
      closing: '下次從確切版本開始核對。',
    },
  },
} satisfies MiniSite<SoftwareStrings>;

export default site;
