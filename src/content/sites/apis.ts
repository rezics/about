// REZICS development examples follow rezics-next/apps/web/public/agents/skills/rezics-api/ and packages/client/README.md.
import type { MiniSite, PartId } from '../schema';


/** A row of a facts list: title on the left, text on the right. */
export interface ApisRow {
  title: string;
  body: string;
}
/** An invented example shown as a flat tile: name, a note at the top, one line. */
export interface ApisTile {
  name: string;
  rel?: string;
  line: string;
}
/** A page's first screen: one sentence and one short paragraph. */
export interface ApisHero {
  headline: string;
  lede: string;
}
/** A section head: the eyebrow label, the h2 and an optional lead paragraph. */
export interface ApisSection {
  eyebrow: string;
  headline: string;
  lead?: string;
}
/** A large statement: the first half in ink, the second in muted ink, an optional note. */
export interface ApisStatement {
  lead: string;
  rest: string;
  note?: string;
}

export interface ApisStrings {
  /** Prefix of every caption under an invented example. */
  example: string;
  /** The row of further pages at the foot of every inner page. */
  next: { label: string; aria: string };
  /** The sentence under every page's closing statement. */
  closingBody: string;
  /** Text alternatives of the five photographs. */
  pictures: { hero: string; request: string; versions: string; specs: string; connections: string };
  home: {
    hero: ApisHero;
    pages: ApisSection & { rows: Record<string, string> };
    directory: ApisSection & { link: string };
    statement: ApisStatement;
    parts: ApisSection & { notes: Partial<Record<PartId, string>> };
    connections: ApisSection & { link: string };
    closing: string;
  };
  directory: {
    hero: ApisHero;
    facets: ApisSection & { rows: ApisRow[] };
    complete: ApisStatement;
    identity: ApisSection & { rows: ApisRow[] };
    views: ApisSection & { tiles: ApisTile[]; caption: string };
    closing: string;
  };
  versions: {
    hero: ApisHero;
    closed: ApisStatement;
    sequence: ApisSection & { tiles: ApisTile[]; caption: string };
    events: ApisSection & { rows: ApisRow[] };
    follow: ApisSection & { rows: ApisRow[]; footnote: string };
    closing: string;
  };
  specs: {
    hero: ApisHero;
    facts: ApisSection & { rows: ApisRow[] };
    measure: ApisStatement;
    fields: ApisSection & { rows: ApisRow[]; footnote: string };
    absent: ApisSection;
    closing: string;
  };
  connections: {
    hero: ApisHero;
    relations: ApisSection & { rows: ApisRow[] };
    both: ApisStatement;
    provider: ApisSection & { more: string };
    neighbours: ApisSection & {
      lines: { mcp: string; skills: string; software: string };
      developers: { name: string; line: string };
    };
    closing: string;
  };
  community: {
    hero: ApisHero;
    rating: ApisSection & { rows: ApisRow[] };
    discussion: ApisStatement;
    lists: ApisSection & { tiles: (ApisTile & { kind: 'apis' | 'software' | 'mcp' | 'skills' })[]; caption: string };
    zone: ApisSection & { link: string };
    closing: string;
  };
  publishing: {
    hero: ApisHero;
    path: ApisSection & { rows: ApisRow[] };
    proposal: ApisSection & { rows: ApisRow[] };
    paid: ApisStatement;
    provider: ApisSection & { more: string };
    closing: string;
  };
}

export default {
  id: 'apis',
  base: '/apis/',
  name: 'API',
  theme: { kind: 'apis' },
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '升級前核對 API 版本',
        description:
          '了解驗證方式變更如何影響時刻表應用程式，再追查 REZICS Kernel 的實際操作。',
      },
    },
    {
      slug: 'directory',
      label: '探索',
      meta: {
        title: '尋找 API 操作',
        description:
          '檢視已安裝 REZICS 的 subject.get 合約。核對請求的檢視者、版本與所依據的文件。',
      },
    },
    {
      slug: 'versions',
      label: '版本',
      meta: {
        title: '比較 API 版本和發行依據',
        description:
          '虛構的時刻表服務變更了存取需求。判斷車站看板還能使用哪個版本。',
      },
    },
    {
      slug: 'specs',
      label: '規格',
      meta: {
        title: '閱讀 API 需求和量測結果',
        description:
          '核對操作的方法、路徑、存取權和回應。了解計時結果能說明單一執行個體的哪些情況。',
      },
    },
    {
      slug: 'connections',
      label: '周邊',
      meta: {
        title: '從用戶端到服務追查 API',
        description:
          '循著代理程式指南、本機 MCP 主程式、具型別的用戶端與 Kernel 追查 Subject 查詢。',
      },
    },
    {
      slug: 'community',
      label: '社群',
      meta: {
        title: '撰寫 API 整合說明',
        description:
          '討論特定版本、檢閱文件，列出車站看板的相依項目。',
      },
    },
    {
      slug: 'publishing',
      label: '更正',
      meta: {
        title: '根據證據更正 API 範例',
        description:
          '確認受影響的版本，引用支持變更的規格。另行記錄執行時觀察到的現象。',
      },
    },
  ],
  strings: {
    example: '範例 · ',
    next: { label: '接著看', aria: '其他 API 指南' },
    closingBody: 'REZICS 目前優先開發書籍和站內連載小說的功能。首版將先提供讀者與作者使用的工具，日後再開放通用合作夥伴 API。',
    pictures: {
      hero: '暖白紙面上，幾張淺藍色的紙交疊，邊上打著一排排整齊的圓孔，底下露出一張深藍色的紙。',
      request: '五張淺藍色的紙片像閘門一樣立成一排，一條深灰藍的紙帶依序穿過每一張紙上的切口。',
      versions: '六張淺藍色的卡紙依序錯開排成扇形，顏色由淡漸深，頂端的圓孔一張接一張對齊。',
      specs: '三張淺藍色厚紙交疊，角落各有一圈空白的方形壓紋，底下露出深灰藍紙面。',
      connections: '一張淺藍色的紙中央打著一排圓孔，土黃、淺綠與深青三條紙帶從邊緣伸來，各自穿進一個孔。',
    },
    home: {
      hero: {
        headline: '核對應用程式呼叫的版本。',
        lede: '車站看板不用金鑰就能讀取發車資訊。下一版 API 則要求金鑰。跟著這個虛構升級案例，看看如何檢視 REZICS 開發版 API。',
      },
      pages: {
        eyebrow: '整合指南',
        headline: '從程式碼追查請求依據',
        rows: {
          directory: '在已安裝的合約中尋找操作',
          versions: '比較版本',
          specs: '閱讀存取需求',
          connections: '追查 Subject 查詢',
          community: '向團隊解釋結果',
          publishing: '更正過時範例',
        },
      },
      directory: {
        eyebrow: 'REZICS Kernel',
        headline: '只查詢單一操作，不執行',
        lead: '在設定完成的執行個體上，從目前檢視者的 OpenAPI 索引開始。找到 subject.get 並檢視定義。即使操作已列出，用戶端使用時仍會核對存取權。',
        link: '尋找 Subject 操作',
      },
      statement: {
        lead: '第二版仍為車站提供服務。',
        rest: '第三版需要看板沒有的金鑰。',
      },
      parts: {
        eyebrow: '發行版本檢閱',
        headline: '切換前的檢查事項',
        lead: '在時刻表範例中，車站團隊要判斷現有看板能否繼續讀取發車資訊。提供者文件裡一個小變更就會影響整個專案。',
        notes: {
          identity: '核對新文件描述的提供者和時刻表服務是否相同。',
          editions: '並列現有的 v2 呼叫和預定的 v3 呼叫。記下看板目前使用的版本。',
          specs: '比較發車資訊操作的驗證方式。新版需要 API 金鑰。',
          credits: '運輸主管機關發布規格，另一支團隊維護看板軟體。',
          ratings: '文件品質評分無法證明舊用戶端是否可用。',
          discussion: '詢問其他車站如何切換時，請附上確切版本。',
          follow: '決定沿用 v2 前，請查看提供者公告是否列出停用日期。',
          lists: '一併列出看板、用戶端程式庫與 API 版本，方便下一位維護者重做檢查。',
        },
      },
      connections: {
        eyebrow: '周邊',
        headline: '追查實際請求',
        lead: '助理可依指南選擇工具。本機 REZICS 主程式提供工具，用戶端傳送請求，Kernel 決定讀者能看到什麼。',
        link: '追查查詢',
      },
      closing: '選擇足以滿足專案需求的最小整合方式。',
    },
    directory: {
      hero: {
        headline: '查詢單一操作。',
        lede: '你有 REZICS 版本 ID，想找到對應目錄紀錄。請從目前使用的執行個體合約開始，它可能與存放庫範例不同。',
      },
      facets: {
        eyebrow: '探索',
        headline: '尋找 subject.get',
        lead: '這些讀取操作使用執行個體管理者提供的 Kernel 來源。首個公開版本不含通用合作夥伴 API。',
        rows: [
          { title: '從檢視者開始', body: '探索和最終讀取時使用相同的檢視者身分。團隊成員的存取權可能不同。' },
          { title: '讀取索引', body: 'GET /v1/openapi.json?view=index 列出該檢視者在這個執行個體能看到的操作。' },
          { title: '選擇 ID', body: '找到 subject.get。對照操作 ID 核對路徑和方法。' },
          { title: '請求定義', body: 'GET /v1/openapi.json?operationId=subject.get 將合約範圍縮小至這項操作。' },
          { title: '核對動作', body: '讀取 Subject 指定的動作為 subject:read。服務也會檢查目標的存取權。' },
          { title: '確認輸入', body: 'GET /v1/subjects/{id} 需要 Subject UUID。請用所選版本的 ID 替換大括號及其內容。' },
          { title: '檢視回應', body: '核對成功回應的結構與各種錯誤情況。應用程式需要處理無法取得版本的情況。' },
          { title: '記錄背景', body: '在發現旁記下執行個體版本和日期。共用筆記中請勿包含憑證與私人資料。' },
        ],
      },
      complete: {
        lead: '路徑集合為空有兩種可能。',
        rest: '操作可能未知，或目前檢視者無法使用。',
        note: '核對拼法和已安裝的修訂版。別只因名稱相似就改用無關的操作。',
      },
      identity: {
        eyebrow: '代理程式工具',
        headline: '請助理核對同一份定義',
        lead: '使用已連線的 REZICS 主程式時，先列出可用工具。以下步驟只讀取合約。',
        rows: [
          { title: 'rezics_capabilities', body: '尋找本次工作階段的 API 探索工具。指南可能描述主程式已停用的工具。' },
          { title: 'rezics_operations', body: '搜尋 subject 和 get，方法選 GET。若還有結果，請使用下一個位移量。' },
          { title: 'rezics_operation', body: '傳入確切的操作 ID。檢閱動作、公開範圍、回應碼與可用區段。' },
          { title: 'section', body: '需要細看時，請求 responses 區段。結果太大時，使用傳回的鍵縮小範圍。' },
        ],
      },
      views: {
        eyebrow: '決定',
        headline: '將四個答案放在一起',
        lead: '讀取版本前，記下從合約得知的資訊。四項都相符才使用已設定的用戶端。',
        tiles: [
          { name: '操作', line: 'subject.get' },
          { name: '方法', line: 'GET' },
          { name: '路徑', line: '/v1/subjects/{id}' },
          { name: '動作', line: 'subject:read' },
        ],
        caption: 'REZICS 開發合約的欄位。可用項目取決於目前的執行個體。',
      },
      closing: '核對合約後再選用戶端。',
    },
    versions: {
      hero: {
        headline: '時刻表升級改變了誰能讀取資料。',
        lede: '虛構車站透過時刻表 API 第二版顯示發車資訊。團隊正考慮存取需求不同的新版。',
      },
      closed: {
        lead: '舊看板仍在為旅客服務。',
        rest: '升級需要規劃如何滿足新需求。',
      },
      sequence: {
        eyebrow: '發行歷程',
        headline: '同一時刻表服務的四個版本',
        lead: '對照提供者公告閱讀版本資訊。看板發送匿名請求。這裡只有一個可用版本仍接受匿名請求。',
        tiles: [
          { name: 'v1', rel: '已撤回', line: '6 月 18 日停止匿名讀取。' },
          { name: 'v2', rel: '可用', line: '8 月 12 日的說明允許匿名讀取。' },
          { name: 'v3', rel: '可用', line: '10 月 1 日的規格要求金鑰。' },
          { name: 'v4', rel: '已宣布', line: '10 月 19 日的公告提議沿用相同規則。' },
        ],
        caption: '服務、版本、日期與存取規則皆為虛構。',
      },
      events: {
        eyebrow: '佐證資料',
        headline: '讓每個日期對應正確事件',
        lead: '團隊找到 v4 公告，想知道 v2 是否已關閉。請分開查找各事件的證據。',
        rows: [
          { title: '公告', body: '公告說明 v4 預定的變更。' },
          { title: '時程', body: '目標日期告訴團隊何時再次核對，無法證明版本已發布。' },
          { title: '取得方式', body: 'v3 的發行公告指出，該操作開放給符合新需求的用戶端。' },
          { title: '延期', body: '若提供者變更 v4 的日期，請保留兩份公告，方便其他維護者追查變更。' },
          { title: '撤回', body: 'v1 公告明確宣布終止服務。對 v2 下相同結論前，請查找同類公告。' },
        ],
      },
      follow: {
        eyebrow: '決定',
        headline: '規劃車站的下一步',
        lead: '團隊評估替代方案時，看板可以繼續使用 v2。範例中的提供者尚未公布該版的終止日期。',
        rows: [
          { title: '核對必要欄位', body: '確認新服務仍提供月台編號和預定發車時間。' },
          { title: '閱讀提供者的條款', body: '核對提供者接受的用戶端與資料的預定用途。' },
          { title: '檢視用戶端程式庫', body: '尋找支援預定 API 版本的發行版本。記下兩個版本號。' },
          { title: '試走完整流程', body: '先核對回應，再查看看板。即使請求成功，發車資訊仍可能顯示在錯誤的月台下。' },
        ],
        footnote: '將測試日期與決定一起保留。變更前重新核對提供者的公告。',
      },
      closing: '追查自己的用戶端使用的版本。',
    },
    specs: {
      hero: {
        headline: '閱讀單次呼叫的需求。',
        lede: '時刻表 API 讀取今日發車資訊和變更時刻表可能需要不同權限。比較回報前，先核對確切操作與版本。',
      },
      facts: {
        eyebrow: '規格',
        headline: '仔細閱讀提供者的文件',
        lead: '這個虛構範例的發車資訊操作從 v2 允許匿名讀取，改為 v3 必須提供 API 金鑰。',
        rows: [
          { title: '操作', body: '確認方法和路徑。成功查詢車站，無法判斷看板能否讀取發車資訊。' },
          { title: '存取權', body: '核對這項操作和版本的需求。避免從服務的公開網站推論所有情況。' },
          { title: '回應', body: '找到月台編號欄位和缺值規則。決定月台未知時看板應顯示什麼。' },
          { title: '來源', body: '每項說法都附上文件版本、發布日期和章節。後續測試只描述試過的設定。' },
        ],
      },
      measure: {
        lead: '提供者描述預期行為。',
        rest: '量測記錄實際情況。',
      },
      fields: {
        eyebrow: '量測',
        headline: '讓計時結果有參考價值',
        lead: '假設某站回報時間中位數為 180 毫秒。與第二站比較前，先釐清量測方式。',
        rows: [
          { title: '指標', body: '從送出請求到收到完整回應的時間。' },
          { title: '方法', body: '車站取 21 次成功請求的中位數，另行回報失敗情況。' },
          { title: '條件', body: '測試使用同一車站的有線網路、相同的 v2 請求和已暖機的快取。' },
          { title: '單位', body: '全程記錄毫秒。比較前先轉換以秒為單位的結果。' },
          { title: '時間', body: '保留日期和時段。早晨班次可能為提供者帶來不同負載。' },
        ],
        footnote: '這些數字只用來示範方法，未反映任何實際服務或 REZICS 的效能。',
      },
      absent: {
        eyebrow: '缺少的資料',
        headline: '明確標示未知值',
        lead: '缺少月台編號時，旅客得不到答案。零在另一座車站可能是真實的月台編號。選擇替代值前，先確認提供者如何表示各種情況。',
      },
      closing: '撰寫用戶端前，先讀確切的合約。',
    },
    connections: {
      hero: {
        headline: '透過四項工具追查一次查詢。',
        lede: '讀者想知道譯者參與了哪個版本。指南、主程式、用戶端與服務在回答時各有分工。',
      },
      relations: {
        eyebrow: 'REZICS 範例',
        headline: '從助理到目錄',
        lead: '以已連線且啟用 Subject 讀取的開發環境為例。從公開版本連結開始。',
        rows: [
          { title: '技能', body: 'Subjects 指南說明如何區分作品和版本，以及如何對照來源核對署名。' },
          {
            title: 'MCP 主程式',
            body: '本機主程式可在這次工作階段提供 subject_inspect。它接受確切的 Subject ID，能將讀取範圍限制為單一屬性。',
          },
          {
            title: '具型別的用戶端',
            body: '主程式透過已設定的 Kernel 用戶端發出請求。更新用戶端可能改變助理收到的欄位。',
          },
          { title: 'Kernel', body: '服務會在傳回紀錄前檢查存取權。助理應指出版本，引用能佐證的署名。' },
        ],
      },
      both: {
        lead: '工具可能已傳回標題，',
        rest: '署名卻仍待確認。',
      },
      provider: {
        eyebrow: '歸屬',
        headline: '向適當的對象回報缺漏',
        lead: '若找不到操作，請核對主程式的主題與執行個體的合約。若紀錄缺少署名，提議補登前先查找發行者的資料。',
        more: '分開記錄工具版本和條目的修訂版。軟體更新和編輯更正可能發生在不同日期。',
      },
      neighbours: {
        eyebrow: '下一步',
        headline: '檢視請求的各個環節',
        lines: {
          mcp: '核對工作階段的工具',
          skills: '閱讀 Subjects 指南',
          software: '比較用戶端版本',
        },
        developers: { name: '開發者', line: '查找 Kernel 操作' },
      },
      closing: '從專案實際需要的一項讀取操作開始。',
    },
    community: {
      hero: {
        headline: '撰寫實用的整合報告。',
        lede: '一支團隊可能覺得 v3 時刻表指南很清楚，另一支團隊卻在更新車站看板時遇到困難。看看每篇評論回答了什麼問題。',
      },
      rating: {
        eyebrow: '評論範例',
        headline: '依指南本身的目的評價',
        lead: '假設團隊要為虛構時刻表規格的清晰度評分。保留足夠背景，讓下一支團隊能判斷這段經驗是否適用。',
        rows: [
          { title: '問題', body: '新維護者能找到讀取發車資訊的需求嗎？' },
          { title: '量表', body: '提問前先定義量表兩端的意義。一分可代表完全沒提需求，五分代表範例已充分說明。' },
          { title: '版本', body: '註明 v3 指南的修訂版。後續修訂新增的範例可能改變答案。' },
          { title: '群體', body: '車站維護人員的需求有別於發布規格的團隊。' },
          { title: '人數', body: '三位一起操作範例的同事，觀點比多支獨立團隊來得有限。' },
        ],
      },
      discussion: {
        lead: '說明問題出現的位置。',
        rest: '將修正連到解決問題的版本。',
      },
      lists: {
        eyebrow: '專案清單',
        headline: '給下一位維護者一個起點',
        lead: '範例專案列出車站看板的組成部分和用來核對文件的助理。每個項目都說明了自己的作用。',
        tiles: [
          { kind: 'apis', rel: 'API', name: '發車資訊 v2', line: '時間和月台編號' },
          { kind: 'apis', rel: 'API', name: '停靠站查詢', line: '站名和識別碼' },
          { kind: 'software', rel: '軟體', name: '看板用戶端', line: '將每筆回應轉成一列' },
          { kind: 'mcp', rel: 'MCP', name: '指南閱讀器', line: '讀取選定的規格' },
          { kind: 'skills', rel: '技能', name: '版本核對', line: '比較兩個版本' },
        ],
        caption: '虛構車站專案。未連接任何線上服務。',
      },
      zone: {
        eyebrow: 'Realm 與 Zone',
        headline: '分開討論和指南',
        lead: '社群可用來討論升級。團隊達成共識後，專區可提供簡短的閱讀指南。首個公開版本以自行撰寫的專區頁面為主。',
        link: '探索專區',
      },
      closing: '分享足夠細節，方便其他讀者核對。',
    },
    publishing: {
      hero: {
        headline: '更正關於特定版本的說法。',
        lede: '整合指南範例寫著任何車站都能匿名讀取發車資訊。這適用於 v2，同一句話卻會誤導 v3 的讀者。',
      },
      path: {
        eyebrow: '更正',
        headline: '改寫前先界定說法的範圍',
        rows: [
          { title: '找出受影響的文件', body: '記下指南的確切版本和說明發車資訊的段落。' },
          { title: '確認服務', body: '將提供者、操作與 API 版本和指南範例比對。' },
          { title: '尋找來源', body: '使用提供者的 v3 規格，記下說明存取權的章節。' },
          { title: '只修改必要部分', body: '說明 v2 允許匿名讀取，v3 則需要金鑰。將舊範例保留在正確版本下。' },
          { title: '說明不確定之處', body: '團隊尚未取得 v4 發行公告。請將預定需求與現行指示分開。' },
          { title: '核對結果', body: '回到更正後的段落，追查來源。再從新維護者的角度看一次。' },
        ],
      },
      proposal: {
        eyebrow: '輔助檢閱',
        headline: '交給助理一個範圍明確的問題',
        lead: '先請助理起草。在 REZICS 提出目錄提案，需要可用的 Subject、適當的屬性和貢獻權限。這個範例處理的是虛構指南。',
        rows: [
          { title: '目標', body: '指明確切文件和修訂版。' },
          { title: '變更', body: '要求更正一句關於發車資訊操作的說明。' },
          { title: '證據', body: '要求引用提供者特定版本指南的確切章節。' },
          { title: '方法', body: '請助理比較兩個版本，說明原文涵蓋哪一版。' },
          { title: '不確定性', body: '若發行版本不明，先保留問題並要求其他來源。' },
          { title: '核准', body: '授權任何公開貢獻前，先檢閱最終文字和發布地點。' },
        ],
      },
      paid: {
        lead: '成功的測試能佐證觀察結果。',
        rest: '已公布的條款仍需獨立來源。',
      },
      provider: {
        eyebrow: '後續追蹤',
        headline: '提供者修訂指南時',
        lead: '記下修訂日期。後來的澄清能解釋先前結果，原始文件的說法仍保持原樣。',
        more: '將舊出處留在原始報告旁，在更正旁補上新出處。確認兩者指向同一項操作。',
      },
      closing: '使用讀者能再次查閱的來源。',
    },
  },
} satisfies MiniSite<ApisStrings>;
