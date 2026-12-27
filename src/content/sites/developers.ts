// Sources in rezics-next: apps/web/save-to-rezics.md, apps/auth/developers.md,
// packages/client/README.md, examples/agents/, apps/web/public/agents/skills/ and docs/zones.md.
import type { KindId, MiniSite } from '../schema';
import { site as shared } from '../site';

/** Languages used by the site's real code excerpts; `text` is plain. */
export type CodeLanguage = 'html' | 'http' | 'json' | 'ts' | 'sh' | 'text';

export interface CodeSample {
  language: CodeLanguage;
  code: string;
}
/** A hairline row: title left, text right. */
export interface Row {
  title: string;
  body: string;
}
/** A row whose title is a field name, path or command (set in mono). */
export interface CodeRow {
  code: string;
  body: string;
}
/** A row with a plain title and the field name, path or command it is about. */
export interface NamedRow extends Row {
  code: string;
}
/** A section's meta label, heading and optional lead. */
export interface Head {
  label: string;
  headline: string;
  lead?: string;
}
export interface Hero {
  headline: string;
  lede: string;
}
export interface Said {
  text: string;
  sub: string;
  note?: string;
}
export interface Shown {
  label: string;
  sample: CodeSample;
  caption?: string;
}
/** A photo row's text: eyebrow, heading and one paragraph or several. */
export interface Photo {
  label: string;
  headline: string;
  body: string[];
}

export type DevelopersStrings = {
  common: { nextSite: string; more: Head; closing: { title: string; body: string } };
  /** Descriptions of the paper still-lifes (SITE.md "Pictures"). */
  alts: Record<'hero' | 'mcp' | 'apps' | 'wiki' | 'zones', string>;
  landing: {
    hero: Hero;
    ways: Head & {
      person: { label: string; body: string };
      calls: Shown[];
      shared: Shown;
    };
    pages: Head & { lines: Record<string, string> };
    statement: Said;
    rules: Head & { rows: NamedRow[] };
    hubs: Head & { items: { kind: KindId; line: string }[] };
  };
  api: {
    hero: Hero;
    anatomy: Head & { request: CodeSample; caption: string; rows: NamedRow[] };
    replay: Head & { responses: Shown[] };
    sdk: Head & { sample: CodeSample; caption: string; openapi: string; code: { path: string } };
    reads: Head & { rows: CodeRow[] };
  };
  mcp: {
    hero: Hero;
    adapter: Photo;
    connect: Head & { rows: NamedRow[] };
    same: Head & { calls: Shown[]; shared: Shown; caption: string };
    tools: Head & {
      scopes: string;
      groups: { name: string; tools: { title: string; code: { tool: string; op: string; scopes: string[] } }[] }[];
    };
    limits: Head & { rows: Row[] };
  };
  apps: {
    hero: Hero;
    layers: Photo;
    each: Head & { rows: Row[] };
    authorize: Head & { sample: CodeSample; caption: string };
    consent: Head & { rows: { text: string; code: string }[]; note: string };
    revoke: Head & { rows: Row[] };
  };
  wiki: {
    hero: Hero;
    boundary: Photo;
    steps: Head & { sample: CodeSample; caption: string; rows: NamedRow[] };
    limits: Head & { rows: Row[] };
    statement: Said & { licence: string };
  };
  zones: {
    hero: Hero;
    theme: Photo;
    settings: Head & { tokens: CodeSample; caption: string };
    slots: Head & { pkg: CodeSample; caption: string };
    rules: Head & { rows: Row[] };
    review: Head & { rows: Row[] };
    statement: Said;
  };
  open: {
    hero: Hero & { link: string; href: string };
    licences: Head & { rows: { line: string; code: { name: string; paths: string } }[] };
    map: Head & { rows: (CodeRow & { licence: string })[] };
    run: Head & { blocks: { sample: CodeSample; caption: string }[] };
    statement: Said;
  };
};

const lines = (...l: string[]) => l.join('\n');

const edition = '01a17a3b-0884-721b-91ef-d7ffd7bb58e4';
const saveLink = (language: string, label: string) => lines(
  `<a href="https://rezics.com/${language}/subjects/${edition}?slot=save"`,
  `   lang="${language}" target="_blank" rel="noopener noreferrer">`,
  `  ${label}`,
  '</a>',
);

const strings: DevelopersStrings = {
  common: {
    nextSite: '下一個站點',
    more: { label: '開發者', headline: '選擇其他整合方式' },
    closing: {
      title: '從讀者的決定開始。',
      body: '連接工具前，先核對確切欄位、權限和發行範圍。',
    },
  },
  alts: {
    hero: '暖白紙面上，三條紙帶分別從上方、右側與下方伸過來，末端都壓在同一張深藍灰色的方形紙下。',
    mcp: '一張深藍灰色的紙上打了一排圓孔，一條淺藍色紙帶在孔間一上一下穿過。',
    apps: '四張方形紙由大到小疊在一起，最外層是深藍灰色，最上面是最小的一張淺藍色紙。',
    wiki: '一疊厚厚的米白與淺藍紙張整齊疊好，旁邊另外放著三張細長的深藍灰色紙條。',
    zones: '一張深藍灰色的紙摺成小小的立框，框上開了一扇窗，後面立著一張淺藍色的紙。',
  },

  landing: {
    hero: {
      headline: '為書籍加入儲存連結。',
      lede: '協助讀者儲存眼前的確切版本。讀者在 REZICS 確認，商店不會收到回呼。這項整合仍在開發中。',
    },
    ways: {
      label: '比較儲存連結',
      headline: '同一版本，不同語言',
      lead: '假設你向使用兩種語言的讀者銷售法文平裝書。在開發者指南選擇「建立『儲存到 REZICS』連結」。對照手上的書核對語言、出版社和 ISBN。',
      person: { label: '連結語言', body: '切換語言比較 HTML。將範例 ID 替換為產生器提供且已核對的 Subject ID。' },
      calls: [
        {
          label: '英文',
          sample: { language: 'html', code: saveLink('en', 'Save to REZICS') },
        },
        {
          label: '法文',
          sample: {
            language: 'html',
            code: saveLink('fr', 'Enregistrer dans REZICS'),
          },
          caption: '目的頁面的語言會改變，書籍仍是法文版。',
        },
      ],
      shared: {
        label: '範例版本 ID',
        sample: { language: 'text', code: edition },
      },
    },
    pages: {
      label: '整合',
      headline: '選擇需要的存取範圍',
      lead: '儲存連結無須註冊。登入、代理程式工具與開發版 API 各有需求。通用合作夥伴 API 尚未列入首版計畫。',
      lines: {
        api: '以具型別的用戶端讀取一個版本',
        'mcp-server': '將助理連到本機主程式',
        apps: '請求分享一項閱讀狀態',
        'wiki-toolkit': '提出附有來源的署名',
        zones: '為讀書會發布閱讀指南',
        'open-source': '執行本機範例',
      },
    },
    statement: {
      text: '點擊紀錄能告訴你有人開啟連結。',
      sub: '連結不會告訴商店讀者是否儲存了書籍。',
    },
    rules: {
      label: '連結檢閱',
      headline: '加入按鈕之前',
      rows: [
        { title: '核對確切版本', code: 'subjectId', body: '搜尋書名或貼上公開 Subject 網址。使用相符版本的 UUID。兩個譯本可能採用同一張封面。' },
        { title: '選擇介面', code: '/en/ · /fr/', body: '為讀者設定語言。預覽結果，確認仍指向同一版本。' },
        { title: '開啟檢閱畫面', code: '?slot=save', body: '使用能直接開啟頁面的一般連結。讀者可以登入、選擇狀態和瀏覽權限，再確認或離開。' },
        { title: '讓決定保持私密', code: 'rel="noopener noreferrer"', body: '儲存流程不會向商店傳送回呼。若讀書會需要成員的狀態，請透過已註冊的用戶端另外請求。' },
      ],
    },
    hubs: {
      label: '代理程式工具',
      headline: '追查工具來源',
      lead: '查找建議操作的指南、提供工具的主程式，以及核對存取權的 API。三者都能獨立變更。',
      items: [
        { kind: 'mcp', line: '檢視主程式的工具清單' },
        { kind: 'skills', line: '閱讀任務指示' },
        { kind: 'apis', line: '核對特定操作' },
      ],
    },
  },

  api: {
    hero: {
      headline: '讀取連結對應的版本。',
      lede: '從版本的 Subject ID 開始。具型別的用戶端能從 REZICS 執行個體讀取該條目。這些開發合約描述網站背後的 Kernel 服務。通用合作夥伴 API 留待日後推出。',
    },
    anatomy: {
      label: '探索',
      headline: '先查找操作',
      request: {
        language: 'http',
        code: lines('GET /v1/openapi.json?view=index', 'GET /v1/openapi.json?operationId=subject.get'),
      },
      caption: '向執行個體設定的 Kernel 來源分別發出兩次請求。兩次使用相同的檢視者身分。',
      rows: [
        { code: 'view=index', title: '尋找操作', body: '在索引搜尋讀取單一 Subject 的操作。已安裝版本和目前檢視者決定顯示內容。' },
        { code: 'operationId=subject.get', title: '閱讀合約', body: '核對參數和回應。paths 為空表示此操作未知，或目前檢視者無法使用。' },
        { code: 'subject:read', title: '核對存取權', body: '索引列出的操作仍可能拒絕特定請求。請用相同身分核對目標。' },
        { code: 'GET /v1/subjects/{id}', title: '使用版本 ID', body: '將預留位置替換為已核對的公開 UUID。書籍與平裝版各有 ID。' },
        { code: 'application/problem+json', title: '閱讀錯誤碼', body: '根據問題代碼決定如何回應。翻譯訊息可能變動，代碼則維持不變。' },
      ],
    },
    replay: {
      label: '代理程式的視角',
      headline: '透過助理檢視同一份合約',
      lead: '已連線的主程式能提供兩項探索工具。先用 rezics_operations 搜尋，再用 rezics_operation 查找確切 ID 或單一區段。這些輸入只會讀取文件，不會執行操作。',
      responses: [
        {
          label: '搜尋',
          sample: { language: 'json', code: lines('{', '  "query": "subject get",', '  "method": "GET"', '}') },
        },
        {
          label: '檢視',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get"', '}') },
        },
        {
          label: '核對回應',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get",', '  "section": ["responses"]', '}') },
        },
      ],
    },
    sdk: {
      label: 'TypeScript',
      headline: '讀取單一 Subject',
      lead: '存放庫包含 @rezics/client。從應用程式將 Kernel 來源和選定的 UUID 傳入這個函式。將傳回的 Subject 與讀者選取的版本比對。',
      sample: {
        language: 'ts',
        code: lines('import {', '  createKernelClient, decodeKernelFailure,', "} from '@rezics/client';", '', 'async function readEdition(origin: string, id: string) {', '  const client = createKernelClient(origin);', '  const result = await client.subjects({ id }).get();', '  if (result.error) throw decodeKernelFailure(result);', '  return result.data.subject;', '}'),
      },
      caption: '改寫自工作區用戶端範例。呼叫端負責處理解碼後的失敗結果。',
      openapi: '產生的用戶端與 OpenAPI 文件描述同一批已掛載操作。兩者版本不同時，請核對執行個體的合約。',
      code: { path: 'packages/client/README.md' },
    },
    reads: {
      label: '復原',
      headline: '根據結果選擇下一步',
      rows: [
        { code: 'problem', body: '已驗證的錯誤包含代碼和請求 ID。給使用者的訊息請勿包含私人資料。' },
        { code: 'http · malformed · transport', body: '回應可能使用其他格式、驗證失敗，或根本沒收到。請回報無法取得結果，避免臆測原因。' },
        { code: 'effect_status', body: '寫入標為 applied 時，請讀回狀態。若不確定是否送達，查明情況期間請保留原始輸入和鍵值。' },
        { code: 'Retry-After', body: '重試前請等候指定時間。若修訂版已過期，請讀取最新版並重新檢閱變更。' },
      ],
    },
  },

  mcp: {
    hero: {
      headline: '為助理提供本機指南。',
      lede: '從可信任的程式碼工作副本啟動 REZICS Model Context Protocol 主程式。尚未連接服務或登入時，也能說明如何辨認版本。',
    },
    adapter: {
      label: '本機工具',
      headline: '從一本書的問題開始',
      body: [
        '請助理找出將兩個譯本對應到正確版本的指南。即使離線，也能說明核對步驟並列出所需欄位。',
        '若要查找真實書籍，主程式需要 Kernel 來源和適當工具的存取權。若現有證據無法分辨版本，先保留疑問。',
      ],
    },
    connect: {
      label: '設定',
      headline: '連接相容的用戶端',
      rows: [
        { title: '檢查工作區', code: 'bun examples/agents/cli.ts tools', body: '安裝 Bun 相依套件後，從存放庫根目錄檢視已啟用的工具與輸入結構描述。' },
        { title: '設定工作目錄', code: 'bun examples/agents/cli.ts mcp', body: '使用工作副本的根目錄。將用戶端命令設為 bun，引數設為 ["examples/agents/cli.ts","mcp"]。主程式透過標準輸入與輸出讀寫。' },
        { title: '檢視工作階段', code: 'tools/list', body: '請用戶端列出可用工具。以空物件呼叫 rezics_capabilities，取得工具的存取層級與指南清單。' },
        { title: '閱讀指示', code: 'resources/read', body: '選擇 resources/list 傳回的 URI。只支援工具呼叫的用戶端可用相同主題呼叫 rezics_guide。' },
      ],
    },
    same: {
      label: '合約查詢',
      headline: '對照 API 核對已連線工具',
      calls: [
        { label: 'Kernel 請求', sample: { language: 'http', code: 'GET /v1/openapi.json?operationId=subject.get' } },
        {
          label: 'MCP 工具呼叫',
          sample: {
            language: 'json',
            code: lines('{', '  "name": "rezics_operation",', '  "arguments": {', '    "operationId": "subject.get"', '  }', '}'),
          },
          caption: '在已啟用 API 探索的主程式上，使用這些參數呼叫 tools/call。',
        },
      ],
      shared: {
        label: '要比較的欄位',
        sample: { language: 'text', code: lines('subject.get', 'GET /v1/subjects/{id}', 'subject:read') },
      },
      caption: '這個範例讀取定義。要檢視實際版本，請在提供 subject_inspect 的主程式上，以已驗證的 Subject ID 呼叫該工具。',
    },
    tools: {
      label: '工具參考',
      headline: '從逐字稿到附有引文的筆記',
      lead: '每列顯示工具的存取層級和部分輸入欄位。完整結構描述請查看工作階段的工具清單。主程式可能只提供其中部分工具。',
      scopes: '存取層級',
      groups: [
        {
          name: '辨認 Subject',
          tools: [
            { title: '列出這裡可用的指南與存取層級。', code: { tool: 'rezics_capabilities', op: 'local', scopes: ['{}'] } },
            { title: '依書名和語言找書。', code: { tool: 'subject_search', op: 'read', scopes: ['text', 'language'] } },
            { title: '查找特定型別的欄位。', code: { tool: 'subject_describe', op: 'read', scopes: ['typeId', 'propertyId'] } },
            { title: '讀取版本目前的佐證資料。', code: { tool: 'subject_inspect', op: 'read', scopes: ['subjectId'] } },
            { title: '用已儲存的收據核對先前提案的決定。', code: { tool: 'subject_proposal_status', op: 'read', scopes: ['candidate'] } },
          ],
        },
        {
          name: '檢閱對話',
          tools: [
            { title: '本機匯入時只保留選定訊息。', code: { tool: 'conversation_project', op: 'local', scopes: ['conversation', 'selection'] } },
            { title: '以選定格式儲存本機副本。', code: { tool: 'conversation_export', op: 'local', scopes: ['conversation', 'format'] } },
            { title: '在這台裝置上核對匯出檔，檢視警告。', code: { tool: 'conversation_import', op: 'local', scopes: ['source'] } },
            { title: '讀取一個公開版本以供引用。', code: { tool: 'conversation_get', op: 'read', scopes: ['id', 'revisionId'] } },
            { title: '檢閱私人草稿中確切選取的內容。', code: { tool: 'conversation_preview', op: 'private', scopes: ['id', 'expectedRevisionId', 'selection'] } },
            { title: '取得作者許可後，才能發布已檢閱的選取內容。', code: { tool: 'conversation_publish', op: 'publish', scopes: ['id', 'selection', 'previewSha256', 'permissionConfirmed', 'key'] } },
            { title: '重新開啟私人草稿以供檢閱。', code: { tool: 'conversation_draft', op: 'private', scopes: ['id'] } },
            { title: '將已檢閱的對話設為私人並儲存。', code: { tool: 'conversation_create', op: 'draft', scopes: ['conversation', 'key'] } },
          ],
        },
        {
          name: '撰寫筆記',
          tools: [
            { title: '在本機轉譯文字和引文。', code: { tool: 'knowledge_prepare', op: 'local', scopes: ['content'] } },
            { title: '列出與 Subject 相關的私人筆記本。', code: { tool: 'knowledge_notebooks', op: 'private', scopes: ['subjectId'] } },
            { title: '在所選筆記本中儲存草稿。', code: { tool: 'knowledge_create', op: 'draft', scopes: ['notebookId'] } },
            { title: '若作者發布筆記，再單獨讀回公開修訂版。', code: { tool: 'knowledge_get', op: 'read', scopes: ['documentId'] } },
          ],
        },
      ],
    },
    limits: {
      label: '權限',
      headline: '選擇本次工作階段的存取權',
      rows: [
        { title: '本機', body: '指南和匯入工具無須設定來源即可使用。遠端模型仍能看到你提供的提示與工具結果。' },
        { title: '已連線', body: 'REZICS_ORIGIN 指定 Kernel。讀取私人資料時，還要在可信任的主程式中設定帳號和權杖。請勿將憑證放進訊息或工具引數。' },
        { title: '變更', body: 'REZICS_AGENT_ACCESS 預設為 read。私人變更使用 draft，獲准公開的工作使用 publish。服務會檢查每項操作。' },
      ],
    },
  },

  apps: {
    hero: {
      headline: '詢問一本書的狀態。',
      lede: '讀書會想知道誰讀完了本月的版本。成員可以用 REZICS 登入，再自行決定是否分享狀態。',
    },
    layers: {
      label: '讀者選擇',
      headline: '不論分享與否都能加入',
      body: ['一位成員分享了快照，另一位登入後略過所有選填欄位。兩人都應能進入討論。無論如何選擇，讀書會都無法藉此查看成員的收藏庫。'],
    },
    each: {
      label: '註冊',
      headline: '用正確的發行者身分測試用戶端',
      rows: [
        { title: '選擇發行者', body: '在「帳號」開啟「開發者主控台」。選擇「個人應用程式」或「管理組織應用程式」。註冊資料會歸屬於原始發行者。' },
        { title: '新增用戶端', body: '在「新增應用程式」選擇平台，註冊確切的返回網址，只啟用該用戶端需要的選填欄位。其他權限請另建用戶端。' },
        { title: '試用本機登入', body: '使用指南中的範例。以擁有者或發行組織現任成員身分測試。核對同意與拒絕兩種結果。' },
        { title: '申請審查', body: '若要公開使用，請逐一送審用戶端，附上與回呼網址同屬一個 HTTPS 來源的首頁、隱私權政策和支援頁面。可自行決定是否列入目錄。' },
      ],
    },
    authorize: {
      label: 'OpenID Connect',
      headline: '讀取已核准的快照',
      sample: {
        language: 'http',
        code: lines('GET /connect/.well-known/openid-configuration', 'GET /connect/userinfo'),
      },
      caption: '登入流程使用探索機制。授權後，用核發的存取權杖讀取 UserInfo。ID 權杖不包含選填的個人檔案或閱讀資料。',
    },
    consent: {
      label: '分享',
      headline: '預先處理欄位缺漏',
      rows: [
        { text: '登入用於辨認應用程式裡的成員。請一併使用已驗證的 issuer 和 subject。', code: 'openid · sub' },
        { text: '只在需要時要求顯示名稱或公開帳號。', code: 'profile' },
        { text: '電子郵件地址和驗證狀態需成員另行同意。', code: 'email' },
        { text: '在此範圍內，請求須附上一本已儲存書籍或一個版本的小寫 UUID。其他請求請省略 ID。', code: 'reading_status · subject_id' },
        { text: '對照請求核對傳回的 ID 和型別。狀態值請原樣處理，不解析其內容。進度、筆記和歷程仍為私人。', code: 'subject_id · subject_type · state' },
      ],
      note: '成員可以拒絕所有選填請求，仍然能登入。缺少狀態代表應用程式沒有答案。',
    },
    revoke: {
      label: '登入後',
      headline: '存取權終止時的情況',
      rows: [
        { title: '五分鐘', body: '應用程式最多可在五分鐘內取得已核准欄位。快照不會追蹤讀者後續變更。' },
        { title: '管理分享', body: '讀者可以提前停止分享某一類資料。服務可能仍保有先前收到的資料副本。' },
        { title: '安全性', body: '讀者可在「帳號」中中斷應用程式連線。應用程式本身的帳號紀錄另行保存。' },
        { title: '目錄', body: '下架會改變使用者找到用戶端的途徑。既有連線仍會保留。' },
      ],
    },
  },

  wiki: {
    hero: {
      headline: '核對譯者署名。',
      lede: '兩個版本可能有相同書名、封面和出版社。請助理提議更正前，先追查署名所屬的確切版本，以及讀者可核對的來源。',
    },
    boundary: {
      label: '佐證資料',
      headline: '從書名頁開始',
      body: [
        '假設出版社列出平裝版採用新譯，精裝版仍署原譯者的名字。找出兩筆目錄條目，比較日期、格式和識別碼。',
        '詢問平裝版 ID、現有署名的依據和任何可能不符的理由。精裝版維持原樣。',
      ],
    },
    steps: {
      label: 'Subjects 與維基',
      headline: '先讀指南，再核對證據',
      sample: {
        language: 'sh',
        code: lines('echo \'{"topic":"subjects"}\' |', '  bun examples/agents/cli.ts rezics_guide'),
      },
      caption: '從已安裝相依套件的可信任工作副本執行，即可讀取本機 Subjects 指南。以下工具需要設定連線。',
      rows: [
        { code: 'subject_search', title: '尋找版本', body: '試試原名、譯名和別名。若第一頁之後還有結果，請使用下一個游標繼續查找。' },
        { code: 'subject_inspect', title: '比較候選項目', body: '逐一對照出版社資料核對確切 ID。另行檢視署名人物，分辨姓名相似的人。' },
        { code: 'subject_describe', title: '查找屬性', body: '核對可用欄位和目標型別。若署名需附加限定資訊，請使用目錄編輯器。' },
        { code: 'subject_propose', title: '送出前先詢問', body: '檢閱確切版本、屬性、值和公開來源。提案需要許可、publish 存取權和新的鍵值。' },
        { code: 'subject_proposal_status', title: '保留收據', body: '用原始收據核對提案決定、值是否獲選，以及讀者能看到哪些證據。' },
      ],
    },
    limits: {
      label: '評論',
      headline: '三種該暫停的情況',
      rows: [
        { title: '書名符合兩筆資料', body: '保留名稱並解釋歧義。選擇 ID 前先詢問出版日期或 ISBN。' },
        { title: '來源不公開', body: '避免分享私人網址或檔案。尋找能佐證這筆署名的公開資料。' },
        { title: '未收到回應', body: '保留原始請求和鍵值。重試同一請求前先核對結果。' },
      ],
    },
    statement: {
      text: '提案可能已獲接受，',
      sub: '讀者卻還看不到署名。',
      licence: '目前決定、值的選用，以及這位讀者能看到的證據，需要分開核對。僅憑搜尋無結果，無法判斷其中任何一項。',
    },
  },

  zones: {
    hero: {
      headline: '為讀書會建立專屬空間。',
      lede: '專區可以介紹讀書會並說明閱讀順序。首個公開版本以編輯撰寫的頁面為主。即時清單與目錄來源需另取得權限。',
    },
    theme: {
      label: '網站設計',
      headline: '先做兩個頁面',
      body: ['在「我的專區」選擇「簡易頁面」。首頁放歡迎詞，第二頁放閱讀順序。把兩頁都加入導覽列。直接開啟閱讀順序的訪客也應能知道出自哪個讀書會。'],
    },
    settings: {
      label: '首頁',
      headline: '使用已儲存的專區 ID',
      tokens: {
        language: 'ts',
        code: lines('const home = (id: string) =>', '  `/en/zones/${id}`;'),
      },
      caption: '網站首頁路徑包含介面語言和專區 ID。請提供已儲存專區的 ID。',
    },
    slots: {
      label: '頁面連結',
      headline: '直接分享閱讀順序',
      lead: '儲存頁面時使用 reading-order 之類的路由。從儲存後的預覽複製連結，核對路徑是否符合預期。',
      pkg: {
        language: 'ts',
        code: lines('const readingOrder = (id: string) =>', '  `${home(id)}/reading-order`;'),
      },
      caption: '英文網站的路徑輔助函式範例。若與已儲存的路由不同，請使用實際路由。',
    },
    rules: {
      label: '擁有權',
      headline: '指南能連到的內容',
      rows: [
        { title: '書籍', body: '連結到 Subject，查看版本、出版詳情和署名。其他讀書會的讀者也能使用同一頁面。' },
        { title: '收藏集', body: '策劃者控制順序與瀏覽權限。即使指南有公開網址，這些設定仍然有效。' },
        { title: '社群', body: '連結會將訪客帶到討論。由社群決定誰能加入和發文。' },
        { title: '閱讀位置', body: '每位讀者各自保留閱讀位置。讀書會指南無須知道誰已讀完，也能推薦下一章。' },
        { title: '即時清單', body: '執行個體需有明確授權才能使用動態來源。靜態指南也能說明閱讀順序。' },
      ],
    },
    review: {
      label: '發布',
      headline: '測試訪客首次造訪的體驗',
      rows: [
        { title: '預覽已儲存的頁面', body: '從導覽列開啟每一頁，複製第二個連結。草稿路由還沒有公開的目的頁面。' },
        { title: '選擇瀏覽對象', body: '私人網站需要存取權。不公開列出的網站允許符合資格的訪客透過直接連結造訪。公開網站還能出現在目錄裡。' },
        { title: '核對兩個連結', body: '以訪客身分從首頁和指南本身的網址分別進入。確認私人頁面仍然保密。' },
        { title: '檢閱下一次編輯', body: '專區設為不公開列出或公開時，儲存的變更會立即顯示。草擬機密變更前，請先改為私人。' },
      ],
    },
    statement: {
      text: '一個連結就能介紹讀書會。',
      sub: '是否加入另行決定。',
      note: '追蹤適用於整個專區。討論成員資格由社群管理，讀者自己的藏書則留在收藏庫。',
    },
  },

  open: {
    hero: {
      headline: '閱讀指南背後的程式碼。',
      lede: 'REZICS 存放庫包含網站、服務、具型別的用戶端和可執行範例。無須帳號即可試用本機代理程式指南，再循程式碼追查請求。',
      link: '瀏覽存放庫',
      href: shared.footer.sourceUrl,
    },
    licences: {
      label: '來源',
      headline: '查看專案和條款',
      rows: [
        { code: { name: 'AGPL-3.0', paths: 'LICENSE' }, line: '專案根目錄採用 GNU Affero General Public License 第 3 版。' },
        { code: { name: 'Examples', paths: 'examples/agents/README.md' }, line: '連接服務前，先閱讀各範例旁的設定和存取需求。' },
      ],
    },
    map: {
      label: '儲存庫',
      headline: '在工作區追查請求',
      rows: [
        { code: 'services/kernel/', licence: 'AGPL-3.0', body: '找出讀取單一 Subject 並核對瀏覽權限的操作。' },
        { code: 'apps/web/', licence: 'AGPL-3.0', body: '了解版本頁面如何啟動儲存檢閱流程。' },
        { code: 'apps/web/public/agents/', licence: 'AGPL-3.0', body: '找到技能索引，閱讀核對版本的指示。' },
        { code: 'apps/auth/', licence: 'AGPL-3.0', body: '在開發者主控台檢閱用戶端註冊與選用分享設定。' },
        { code: 'packages/client/', licence: 'AGPL-3.0', body: '追查具型別的請求或代理程式的工具分派器。' },
        { code: 'examples/agents/', licence: 'AGPL-3.0', body: '從存放庫根目錄啟動本機 CLI 或 MCP 主程式。' },
        { code: 'examples/connect/', licence: 'AGPL-3.0', body: '試用本機登入或開啟離線閱讀狀態範例。' },
        { code: 'docs/', licence: 'AGPL-3.0', body: '查看產品指南、首次公開範圍和工程參考資料。' },
      ],
    },
    run: {
      label: '本機範例',
      headline: '免登入閱讀指南',
      lead: '使用可信任的工作副本，安裝指定的 Bun 版本與工作區相依套件。本機作業時，來源和帳號都留空。',
      blocks: [
        { sample: { language: 'sh', code: lines('bun examples/agents/cli.ts tools', 'echo \'{}\' | bun examples/agents/cli.ts rezics_capabilities') }, caption: '第一個命令印出輸入結構描述。第二個命令列出這次工作階段可用的指南和存取層級。' },
        {
          sample: {
            language: 'ts',
            code: lines("import { rezicsAgent } from '@rezics/client/agent';", "import { guides } from './cli.ts';", '', 'const host = rezicsAgent({ guides });', "const guide = await host.call('rezics_guide', {", "  topic: 'subjects',", '});', 'console.log(guide);'),
          },
          caption: '在 examples/agents 目錄的 TypeScript 範例中，將相同的指南讀取器傳給分派器，再檢視結果。',
        },
      ],
    },
    statement: {
      text: '程式碼展示工具如何運作。',
      sub: '主程式決定何時提供工具。',
      note: '已連線的服務仍會檢查讀者與請求的操作。先核對首次公開範圍，再判斷執行個體是否提供該功能。',
    },
  },
};

export default {
  id: 'developers',
  base: '/developers/',
  name: '開發者',
  theme: { field: '#3b4a5a', on: 'paper' },
  next: 'books',
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '建立「儲存到 REZICS」連結',
        description: '協助讀者儲存確切版本，比較兩種語言選項，判斷整合是否需要註冊登入用戶端。',
      },
    },
    {
      slug: 'api',
      label: 'API 與 SDK',
      meta: {
        title: '用 REZICS API 和 SDK 讀取 Subject',
        description: '在開發環境的 OpenAPI 索引找到 subject.get，檢視需求，並用具型別的用戶端讀取所選版本。',
      },
    },
    {
      slug: 'mcp-server',
      label: 'MCP 伺服器',
      meta: {
        title: '執行本機 REZICS MCP 主程式',
        description: '用 Bun 啟動本機主程式，檢視助理可用的工具，為任務選擇存取權。',
      },
    },
    {
      slug: 'apps',
      label: '連結應用',
      meta: {
        title: '用 REZICS 登入並分享一本書的狀態',
        description: '註冊用戶端、測試登入，處理讀者分享或保留單一閱讀狀態的選擇。',
      },
    },
    {
      slug: 'wiki-toolkit',
      label: '維基署名',
      meta: {
        title: '提出附有來源的維基署名',
        description: '使用 Subjects 指南分辨兩個版本，驗證翻譯署名並核對提案收據。',
      },
    },
    {
      slug: 'zones',
      label: '專區頁面',
      meta: {
        title: '分享讀書會的閱讀指南',
        description: '建立兩頁的專區，分享閱讀順序，確認未加入讀書會的訪客能看到什麼。',
      },
    },
    {
      slug: 'open-source',
      label: '開放原始碼',
      meta: {
        title: '探索 REZICS 原始碼',
        description: '在 REZICS 存放庫中找到網站、服務、具型別的用戶端和本機代理程式範例。',
      },
    },
  ],
  strings,
} satisfies MiniSite<DevelopersStrings>;
