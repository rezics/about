// REZICS development examples follow rezics-next/examples/agents/ and packages/client/src/agent/runtime.ts.
import type { Item, MiniSite } from '../schema';

/** The site's paper still-life series (public/images/sites/mcp/). */
export type McpPicture = 'hero' | 'records' | 'identity' | 'versions' | 'zone';
/** A combination's state on the evidence page. */
export type McpState = 'ok' | 'fail' | 'disputed' | 'none';
/** A site page linked from the landing's tiles. */
export type McpPage = 'directory' | 'evidence' | 'versions' | 'community' | 'maintainers';

/** A section's eyebrow, heading and lead. */
type Head = { label: string; headline: string; body: string };
/** A statement: the first half in ink, the continuation muted. */
type Statement = { text: string; sub: string; note?: string };
type RecordField = { label: string; value: string; note: string };

export type McpStrings = {
  next: { page: string; site: string };
  /** Alt text of each picture. */
  pictures: Record<McpPicture, string>;
  /** A line for each page: its tile on the landing and its lead-in on the previous page. */
  pageLines: Record<McpPage, string>;
  landing: {
    hero: { label: string; headline: string; lede: string };
    record: Head & { fields: Item[]; link: string };
    statement: Statement;
    pages: { label: string; headline: string };
    neighbours: Head & {
      tiles: { kind: 'software' | 'apis' | 'skills'; line: string }[];
      developers: { name: string; line: string; href: string };
    };
    closing: { title: string; body: string };
  };
  directory: {
    hero: { headline: string; lede: string };
    records: Head & { items: Item[] };
    filters: Head & { rows: Item[]; caption: string; note: string };
    traversal: { label: string; headline: string; facts: Item[] };
    parts: Head & { notes: Record<string, string> };
    statement: Statement;
    next: string;
    closing: string;
  };
  evidence: {
    hero: { headline: string; lede: string };
    specimen: {
      label: string;
      headline: string;
      fields: Record<'server' | 'client' | 'task' | 'language' | 'result' | 'date' | 'submitter' | 'review', RecordField>;
      caption: string;
    };
    compare: { label: string; headline: string; says: { heading: string; items: string[] }; not: { heading: string; items: string[] } };
    states: Head & { names: Record<McpState, string>; items: Record<McpState, string> };
    statement: Statement;
    layers: { label: string; headline: string; chapters: Item[] };
    client: { label: string; headline: string; body: string[] };
    next: string;
    closing: string;
  };
  versions: {
    hero: { headline: string; lede: string };
    start: Head & { note: string };
    diff: Head & {
      columns: [string, string, string];
      rows: { tool: string; before: string; after: string }[];
      consequence: string;
      caption: string;
    };
    ledger: Head & { rows: Item[] };
    follow: Head & { levels: Item[]; channels: string };
    statement: Statement;
    next: string;
    closing: string;
  };
  community: {
    hero: { headline: string; lede: string };
    score: { label: string; headline: string; items: Item[]; note: string };
    discussion: Head & { agents: string };
    list: Head & {
      title: string;
      items: { kind: 'mcp' | 'skills' | 'apis' | 'software'; name: string; note: string }[];
      caption: string;
    };
    zone: Head & { routes: string };
    next: string;
    closing: string;
  };
  maintainers: {
    hero: { headline: string; lede: string };
    steps: { label: string; headline: string; items: Item[] };
    rules: { label: string; headline: string; can: { heading: string; items: string[] }; cannot: { heading: string; items: string[] } };
    licence: Head & { rows: Item[] };
    agent: Statement & { link: string; href: string };
    next: { headline: string; lines: Record<'skills' | 'apis' | 'software', string> };
    closing: string;
  };
};

const strings: McpStrings = {
  next: { page: '下一頁', site: '下一個網站' },

  pictures: {
    hero: '幾張赭黃色的紙，用穿過圓孔的紙繩彼此相連，一張淡藍、一張淺綠的紙也繫在其中。',
    records: '一張赭黃色的紙，邊上的圓孔用紙繩繫著幾張空白小吊牌，有一個孔還空著。',
    identity: '一張紙分成四塊並稍稍拉開：兩塊赭黃、一塊深青、一塊淡藍。',
    versions: '五張一樣大的紙排成一列，顏色由深到淺，最後一張是白紙。',
    zone: '一張赭黃色的紙折成一座小小的立體屏風，旁邊放著幾片小紙。',
  },

  pageLines: {
    directory: '找出本次工作階段的工具',
    evidence: '閱讀任務報告範例',
    versions: '比較兩種主程式設定',
    community: '分享可重現的範例',
    maintainers: '記錄存取權變更',
  },

  landing: {
    hero: {
      label: '模型上下文協定',
      headline: '確認助理可用的工具。',
      lede: '本機助理可以讀取匯出的對話。連接 REZICS 後，就能核對模型的開發者。看看開發中的各種設定提供哪些工具。',
    },
    record: {
      label: '比較存取權',
      headline: '從本機對話追查模型署名',
      body: '假設同一個問題有兩個回答。匯出檔為其中一個列出模型版本，另一個只列出應用程式名稱。請助理核對兩者，先別儲存任何內容。',
      fields: [
        { title: '讀取匯出檔', body: '用 conversation_import 匯入選定的一段對話。保留發言者姓名和記錄的模型標籤。本機工具的輸出仍可能經由用戶端傳送給模型。' },
        { title: '檢視本次工作階段', body: '呼叫 rezics_capabilities 查看主程式提供的指南、工具和存取層級。' },
        { title: '查找發行版本', body: '在已連線的主程式上，使用 subject_search 和 subject_inspect 將記錄的版本與開發者和目錄比對。' },
        { title: '保留空白', body: '若第二則回覆只列出應用程式名稱，請保留該名稱，將模型標為未知。' },
        { title: '在儲存前停下', body: '向讀者顯示查核結果。儲存筆記需要私人目的地和 draft 存取權。發布需另外核准。' },
      ],
      link: '閱讀任務報告範例',
    },
    statement: {
      text: '同一應用程式可以使用多個模型。',
      sub: '這裡只有一則回覆附有版本。',
    },
    pages: {
      label: 'MCP 指南',
      headline: '先核對主程式，再查看結果',
    },
    neighbours: {
      label: '工具背後',
      headline: '追查請求',
      body: '主程式決定提供哪些工具，指南說明使用方式，已連線的服務檢查請求。',
      tiles: [
        { kind: 'software', line: '比較用戶端版本' },
        { kind: 'apis', line: '檢視 Kernel 操作' },
        { kind: 'skills', line: '閱讀 Conversations 指南' },
      ],
      developers: { name: '開發者', line: '使用 Bun 設定本機主程式', href: '/developers/mcp-server/' },
    },
    closing: {
      title: '只授予助理需要的存取權。',
      body: '先從本機任務開始。檢閱結果後，再連接筆記本或授權發布。',
    },
  },

  directory: {
    hero: {
      headline: '找出本次工作階段的工具。',
      lede: '兩個人執行相同程式碼，可能看到不同工具。認定工具缺漏是軟體故障前，先核對主程式設定和目前工作階段。',
    },
    records: {
      label: '設定',
      headline: '確認用戶端啟動了什麼',
      body: 'REZICS 範例使用本機處理程序。它能從工作副本提供指南，管理者完成設定後也能連接另一個執行個體。',
      items: [
        { title: '來源', body: '從可信任的 REZICS 工作副本及其 Bun 工作區相依套件開始。記下修訂版，方便同事檢視相同程式碼。' },
        { title: '命令', body: '使用 bun，引數為 ["examples/agents/cli.ts","mcp"]，以工作副本根目錄為工作目錄。' },
        { title: '連線', body: '未指定 Kernel 來源時，處理程序可在本機作業。管理者可提供 REZICS_ORIGIN 啟用連線讀取。' },
        { title: '工具清單', body: '請用戶端列出本次工作階段的工具。列出的工具都有輸入結構描述。指南可能還會介紹其他工具。' },
      ],
    },
    filters: {
      label: '探索',
      headline: '選擇適當的協助方式',
      body: '相容的用戶端可以將指示當作資源讀取，或透過工具請求指示。請核對用戶端支援哪種方式。',
      rows: [
        { title: 'tools/list', body: '閱讀主程式提供的名稱和輸入結構描述。' },
        { title: 'rezics_capabilities', body: '以空物件呼叫，查看存取層級與指南主題。' },
        { title: 'resources/list', body: '找出可用的指南 URI，選一個提供給 resources/read。' },
        { title: 'rezics_guide', body: '僅支援工具的用戶端可使用 conversations 主題取得對話匯入指南。' },
      ],
      caption: '即使主程式未提供對應工具，仍能閱讀本機指南。',
      note: '操作前再次核對工具清單。',
    },
    traversal: {
      label: '存取權',
      headline: '選擇足以完成工作的最小連線範圍',
      facts: [
        { title: '僅限本機', body: '無須設定帳號或服務即可準備摘錄或閱讀指南。' },
        { title: '連線讀取', body: '透過執行個體的 Kernel 來源檢視公開 Subject。讀取私人資料需要在主程式設定所選帳號和權杖。' },
        { title: '變更', body: '只有任務需要時才啟用 draft 或 publish 存取權。傳送前先檢閱目的地和確切變更。' },
      ],
    },
    parts: {
      label: '專案筆記',
      headline: '留下其他讀者能追查的紀錄',
      body: '比較同一伺服器的兩份報告時，先問以下問題。這有助於分辨是專案不同，還是相同程式碼採用不同設定。',
      notes: {
        identity: '確認原始碼存放庫和主程式命令。',
        editions: '比較每次執行使用的確切修訂版。',
        specs: '閱讀受測工具的輸入結構描述。',
        credits: '確認誰維護主程式、誰設定本次工作階段。',
        ratings: '核對檢閱者想達成的目標。',
        discussion: '找到原始報告及後續更正。',
        lists: '在專案筆記中一併記錄用戶端、主程式和指南。',
        follow: '工具變更時，重新查看維護者的版本資訊。',
      },
    },
    statement: {
      text: '指南可以指出實用的工具。',
      sub: '工作階段告訴你能否呼叫它。',
      note: '主程式可能依主題限制清單內容。已連線的服務也可能拒絕存取特定紀錄。',
    },
    next: '閱讀一次本機工作階段的報告範例。',
    closing: '核對自己的工作階段提供哪些功能。',
  },

  evidence: {
    hero: {
      headline: '描述成功完成的任務。',
      lede: '助理匯入兩個回答並保留發言者標籤。其他讀者能從這個結果合理推斷什麼？',
    },
    specimen: {
      label: '示範報告',
      headline: '在本機讀取一段對話',
      fields: {
        server: { label: '伺服器', value: 'REZICS 範例主程式', note: '測試人員執行已啟用 Conversations 工具的本機工作副本。' },
        client: { label: '用戶端', value: '範例編輯器 3.2', note: '這個虛構用戶端透過標準輸入與輸出通訊。' },
        task: { label: '任務', value: '匯入有兩則回覆的對話', note: '測試人員提供了一份簡短樣本，含兩個發言者標籤。' },
        language: { label: '語言', value: '英文', note: '測試只涵蓋這份樣本裡的標籤。' },
        result: { label: '結果', value: '已匯入', note: '讀者能分辨兩則回覆。' },
        date: { label: '日期', value: '2026/10/12', note: '後續版本需要重新核對。' },
        submitter: { label: '測試人員', value: '讀書會成員', note: '這位成員對照樣本核對匯入的訊息順序。' },
        review: { label: '審核', value: '僅限本機', note: '成員在儲存任何內容前停下。' },
      },
      caption: '虛構測試報告。日期和用戶端僅示範一種設定，不保證相容性。',
    },
    compare: {
      label: '範圍',
      headline: '分清楚已發生和仍待確認的事',
      says: {
        heading: '本例觀察結果',
        items: [
          '用戶端已啟動本機主程式。',
          '工作階段提供 conversation_import。',
          '匯入時保留了兩個發言者標籤。',
          '讀者對照樣本核對了順序。',
        ],
      },
      not: {
        heading: '仍未知',
        items: [
          '能否使用其他匯出格式。',
          '兩則回覆各由哪個模型產生。',
          '已連線的服務是否接受草稿。',
          '另一個用戶端會如何顯示結果。',
        ],
      },
    },
    states: {
      label: '結果',
      headline: '解讀第二份報告',
      body: '第二位測試人員可能得到不同答案。比較證據時，請同時顯示兩邊的設定。',
      names: { ok: '已完成', fail: '未通過', disputed: '有爭議', none: '未測試' },
      items: {
        ok: '測試人員看到預期的發言者，順序也正確。',
        fail: '相同檢查傳回錯誤或不同結果。請保留原始步驟，方便再試。',
        disputed: '兩份說法不一致。下結論前，先比較匯出檔、用戶端、主程式修訂版和工具。',
        none: '沒有人提供這組設定的結果。指南裡的說法無法填補這項空白。',
      },
    },
    statement: {
      text: '匯入對話能保留原文。',
      sub: '確認回答出自誰還需要更多證據。',
    },
    layers: {
      label: '來源',
      headline: '為各項說法追查正確來源',
      chapters: [
        { title: '指南', body: 'Conversations 技能說明接受的輸入及如何檢閱匯入結果。' },
        { title: '工具清單', body: '用戶端會顯示這個主程式是否提供匯入工具。' },
        { title: '結果', body: '傳回的對話、發言者和警告顯示工具從樣本讀到了什麼。' },
        { title: '評論', body: '採信發言者或模型標籤前，請將傳回的文字與原文比對。' },
      ],
    },
    client: {
      label: '重做檢查',
      headline: '從小樣本開始',
      body: [
        '選擇相同的用戶端和主程式修訂版。使用可以分享的簡短對話，交給遠端模型前先移除個人資料。',
        '若結果不同，記下哪個步驟有變動、哪項輸入產生了該結果。報告請勿包含憑證和私人逐字稿。',
      ],
    },
    next: '看看主程式連線後有什麼改變。',
    closing: '將來源與結論一起保留。',
  },

  versions: {
    hero: {
      headline: '比較兩份工具清單。',
      lede: '缺少工具可能是用戶端啟動了不同版本，也可能是有人變更主程式的存取權。一次測試一項變更。',
    },
    start: {
      label: '設定',
      headline: '維持相同的軟體版本',
      body: '啟動同一份 REZICS 工作副本兩次。第一個主程式只在本機使用。為第二個設定 Kernel 來源和讀取權限，不設定帳號。兩個工作階段都保留預設主題。',
      note: '下方比較列出開發範例中的部分工具名稱，不會發送網路請求。',
    },
    diff: {
      label: '工具',
      headline: '連線後的變化',
      body: '兩個主程式都能匯入本機對話。只有已連線的主程式提供公開 Subject 查詢。',
      columns: ['工具', '本機', '已連線'],
      rows: [
        { tool: 'rezics_guide', before: '有', after: '已列出' },
        { tool: 'conversation_import', before: '有', after: '已列出' },
        { tool: 'subject_search', before: '未列出', after: '已列出' },
        { tool: 'subject_inspect', before: '未列出', after: '已列出' },
        { tool: 'knowledge_create', before: '未列出', after: '未列出' },
      ],
      consequence: '兩種設定都無法儲存私人筆記。這需要已連線的帳號，以及另行授予的草稿變更權限。',
      caption: 'REZICS 範例中的部分工具。兩個主程式都使用相同工作副本和預設主題，未設定帳號。只有第二個連接 Kernel。',
    },
    ledger: {
      label: '修訂版',
      headline: '接著比較兩個軟體版本',
      body: '將兩邊改回相同設定。若工具不同，調整工作流程前請先檢視以下細節。',
      rows: [
        { title: '工作副本', body: '記錄每台機器的原始碼存放庫和安裝的確切修訂版。' },
        { title: '用戶端', body: '記下應用程式、組建和選取的工作目錄。' },
        { title: '主程式設定', body: '記錄主題和存取層級。共用報告請勿包含帳號資料、私人來源位址和權杖。' },
        { title: '傳輸', body: '範例主程式透過標準輸入與輸出使用 JSON-RPC 通訊。確認用戶端能啟動它。' },
        { title: '指南', body: '確認指示和執行中的工具是否出自同一份工作副本。' },
        { title: '輸入結構描述', body: '重新閱讀必要欄位。工具可能沿用原名，卻改變接受的輸入。' },
      ],
    },
    follow: {
      label: '重新測試',
      headline: '重做一項任務',
      body: '使用簡短的模擬逐字稿，記錄每個版本傳回的內容。',
      levels: [
        { title: '匯入', body: '比較訊息數量、順序和所有警告。' },
        { title: '選取內容', body: '確認選定的摘錄保留哪些回覆，輸出如何標示它們。' },
        { title: '歸屬', body: '尋找原始模型標籤。無法確認的身分請如實回報，避免猜測。' },
        { title: '匯出', body: '開啟產生的本機檔案，核對想保留的文字是否都在。' },
      ],
      channels: '成功匯出至本機無法說明是否有權上傳草稿。',
    },
    statement: {
      text: '比較版本時，維持相同的存取權。',
      sub: '比較存取權時，維持相同的版本。',
      note: '報告中附上這兩項資料，讓其他讀者能重做檢查。',
    },
    next: '分享其他讀者能重現的案例。',
    closing: '變更存取權前，先閱讀代理程式設定。',
  },

  community: {
    hero: {
      headline: '分享能說明問題的最小範例。',
      lede: '兩個讀書會對匯入對話的結果看法不同。一邊貼上對話，另一邊使用匯出檔。簡短的公開範例能說明差異。',
    },
    score: {
      label: '評論',
      headline: '說明團體試過的做法',
      items: [
        { title: '問題', body: '新成員能把兩個替代回覆分開保留嗎？' },
        { title: '輸入', body: '註明格式，描述訊息結構。請勿在貼文中放入私人對話。' },
        { title: '版本', body: '記錄用戶端版本和主程式的確切修訂版。附上工具名稱和存取層級。' },
        { title: '結果', body: '描述團體預期的結果和實際看到的情況。若警告不含私人資料，也請附上。' },
        { title: '觀眾', body: '說明差異會影響哪些讀者。檔案管理人員可能需要一般讀者會略過的細節。' },
      ],
      note: '這是團體評論的提問範例。',
    },
    discussion: {
      label: '討論',
      headline: '讓分歧能重現',
      body: '發布一段訊息結構相同的虛構短對話。邀請使用另一個用戶端的人重做檢查，描述結果。',
      agents: '有獨立帳號的機器人有具名的操作人員和自己的權限。工作階段中使用助理的人仍自行決定分享什麼。',
    },
    list: {
      label: '專案清單',
      headline: '一併列出工具',
      body: '在閱讀指南中說明各元件用途，讓新成員能判斷差異可能從哪裡產生。',
      title: '檢閱一段簡短對話',
      items: [
        { kind: 'mcp', name: 'REZICS 主程式', note: '執行本機匯入。' },
        { kind: 'skills', name: 'Conversations 指南', note: '說明如何選取回覆。' },
        { kind: 'apis', name: 'Kernel API', note: '連線後能提供公開的模型紀錄。' },
        { kind: 'software', name: '編輯器', note: '向檢閱者顯示匯入的文字。' },
      ],
      caption: '讀書會專案清單範例。',
    },
    zone: {
      label: '站點',
      headline: '為新成員撰寫簡短指南',
      body: '社團可在專區說明設定，並連到社群討論。社群決定誰能加入或回覆。',
      routes: '先準備歡迎頁、範例對話，以及一頁用戶端已知差異。',
    },
    next: '為自己的主程式撰寫設定指南。',
    closing: '核對每項回報結果所用的存取權。',
  },

  maintainers: {
    hero: {
      headline: '說明伺服器提供的功能。',
      lede: '新手應能啟動主程式、找到無害的範例，並了解連接帳號後會有什麼改變。',
    },
    steps: {
      label: '設定指南',
      headline: '寫下前四步',
      items: [
        { title: '註明來源', body: '指出存放庫、支援版本和工作目錄。說明哪些相依套件必須預先安裝。' },
        { title: '示範本機讀取', body: '提供一個無須帳號的範例。在 REZICS 主程式，讀者可以先列出本機指南。' },
        { title: '描述連線', body: '解釋設定服務來源後能啟用什麼功能，哪些任務需要帳號。私人設定保留在主程式內。' },
        { title: '指出停止位置', body: '說明如何核對結果並結束，不儲存、不發布，也不捨棄任何內容。' },
      ],
    },
    rules: {
      label: '評論',
      headline: '界定證據涵蓋的範圍',
      can: {
        heading: '應納入',
        items: ['簡短的模擬輸入與預期結果。', '試過的用戶端、主程式修訂版和主題設定。', '仍不確定之處的說明。'],
      },
      cannot: {
        heading: '應省略',
        items: ['憑證與私人原始資料。', '關於未測試用戶端的相容性聲明。', '將工具可用視為獲准發布的指示。'],
      },
    },
    licence: {
      label: '授權條款',
      headline: '將條款與對應檔案一起保留',
      body: '主程式可以隨附指南，並依賴另行維護的程式碼。請確認實際散布元件的條款。',
      rows: [
        { title: '授權', body: '連結原始條款及其版本。' },
        { title: '發行商', body: '註明誰提供檔案或聲明。' },
        { title: '時間', body: '記下核對的版本或日期。' },
        { title: '範圍', body: '列出聲明涵蓋的檔案和版本。' },
        { title: '佐證資料', body: '讓紀錄能追溯到發行版本和來源。' },
      ],
    },
    agent: {
      text: '助理可以協助重現報告中的情況。',
      sub: '哪些內容能傳出這台機器，由你決定。',
      note: '檢閱確切範例和公開目的地。本機工具傳回的文字也可能被遠端模型看到。',
      link: '設定 REZICS 主程式',
      href: '/developers/mcp-server/',
    },
    next: {
      headline: '核對助理接著要讀的指南。',
      lines: {
        skills: '檢視技能和指示',
        apis: '尋找已安裝的合約',
        software: '比較用戶端版本',
      },
    },
    closing: '讓新讀者從本機任務開始。',
  },
};

export default {
  id: 'mcp',
  base: '/mcp/',
  name: 'MCP',
  theme: { kind: 'mcp' },
  next: 'skills',
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '確認 REZICS MCP 工作階段能做什麼',
        description:
          '看看本機 Model Context Protocol 主程式如何檢閱對話，以及連接目錄後有什麼變化。',
      },
    },
    {
      slug: 'directory',
      label: '設定',
      meta: {
        title: '尋找本機 MCP 工作階段的工具',
        description:
          '啟動 REZICS 範例主程式，檢視可用工具，閱讀指南後再決定是否需要連線。',
      },
    },
    {
      slug: 'evidence',
      label: '證據',
      meta: {
        title: '閱讀 MCP 任務報告範例',
        description:
          '核對虛構本機匯入案例的用戶端、輸入與結果。分辨成功讀取和仍未確認的模型身分。',
      },
    },
    {
      slug: 'versions',
      label: '版本',
      meta: {
        title: '依存取權和修訂版比較 MCP 工具',
        description:
          '在同一份 REZICS 工作副本比較本機與連線工具清單。學習如何單獨測試設定或版本變更。',
      },
    },
    {
      slug: 'community',
      label: '社群',
      meta: {
        title: '討論 MCP 結果',
        description:
          '分享小範例，讓另一個讀書會不必取得私人逐字稿也能重做檢查。',
      },
    },
    {
      slug: 'maintainers',
      label: '維護者',
      meta: {
        title: '撰寫 MCP 伺服器文件',
        description:
          '透過新使用者能在本機重現的範例說明設定、存取層級和授權條款。',
      },
    },
  ],
  strings,
} satisfies MiniSite<McpStrings>;
