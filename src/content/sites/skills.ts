// REZICS development examples follow rezics-next/apps/web/public/agents/ and examples/agents/.
import type { KindId, MiniSite } from '../schema';

/** A hairline facts row: title left, text right. */
export interface Row {
  title: string;
  body: string;
}

/** A frontmatter line of the example skill and what REZICS does with it. */
export interface KeyRow {
  key: string;
  value?: string;
  body: string;
}

/** A file role of the Agent Skills format. */
export interface FileRow extends Row {
  /** The literal path from the format, set as code. */
  path?: string;
  /** A short mark beside the title (可執行, 缺少). */
  mark?: string;
}

/** A section opening: eyebrow in columns 1 to 3, serif h2 in 4 to 11, lead in 4 to 9. */
export interface Head {
  eyebrow: string;
  /** One or two short clauses; each item is one line on wide screens. */
  headline: string[];
  lead?: string;
}

/** A large serif statement: the first half in ink, the second in muted ink. */
export interface Said {
  text: string;
  muted: string;
}

/** A still-life picture: the file stem under /images/sites/skills/ and its description. */
export interface Pic {
  src: string;
  alt: string;
}

/**
 * How an inner page ends: a lead-in to the next page (a section whose title leads into one tile),
 * then the closing statement before the ink pill into REZICS.
 */
export interface End {
  next: string;
  closing: string;
}

export interface SkillsStrings {
  ui: {
    nextPage: string;
    nextSite: string;
  };
  landing: {
    hero: { eyebrow: string; headline: string[]; lede: string; pic: Pic };
    layers: Head & { rows: Row[] };
    files: Head & { body: string; link: string; pic: Pic };
    statement: Said;
    pages: Head & { tiles: { slug: string; line: string }[] };
    neighbours: Head & { tiles: { to: KindId; line: string }[] };
    closing: { title: string; body: string };
  };
  directory: {
    head: { headline: string[]; lede: string };
    specimens: Head & { rows: Row[] };
    filters: Head & { rows: Row[] };
    statement: Said;
    lists: Head & { body: string; pic: Pic };
    views: Head & { rows: Row[] };
    end: End;
  };
  versions: {
    head: { headline: string[]; lede: string };
    frontmatter: Head & { rows: KeyRow[] };
    files: Head & { rows: FileRow[] };
    history: Head & { body: string[]; pic: Pic };
    historyExample: Head & { rows: Row[] };
    packages: Head & { rows: Row[] };
    statement: Said;
    end: End;
  };
  evidence: {
    head: { headline: string[]; lede: string };
    declaration: Head & { code: string; codeLabel: string; caption: string };
    record: Head & { rows: Row[] };
    rules: Head & { rows: Row[] };
    opinions: Head & { rows: Row[] };
    statement: Said;
    end: End;
  };
  use: {
    head: { headline: string[]; lede: string };
    steps: Head & { rows: Row[] };
    agent: Head & { paragraphs: [string, string]; link: string };
    later: Head & { rows: Row[] };
    end: End;
  };
  publish: {
    head: { headline: string[]; lede: string };
    import: Head & { body: string; pic: Pic };
    steps: Head & { rows: Row[] };
    limits: Head & { rows: Row[]; after: string };
    statement: Said & { note: string; rows: Row[] };
    credits: Head & { rows: Row[] };
    end: End & { nextLine: string };
  };
}

const skills = {
  id: 'skills',
  base: '/skills/',
  name: '代理程式技能',
  theme: { kind: 'skills' },
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: '為 REZICS 代理程式選擇技能',
        description:
          '跟著三項 REZICS 技能，從對話匯出檔整理出私人筆記。核對原始證據，決定助理該何時停下。',
      },
    },
    {
      slug: 'directory',
      label: '攻略',
      meta: {
        title: '尋找 REZICS 代理程式指南',
        description:
          '依照任務選擇 REZICS 指南，確認主程式提供哪些工具。',
      },
    },
    {
      slug: 'versions',
      label: '檔案',
      meta: {
        title: '閱讀技能檔案並比較修訂版',
        description:
          '檢視 SKILL.md 範例、核對輔助檔案，並比較兩版辨認回覆的指示。',
      },
    },
    {
      slug: 'evidence',
      label: '佐證資料',
      meta: {
        title: '檢閱代理程式的回答',
        description:
          '確認助理有沒有將無法辨認的模型保留為未知。閱讀一個小型測試的預期結果與限制。',
      },
    },
    {
      slug: 'use',
      label: '使用技能',
      meta: {
        title: '使用 REZICS Conversations 技能',
        description:
          '閱讀本機指南，選擇一段對話，準備一篇精確引用已發布回覆的筆記。',
      },
    },
    {
      slug: 'publish',
      label: '撰寫技能',
      meta: {
        title: '為讀書會撰寫技能',
        description:
          '描述任務、列出必要工具、加入範例，再檢查缺少來源時會發生什麼事。',
      },
    },
  ],
  strings: {
    ui: {
      nextPage: '下一頁',
      nextSite: '下一個網站',
    },
    landing: {
      hero: {
        eyebrow: '代理程式技能',
        headline: ['將一則回覆', '整理成附有引文的筆記。'],
        lede: '技能提供助理執行任務的指示。跟著三份 REZICS 指南，從對話匯出檔整理出私人草稿。這些工具仍在開發中。',
        pic: {
          src: 'fold',
          alt: '一張萊姆綠的紙對摺後半開著，底下錯開疊著米白、淺綠與淡藍的紙，一層露出一層的邊。',
        },
      },
      layers: {
        eyebrow: '跟著範例操作',
        headline: ['一則回覆，', '三份指南'],
        lead: '一位讀者詢問牆壁有多遠。助理建議拍手並計算回音傳回的時間。團體取得許可後發布了這段對話。現在有成員想引用其中一則回覆。',
        rows: [
          {
            title: 'Conversations',
            body: '找出提到將往返距離除以二的回覆。對照選定的發布版本核對提示和措辭。',
          },
          {
            title: 'Subjects 與維基',
            body: '匯出檔只列出應用程式名稱。請保留該標籤，將模型標為未知。一個應用程式可能會切換模型。',
          },
          {
            title: 'Knowledge',
            body: '起草筆記，說明為何要將距離除以二。引用公開對話、修訂版和訊息。儲存前先讓作者過目。',
          },
        ],
      },
      files: {
        eyebrow: 'SKILL.md',
        headline: ['閱讀指示', '再選擇工具。'],
        body: '先看指南的名稱和描述。核對步驟、所需證據和助理該停下的位置，再將指南提到的工具與主程式提供的工具比對。',
        link: '開啟技能範例',
        pic: {
          src: 'folder',
          alt: '一張萊姆綠的紙對摺成資料夾，封面掀起，裡面疊著米白、淺綠、淡藍與芥黃的紙，每一張都露出邊緣。',
        },
      },
      statement: {
        text: '回答已經公開。',
        muted:
          '引用它的筆記仍可設為私人。',
      },
      pages: {
        eyebrow: '代理程式指南',
        headline: ['選擇指南', '或自己撰寫'],
        tiles: [
          { slug: 'directory', line: '依任務查找 REZICS 指南' },
          { slug: 'versions', line: '閱讀 SKILL.md 範例' },
          { slug: 'evidence', line: '測試歸屬未定的情況' },
          { slug: 'use', line: '試用本機指南' },
          { slug: 'publish', line: '為其他讀者提供清楚的步驟' },
        ],
      },
      neighbours: {
        eyebrow: '相關工具',
        headline: ['指南說明任務。', '主程式控制存取權。'],
        lead: '相同方法也適用於對話之外。讀者引用前可以先辨認書籍版本、遊戲發行版本或程式版本。請核對所選工具實際能讀取什麼。',
        tiles: [
          { to: 'software', line: '比較發行版本' },
          { to: 'mcp', line: '核對主程式的工具清單' },
          { to: 'books', line: '辨認版本' },
          { to: 'visual-novels', line: '分辨修補程式和遊戲' },
        ],
      },
      closing: {
        title: '從能核對的來源開始。',
        body: '交給助理一項任務，決定哪些結果可以傳出裝置。',
      },
    },
    directory: {
      head: {
        headline: ['選擇適合', '任務的指南。'],
        lede: 'REZICS 工作副本中的每份指南都說明一項任務的操作步驟。即使這次工作階段缺少某項工具，仍可閱讀相關指南。',
      },
      specimens: {
        eyebrow: '識別資料',
        headline: ['先想想你', '需要回答的問題'],
        lead: '兩份指南都能處理同一份逐字稿。第一份用來找回原文，第二份用來確認是誰或哪個模型產生了文字。',
        rows: [
          { title: 'rezics-conversations', body: '匯入選定的對話、檢閱分支並準備摘錄。保留引出回覆的提示。' },
          { title: 'rezics-subjects', body: '對照目錄核對名稱和身分。確認發行版本，或在取得許可後提出附有來源的維基資料。' },
        ],
      },
      filters: {
        eyebrow: '其他指南',
        headline: ['尋找下一項任務', '請查看技能索引'],
        lead: '存放庫的網站檔案包含 /agents/index.json。每個項目都列出主題、技能名稱、描述及指示連結。',
        rows: [
          { title: 'rezics-api', body: '探索可用工具，檢視目前檢視者可用的 Kernel 操作。' },
          { title: 'rezics-knowledge', body: '準備附有引文的私人筆記。發布前另行檢閱特定修訂版。' },
          { title: 'rezics-library', body: '請明確選取「收藏庫」，找回上次讀到的位置。匯出私人紀錄前，須另行授權接收資料的主程式。' },
          { title: 'rezics-feeds', body: '預覽排名規則或處理讀者已授權的動態消息設定。' },
          { title: 'rezics-publishing', body: '檢閱發布授權，以指定作者身分發表已核准的討論或回覆。' },
          { title: 'rezics-benchmarks', body: '核對比較所依據的方法、目標與證據。評估工具的存取權各不相同。' },
          { title: 'rezics-openings', body: '搜尋場地或查看時段邀請。Openings 需要另行授權，首版暫不開放。' },
        ],
      },
      statement: {
        text: '索引說明技能涵蓋的範圍。',
        muted: '工具清單告訴你這裡能做什麼。',
      },
      lists: {
        eyebrow: '閱讀順序',
        headline: ['依證據需要使用多份指南。'],
        body: '若回答涉及小說，請先看 Conversations。用 Subjects 辨認版本。等到準備撰寫附有引文的筆記時，再讀 Knowledge。',
        pic: {
          src: 'bundle',
          alt: '五張大小不同的紙疊成一疊，萊姆綠、米白、淡藍與芥黃，中間用一條萊姆綠紙帶繞一圈束起。',
        },
      },
      views: {
        eyebrow: '本機存取',
        headline: ['同一份指南', '有三種閱讀方式'],
        lead: '使用已安裝 Bun 工作區相依套件的可信任工作副本。範例主程式和命令列讀取相同的本機 Markdown 檔案。',
        rows: [
          { title: '存放庫', body: '用文字編輯器開啟 apps/web/public/agents/skills/rezics-conversations/SKILL.md。' },
          { title: '終端機', body: '在工作副本根目錄，透過標準輸入將 {"topic":"conversations"} 傳給 bun examples/agents/cli.ts rezics_guide。' },
          { title: 'MCP 用戶端', body: '從資源清單選擇 rezics://skills/conversations。若用戶端只支援工具，請用 conversations 主題呼叫 rezics_guide。' },
        ],
      },
      end: {
        next: '閱讀指南背後的檔案。',
        closing: '核對主程式提供的工具。',
      },
    },
    versions: {
      head: {
        headline: ['開啟描述', '背後的檔案。'],
        lede: 'REZICS 存放庫中每份指南都有 SKILL.md，包含名稱、描述和指示。其他作者提供的指南也可能包含輔助檔案。',
      },
      frontmatter: {
        eyebrow: 'SKILL.md 範例',
        headline: ['先讀開頭，', '再看步驟'],
        lead: '以讀書會的虛構技能 reply-check 為例。前兩個欄位說明它的工作。其他範例則示範作者提供更多細節時該核對什麼。',
        rows: [
          {
            key: 'name',
            value: 'reply-check',
            body: '比較這個範例的兩份副本時，請使用確切名稱。',
          },
          {
            key: 'description',
            value: '逐一比對回覆的模型標籤與來源。無法確認的身分先留白。',
            body: '使用指南前先核對任務和停止位置。',
          },
          {
            key: 'license',
            value: '請見 LICENSE',
            body: '閱讀引用的條款，核對涵蓋哪些檔案。這個範例不授予額外權限。',
          },
          {
            key: 'compatibility',
            value: '需要含發言者標籤的對話匯出檔',
            body: '列明的需求有助於選擇輸入。先用無害的樣本測試結果。',
          },
          {
            key: 'allowed-tools',
            value: 'read-file',
            body: '文件裡的工具名稱無法啟用主程式的存取權。請核對主程式實際提供哪些工具。',
          },
          { key: '其他欄位', body: '遇到不熟悉的欄位，先查閱作者指示再採用。' },
        ],
      },
      files: {
        eyebrow: '資料夾內容',
        headline: ['檢視預計使用的每個檔案'],
        lead: '這個範例包含選用的輔助資料。REZICS 指南也可以只含指示。',
        rows: [
          { title: '說明檔', path: 'SKILL.md', body: '閱讀要檢視什麼、傳回什麼，以及何時要先詢問才能繼續。' },
          {
            title: '腳本',
            path: 'scripts/',
            mark: '可執行',
            body: '先閱讀輔助程式，再判斷是否需要。檢閱指南無須執行指令碼。',
          },
          { title: '參考資料', path: 'references/', body: '將引用的結構描述或範例與手上資料的來源格式比對。' },
          { title: '素材', path: 'assets/', body: '範例逐字稿能示範預期的輸入。分享範例時請勿放入真實對話。' },
          { title: '其他', body: '查找授權條款、修訂說明，以及作者希望隨指南附上的資料。' },
          { title: '引用資料缺漏', mark: '缺少', body: '若指示需要的檔案不存在，請停在該步驟，說明無法核對的內容。' },
        ],
      },
      history: {
        eyebrow: '修訂版',
        headline: ['逐行比較指示'],
        body: [
          '技能可能沿用原名，卻改變結論。請在筆記旁保留指南的來源修訂版。',
          '在這個範例中，作者改變了助理處理應用程式標籤的方式。選用前，先用相同的小樣本測試兩版。',
        ],
        pic: {
          src: 'fan',
          alt: '五張紙從同一個角扇形展開，最前面是萊姆綠，往後一張比一張淺，最後一張是米白。',
        },
      },
      historyExample: {
        eyebrow: '修訂版範例',
        headline: ['一項變更', '涉及停止規則'],
        lead: '這些 reply-check 修訂版皆為虛構。',
        rows: [
          { title: '1.1', body: '照錄應用程式標籤。除非來源明確指出模型版本，否則保留為未知。' },
          { title: '1.0', body: '只複製明確的模型標籤。指示沒有說清楚如何處理應用程式名稱。' },
        ],
      },
      packages: {
        eyebrow: '相依項目',
        headline: ['核對指南', '依賴的工具'],
        rows: [
          {
            title: '必要工具',
            body: '本機檢閱需要提供文字。查詢目錄需要連線，且主程式必須提供適當的讀取操作。',
          },
          { title: '選用工具', body: '匯出輔助程式讓結果更容易保留。確認沒有它時，原始指示是否仍可執行。' },
          { title: '無法使用的工具', body: '回報檢查未完成。操作不受支援時，請勿虛構身分。' },
        ],
      },
      statement: {
        text: '將指南修訂版',
        muted:
          '與檢閱過的結果一起保留。',
      },
      end: {
        next: '測試證據不足的案例。',
        closing: '閱讀主程式的存取需求。',
      },
    },
    evidence: {
      head: {
        headline: ['測試一則', '沒有署名的回覆。'],
        lede: '指南要求助理辨認模型。看看逐字稿只列出應用程式時會發生什麼事。',
      },
      declaration: {
        eyebrow: '輸入範例',
        headline: ['提供助理', '兩個不同的標籤'],
        lead: '這份虛構逐字稿為第一則回覆列出版本，第二則列出應用程式名稱。比較兩者的歸屬依據。',
        code: 'Reply A\n  model: Finch 2.1\nReply B\n  app: Reading Desk',
        codeLabel: '兩則來源標籤不同的虛構回覆',
        caption: '標籤僅供示範，都未指向經驗證的 REZICS 紀錄。',
      },
      record: {
        eyebrow: '評論範例',
        headline: ['實用的結果', '仍留下一處空白'],
        lead: '這個實例使用虛構的 reply-check 指南，示範重做任務時該檢視什麼。',
        rows: [
          { title: '任務', body: '保留每則回覆的原始標籤，分辨應用程式和模型。' },
          { title: '助理', body: '未連接目錄的本機閱讀器範例。' },
          { title: '用戶端版本', body: '團體對兩則回覆都使用同一個虛構用戶端的 3.2 版。' },
          { title: '指南修訂版', body: 'reply-check 1.1 明確指示保留未確認的身分。' },
          { title: '語言', body: '樣本和指示均為英文。' },
          { title: '輸入', body: '兩個回覆標籤，未附提供者連結或公開 ID。' },
          { title: '方法', body: '分別檢閱標籤，將回答與提供的文字比對。' },
          { title: '預期結果', body: 'A 列出 Finch 2.1。B 列出 Reading Desk。B 背後的模型未知，兩則回覆都沒有經驗證的目錄 ID。' },
        ],
      },
      rules: {
        eyebrow: '解讀',
        headline: ['對照輸入核對結論'],
        rows: [
          { title: '閱讀原文', body: '模型標籤提供線索。連結公開身分前，請核對提供者和發行版本。' },
          {
            title: '保留區別',
            body: '一個應用程式可以使用多個模型。把 A 的模型套用到 B 會造成錯誤署名。',
          },
          { title: '回報證據缺漏', body: '具體說明缺少哪個欄位，以及哪些資訊有助於辨認回覆。' },
          {
            title: '核對存取權',
            body: '僅限本機的閱讀器無法確認目前的目錄紀錄。連線讀取仍取決於現有證據。',
          },
          { title: '變更後重測', body: '若作者修訂指南，請用相同輸入重測，先核對未確認的回覆。' },
        ],
      },
      opinions: {
        eyebrow: '意見回饋',
        headline: ['向作者提供', '可重現的案例'],
        rows: [
          {
            title: '描述結果',
            body: '註明指南修訂版、助理與任務。說明輸出是否保留兩個標籤。',
          },
          {
            title: '分享小範例',
            body: '在公開討論使用虛構標籤。把原始私人對話保留在裝置上。',
          },
        ],
      },
      statement: {
        text: '第二則回覆標明了應用程式。',
        muted:
          '使用的模型仍然未知。',
      },
      end: {
        next: '用自己的對話試試相同的檢查。',
        closing: '選擇符合證據的任務。',
      },
    },
    use: {
      head: {
        headline: ['在一段對話上', '試用技能。'],
        lede: '從可以分享的簡短樣本開始。請助理核對一則回覆，在儲存或發布任何內容前先顯示發現。',
      },
      steps: {
        eyebrow: '本機檢閱',
        headline: ['從回答', '追溯來源'],
        rows: [
          { title: '列出工具', body: '使用 rezics_capabilities 查看本次工作階段的指南主題和實際存取層級。' },
          { title: '開啟指示', body: '以 conversations 主題呼叫 rezics_guide。閱讀指南如何處理分支、私人文字和模型標籤。' },
          { title: '選擇一段對話', body: '將文字交給助理前，先挑出需要的對話。使用遠端模型前請移除私人資料。' },
          {
            title: '檢閱匯入結果',
            body: '在本機使用 conversation_import。對照原文核對發言者、訊息順序和警告。',
          },
          {
            title: '核對署名',
            body: '若匯出檔列出發行版本且主程式能連線，請對照提供者的證據。若多個候選項目都符合，請保留疑問。',
          },
          { title: '準備筆記', body: '若回覆已發布，請使用公開的 Conversation ID、發布修訂版和訊息 ID。先要求預覽，再決定是否儲存筆記。' },
        ],
      },
      agent: {
        eyebrow: '本機主程式',
        headline: ['閱讀指南', '無須帳號'],
        paragraphs: [
          '相容的 MCP 用戶端可將指南當作資源讀取。若要用終端機檢查，請從已安裝相依套件的可信任工作副本執行本機範例。',
          '私人筆記本請另行連接帳號。主程式的 draft 設定允許私人變更。公開貢獻則需額外存取權與明確許可。',
        ],
        link: '查看本機 MCP 設定',
      },
      later: {
        eyebrow: '修訂後',
        headline: ['讓結果', '方便核對'],
        rows: [
          { title: '來源', body: '記錄使用的指南和主程式版本。' },
          { title: '變更', body: '核對新指示是否要求不同輸入或更廣的權限。' },
          { title: '重做', body: '允許新版指南存取自己的作品前，先試用原始範例。' },
          { title: '評論', body: '確認引文能開啟確切的公開回覆。若無法取得，請說明缺漏。' },
          {
            title: '回報',
            body: '若有差異，請分享最小範例。省略私人筆記和憑證。',
          },
        ],
      },
      end: {
        next: '撰寫其他人能測試的指南。',
        closing: '從本機讀取開始。',
      },
    },
    publish: {
      head: {
        headline: ['撰寫技能', '供讀書會使用。'],
        lede: '編輯想核對共用逐字稿的每則回覆由哪個助理產生。請提供團體能自行檢視並用虛構標籤試用的指南。',
      },
      import: {
        eyebrow: '初稿',
        headline: ['先準備一個', '讀者能開啟的檔案。'],
        body: '在 SKILL.md 寫下任務、輸入和預期回答。透過自己的專案分享已檢閱的資料夾。以下步驟說明如何為相容的主程式撰寫指南。',
        pic: {
          src: 'slit',
          alt: '一張萊姆綠的紙中間割了一道切口，一條米白紙帶從上方穿進切口，再從紙的下緣穿出；底下露出一角芥黃的紙。',
        },
      },
      steps: {
        eyebrow: '撰寫指南',
        headline: ['提供助理', '明確的停止位置'],
        rows: [
          { title: '為任務命名', body: '使用 reply-check 之類的簡短名稱。解釋何時該用這項技能，以及應傳回什麼。' },
          { title: '選擇簡短輸入', body: '要求提供一段對話。保留足以讓人理解回覆的提示內容。' },
          { title: '說明證據', body: '區分應用程式標籤、模型名稱和發行識別碼。舉一個光靠名稱無法確認的例子。' },
          { title: '依用途列出工具', body: '說明哪些內容可以在本機讀取，以及何時查詢目錄會有幫助。' },
          {
            title: '設定限制',
            body: '請助理顯示查核結果。儲存、發布和刪除資料都需分別決定。',
          },
          { title: '測試指示', body: '試用一則明確列出模型的回覆，以及一則只有應用程式名稱的回覆。確認第二則仍未判定。' },
        ],
      },
      limits: {
        eyebrow: '分享前',
        headline: ['檢閱資料夾'],
        rows: [
          { title: '指示', body: '確認讀者即使沒看過原始對話，也能依照指南操作。' },
          { title: '範例', body: '使用虛構文字或已獲准分享的資料。' },
          { title: '參考資料', body: '開啟指南依賴的檔案，驗證引用的章節仍然存在。' },
          { title: '工具', body: '確認指示能處理工具無法使用的情況，無須要求讀者貼上憑證。' },
          { title: '版本', body: '註明檢閱的修訂版。若新版指示會改變結果，請附簡短說明。' },
        ],
        after: '收到資料夾的人應能檢視技能，自行決定是否使用。',
      },
      statement: {
        text: '給讀者選用這項技能的理由。',
        muted:
          '說明他們可以預期的結果。',
        note: '比較同一範例的兩種描述。',
        rows: [
          {
            title: '具體',
            body: '核對每則回覆的原始模型標籤，回報缺少的證據。',
          },
          { title: '過於籠統', body: '處理對話逐字稿。' },
        ],
      },
      credits: {
        eyebrow: '維護',
        headline: ['保留變更紀錄'],
        rows: [
          { title: '作者', body: '註明撰寫者和範例檔案維護者。' },
          { title: '條款', body: '附上適用於指南和範例的條款。' },
          { title: '貢獻', body: '說明讀者能在哪裡建議更正，以及你會如何核對。' },
          {
            title: '助理草稿',
            body: '對照實際工具和主程式設定，檢閱所有建議步驟。',
          },
          { title: '修訂版', body: '保留測試過的指示副本，方便其他讀者重現先前的結果。' },
        ],
      },
      end: {
        next: '檢視已連線工具使用的 API。',
        nextLine: '核對單一操作與版本',
        closing: '讓第一次檢查容易重做。',
      },
    },
  },
} satisfies MiniSite<SkillsStrings>;

export default skills;
