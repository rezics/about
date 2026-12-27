import type { Item, Meta, MiniSite, PartId } from '../schema';

/** The four conditions a release is qualified by. */
export type Dim = 'language' | 'platform' | 'region' | 'coverage';

export interface VnRelease {
  id: 'r1' | 'r2' | 'r3' | 'r4' | 'r5' | 'r6';
  /** Full name, as in the table. */
  name: string;
  /** Option keys of `options`, one per condition (the content, not the box). */
  values: Record<Dim, string>;
  /** Option key of the title language when it differs from the content language. */
  titleLanguage?: string;
  coverageNote?: string;
  translator: string;
  source: string;
  status: string;
}

const meta = (title: string, description: string): Meta => ({ title, description });

const releases: VnRelease[] = [
  { id: 'r1', name: '日文原版 1.02', values: { language: 'ja', platform: 'pc', region: 'jp', coverage: 'full' }, translator: '無', source: '無', status: '官方' },
  { id: 'r2', name: '中文家用主機版', values: { language: 'zh', platform: 'console', region: 'tw', coverage: 'full' }, translator: '發行商', source: '日文原版', status: '官方' },
  { id: 'r3', name: '玩家自製修補程式 1.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'partial' }, coverageNote: '共通線與兩條路線', translator: 'Quay Circle', source: 'PC 1.02', status: '非官方' },
  { id: 'r4', name: '玩家自製修補程式 2.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'full' }, translator: 'Quay Circle', source: 'PC 1.02', status: '非官方' },
  { id: 'r5', name: '英文試玩版', values: { language: 'en', platform: 'pc', region: 'any', coverage: 'trial' }, translator: '發行商', source: '原版', status: '官方' },
  { id: 'r6', name: '手機版', values: { language: 'ja', platform: 'mobile', region: 'tw', coverage: 'full' }, titleLanguage: 'zh', translator: '無', source: '無', status: '官方' },
];

const strings = {
  /** Labels shared by several pages of this site. */
  shared: {
    demo: '示意資料',
    dims: { language: '語言', platform: '平台', region: '地區', coverage: '完整度' } as Record<Dim, string>,
    columns: { name: '版本', translator: '譯者', source: '依據', status: '狀態' },
    options: {
      language: { zh: '繁體中文', ja: '日文', en: '英文' },
      platform: { pc: '電腦', console: '家用主機', mobile: '手機' },
      region: { jp: '日本', tw: '台灣', any: '不限' },
      coverage: { full: '完整', partial: '部分', trial: '試玩' },
    } as Record<Dim, Record<string, string>>,
    /** Followed by the name of the condition a release fails. */
    fails: '不符：',
    titleOnly: '只有標題是中文',
    match: '符合',
    closed: '尚未讀到',
    nextPage: '下一頁',
    nextSite: '下一站',
    nextSiteLine: '比較伺服器提供的工具。',
    /** The closing statement on every page of the site. */
    closing: '核對譯文所依據的版本。',
    releases,
  },

  images: {
    routes: '紫色紙條在暖白紙面上分岔，一條藍色分支延伸向右。',
    window: '紫色、藍色與粉色紙張層層交疊，同一個開口貫穿每一層。',
    thread: '深淺兩張紫色紙由穿孔相連，對應翻譯與它的來源。',
    fold: '一條紫色紙帶逐段攤開，末端仍摺著。',
    sites: '同一張紫色紙折出兩個獨立的小結構，共用相連的底面。',
  },

  landing: {
    hero: {
      headline: '用你的語言讀完每條路線。',
      lede: '第一版修補程式還沒翻到畫家的結局。試試《The Tide Ledger》的虛構發行版本，找到翻譯更完整的一版。',
    },
    match: {
      label: '遊戲與修補程式',
      headline: '修補程式有自己的版本號。',
      body: 'Quay Circle 的修補程式 2.0 翻譯了所有路線，但仍需 PC 原版遊戲 1.02。選擇前先核對修補程式的需求。',
      queriesLabel: '繁體中文全文',
      /** A match: the release's name, then its translator and source. */
      answer: '{name} 由 {translator} 翻譯，底本為 {source}。',
      none: '行動版有中文標題，對話卻是日文。',
      caption: '同一故事在三種平台上的結果範例。',
    },
    statement: { text: '外盒上的標題', more: '可能是唯一用你熟悉的語言寫的部分。' },
    parts: {
      label: '發行版本檢查清單',
      headline: '核對你打算閱讀的版本。',
      body: '視覺小說目錄仍在開發中。以下線索能幫你分辨不同的發行版本。',
      notes: {
        identity: '確認譯名對應的原作。',
        editions: '比對遊戲版本與語言包。',
        names: '比較外盒標題和正文的語言。',
        credits: '在翻譯說明中尋找團隊署名。',
        relations: '從移植版或改編作品追溯原作。',
        facets: '一併記錄平台、語言和涵蓋範圍。',
        progress: '啟動器的本機閱讀日誌對應一份安裝。',
        wiki: '引用角色細節所出自的發行版本和路線。',
      } as Partial<Record<PartId, string>>,
    },
    pagesIndex: {
      label: '更多探索',
      headline: '選好版本之後。',
      rows: {
        releases: '比較發行版本',
        translations: '核對修補程式涵蓋的路線',
        characters: '辨認配音署名',
        spoilers: '撰寫無劇透提示',
        wiki: '引用引出某句台詞的選擇',
        zones: '比較兩個讀書會的閱讀指南',
      } as Record<string, string>,
    },
    neighbours: {
      label: '改編',
      headline: '跟著畫家走出這條路線。',
      body: '同一角色在紙本和螢幕上走了不同的路。這些範例追查串起兩者的線索。',
      items: [
        { kind: 'books', label: '在遊戲書選擇路線' },
        { kind: 'anime', label: '追查場景中的錄音' },
        { kind: 'manga', label: '閱讀這一季略過的章節' },
        { kind: 'games', label: '確認哪個版本包含擴充包' },
      ] as { kind: 'books' | 'anime' | 'manga' | 'games'; label: string }[],
    },
  },

  releases: {
    hero: {
      headline: '核對遊戲本體。',
      lede: '修補程式即使翻譯了完整故事，仍可能需要舊版遊戲。這個範例比較遊戲版本和獨立套件。',
    },
    matrix: {
      label: '發行版本範例',
      headline: '尋找完整的 PC 版翻譯。',
      body: '起初的選項會在 PC 平台尋找繁體中文全文。將兩個玩家自製修補程式與原版比對。',
      filtersLabel: '比對版本',
      any: '不限',
      count: '共 {total} 個版本，{n} 個相符',
      note: '玩家自製修補程式 2.0 需要 PC 版 1.02。選擇修補程式前先核對手上的遊戲。',
      caption: 'The Tide Ledger · 虛構版本與套件',
    },
    languages: {
      text: '標題是一種語言。',
      more: '對話可能是另一種。',
      body: '範例中的行動版使用中文標題。遊戲本身是日文，因此不會出現在中文文字的搜尋結果中。',
    },
    coverage: {
      label: '劇情涵蓋範圍',
      headline: '確認譯文到哪裡為止。',
      body: '一個修補程式涵蓋開場和兩條路線，另一個則包含畫家的結局。',
      items: [
        { title: '完整', body: '譯文涵蓋這個版本的所有路線。' },
        { title: '部分', body: '做第一個選擇前，先找已翻譯的路線清單。' },
        { title: '試玩', body: '英文試讀版到序章為止。' },
      ] as Item[],
    },
    status: {
      label: '來源',
      headline: '閱讀版本資訊。',
      body: '確認由誰發布套件，以及找到的版本是否仍可取得。',
      items: [
        { title: '發行商版本', body: '確認發行商為這個平台列出哪些語言。' },
        { title: '玩家自製修補程式', body: '查找團隊自己的相容性說明與來源版本。' },
        { title: '已撤回的版本', body: '舊資料提到的套件，現在可能已經無法取得。' },
        { title: '已取消的版本', body: '只憑公告無法確認是否有可遊玩的版本。' },
      ] as Item[],
    },
    follow: {
      label: '獨立套件',
      headline: '保留平台設定，擴大語言搜尋範圍。',
      body: '手冊示範如何選擇「顯示所有語言」並開啟發行版本的套件。遊戲本體的語言清單可能沒有列出獨立翻譯。',
    },
    finale: '比較 Quay Circle 的兩個修補程式。',
  },

  translations: {
    hero: {
      headline: '第一版修補程式仍有一個結局是日文。',
      lede: 'Quay Circle 修訂了《The Tide Ledger》的譯文。開始畫家路線前，比較團隊的第一版和第二版修補程式。',
    },
    lineage: {
      label: '翻譯署名',
      headline: '家用主機版由發行商推出。',
      body: '發行商版本內含中文文字。PC 版翻譯出自玩家團隊。語言相同，措辭和所需檔案卻未必一樣。',
    },
    record: {
      label: '修補說明',
      headline: '別只看版本號。',
      items: [
        { title: '團隊', body: 'Quay Circle 翻譯了 PC 版。' },
        { title: '遊戲本體', body: '兩個修補程式都指定日文 PC 版 1.02。' },
        { title: '範圍', body: '修補程式 1.0 翻譯了共通路線與兩條角色路線。' },
        { title: '修訂版', body: '修補程式 2.0 加入畫家的結局，仍使用較早的遊戲版本。' },
      ] as Item[],
    },
    reviews: {
      text: '評論你',
      more: '實際讀過的譯本。',
      body: '若後續修補程式改了某句話，請註明你討論的措辭出自哪一版。',
    },
    several: {
      label: '版本',
      headline: '兩位讀者記得的台詞可能不同。',
      body: '更正引文前，先比較雙方的語言包與遊戲本體。這句話可能出自家用主機版譯文。',
    },
    teams: {
      label: '翻譯團隊',
      headline: '讓下一位讀者有辦法核對。',
      items: [
        { title: '署名', body: '註明負責這個版本的人員或團隊。' },
        { title: '需求', body: '提供測試平台與遊戲版本。' },
        { title: '完整度', body: '說明翻譯了哪些路線與額外內容。' },
        { title: '更正', body: '指出變更影響的段落與版本。' },
      ] as Item[],
    },
    finale: '從譯名找到配音署名。',
  },

  characters: {
    hero: {
      headline: '找出暱稱背後的聲音。',
      lede: '船長在信上署了一個名字，在碼頭卻回應另一個稱呼。配音名單列出哪個角色？',
    },
    variants: {
      label: '登場紀錄',
      headline: '確認這一幕是誰在說話。',
      body: '不同人可能同名。先比對每次登場，再判斷兩筆署名是否指同一個角色。',
      items: [
        { title: '在碼頭', body: '船長從畫家手中接過信。' },
        { title: '在譯文中', body: '船員用暱稱叫船長。' },
        { title: '在移植版中', body: '家用主機版的同一幕換了配音員。' },
      ] as Item[],
      caption: '聽到《The Tide Ledger》裡的聲音時，請核對該版本所附的配音名單。',
    },
    names: {
      label: '名稱',
      headline: '別在配音名單透露後續揭曉的情節。',
      body: '開場用的暱稱能幫助初次閱讀的人。後續結局才揭曉的名字需要加上警告。',
      columns: { kind: '名稱類型', language: '語言', where: '出現於', spoiler: '暴雷' },
      rows: [
        { kind: '本名', language: '日文', where: '開場場景', spoiler: '不暴雷' },
        { kind: '中文譯名', language: '繁體中文', where: '家用主機版', spoiler: '不暴雷' },
        { kind: '暱稱', language: '日文', where: '共通路線', spoiler: '不暴雷' },
      ],
      hidden: { kind: '真名', spoiler: '第二條路線揭曉' },
      caption: '依讀者首次遇見的時間點分組的名稱範例。',
    },
    credits: {
      label: '演員陣容',
      headline: '追查角色與發行版本。',
      body: [
        '比對角色與配音名單上的演出者。移植版可能換角，或為原本無聲的場景加上配音。',
        '同一人也可能寫劇本、畫書籍插圖，或參與另一部改編作品的演出。請逐一核對各部作品的職務。',
      ],
    },
    query: {
      label: '核對署名',
      headline: '為場景找對角色。',
      body: '假設署名列出一名戴紅圍巾的水手。碼頭上另一個角色也穿著同樣的顏色。',
      items: [
        { title: '角色相符', body: '戴紅圍巾的水手在這一幕送信。' },
        { title: '不同角色', body: '穿紅大衣的乘客站在水手身後。' },
      ] as Item[],
      caption: '畫面線索能縮小搜尋範圍，署名列出的角色有助於確認身分。',
    },
    finale: '讓讀者自己發現船長的另一個名字。',
  },

  spoilers: {
    hero: {
      headline: '提示只給到選擇處。',
      lede: '想走畫家路線的玩家需要知道該留下哪封信。信裡的名字可以晚點再說。',
    },
    fold: {
      label: '劇透',
      headline: '把解釋留到後面。',
      body: '在選擇附近給第一則提示。另闢一節說明原因，註明路線並加上明確警告。',
    },
    route: {
      label: '指南範例',
      headline: '第一次來到碼頭。',
      here: '你讀到這裡',
      nodes: [
        { name: '序章', fact: '' },
        { name: '共通線', fact: '畫家遞給你一封信。' },
        { name: '選項', fact: '' },
        { name: '第一條路線', fact: '你沒有拆開信封。' },
        { name: '第一個結局', fact: '' },
        { name: '第二條路線', fact: '船長在信上署名。' },
        { name: '最終結局', fact: '畫家歸來。' },
      ],
      /** Index of the reader's position in `nodes`. */
      at: 3,
      caption: '這個範例隱藏了第一條路線之後的細節。',
      rules: [
        { title: '開篇', body: '介紹畫家時，別透露信的內容。' },
        { title: '選擇', body: '告訴讀者哪個選項能開啟路線。' },
        { title: '結局', body: '交代後續前，先提醒讀者。' },
        { title: '其他路線', body: '第二條路線分開寫。完成一條路線後，其他路線仍可探索。' },
      ] as Item[],
    },
    votes: {
      label: '描述',
      headline: '實用的標籤也可能提前揭曉驚喜。',
      body: '考慮這個詞能否幫讀者選作品，以及提早看到是否會得知劇情。',
      columns: { tag: '標籤', fit: '有幫助', spoiler: '暴雷' },
      rows: [
        { tag: '港口背景', fit: '是', spoiler: '不會' },
        { tag: '多重結局', fit: '是', spoiler: '不會' },
      ],
      hidden: { fit: '是', spoiler: '第二條路線後揭曉' },
      caption: '這份虛構指南的編輯選擇。',
    },
    filters: {
      label: '讀者筆記',
      headline: '從最概括的描述開始。',
      body: [
        '「一個有多重結局的海邊謎案」讓新讀者知道這是什麼樣的故事。',
        '把謎案背後的人名放到後面的章節，留給已讀完該路線的人。',
      ],
    },
    apart: {
      text: '警告可以註明路線，',
      more: '同時保留結局的懸念。',
      body: '玩家可能已看過一個結局，仍想自己探索其他結局。',
    },
    readings: {
      label: '讀書會',
      headline: '約定閱讀終點。',
      body: '第一組可以讀到共通路線，第二組則可能要討論所有結局。每次討論開始時都先說明範圍。',
    },
    finale: '引用台詞時別把它放進標題。',
  },

  wiki: {
    hero: {
      headline: '讓讀者找得回那句台詞。',
      lede: '畫家的回答會隨先前的選擇改變。引用發行版本與路線，方便別人核對場景。',
    },
    steps: {
      label: '來源筆記',
      headline: '從你讀的版本開始。',
      items: [
        { title: '確認發行版本', body: '註明平台、遊戲本體版本與語言。' },
        { title: '註明修補程式', body: '若文字來自獨立語言包，請補上翻譯團隊和版本。' },
        { title: '描述路線', body: '附上先前會改變回答的選擇。' },
        { title: '尋找場景', body: '用天數、地點與說話者定位台詞。' },
        { title: '核對說法', body: '提議更正前，將段落與現有引文比對。' },
      ] as Item[],
    },
    locator: {
      label: '來源出處',
      headline: '碼頭上的信。',
      body: '使用同一發行版本的讀者可以循著線索找到這段對話。',
      fields: [
        { label: '遊戲', value: 'PC 1.02', code: true },
        { label: '譯本', value: 'Quay Circle 2.0', code: true },
        { label: '場景', value: '第三天，碼頭', code: false },
        { label: '選擇', value: '不拆信', code: false },
      ],
      caption: '在《The Tide Ledger》裡，換一個選項可能就會聽到不同的回答。',
    },
    local: {
      text: '台詞是證據。',
      more: '它的含義可以有爭議。',
      body: [
        '說明畫家在這一版說了什麼。',
        '在討論中解釋你怎麼理解這個回答。',
        '若另一個譯本改變了意思，請另附來源。',
      ],
    },
    zone: {
      label: '維基',
      headline: '提出其他讀者能核對的更正。',
      body: [
        '透過「詳細資料」檢視現有來源。若條目列錯譯者，請比對版本資訊和所列姓名。',
        '在提案中引用相關版本。到「歷程」追蹤進度。',
      ],
    },
    finale: '比較兩個社群如何解釋同一場景。',
  },

  zones: {
    hero: {
      headline: '兩個讀書會，兩種走進同一故事的方式。',
      lede: '一組讀日文原版，另一組從中文譯本開始。各份指南都可以用自己的語言介紹小說。',
    },
    mirror: {
      label: '兩份指南',
      headline: '共用的紀錄。',
      body: '兩個團體共用同一筆作品識別資料，各自選擇先介紹哪個版本。',
      columns: { field: '', zh: '中文指南', ja: '日文指南' },
      rows: [
        { field: '版本', zh: '家用主機譯本', ja: 'PC 原版' },
        { field: '第一站', zh: '譯者筆記', ja: '配音名單' },
        { field: '閱讀順序', zh: '先走畫家路線', ja: '先走船長路線' },
      ],
      /** The row both sites share, set across both columns. */
      shared: { field: '作品', value: 'The Tide Ledger' },
      caption: '兩個讀書會介紹同一部作品的範例。',
    },
    zone: {
      label: 'Zone',
      headline: '讓新讀者知道從哪裡開始。',
      items: [
        { title: '簡介', body: '註明故事名稱和指南適合的讀者。' },
        { title: '版本', body: '列出各組使用的版本。' },
        { title: '路線筆記', body: '討論後續選擇前先提醒讀者。' },
        { title: '來源', body: '連結建議所依據的署名和版本資訊。' },
        { title: '下一步', body: '權限允許時，引導讀者前往讀書會的討論。' },
      ] as Item[],
    },
    space: {
      label: '前往何處',
      headline: '為問題找對地方。',
      items: [
        { title: '專區', body: '閱讀精選主題介紹。' },
        { title: '社群', body: '與團體成員討論路線。' },
        { title: '維基', body: '檢視署名的來源。' },
        { title: '收藏庫', body: '為在意的版本保留個人紀錄。' },
      ] as Item[],
    },
    community: {
      label: '讀書會',
      headline: '分享對下一位讀者有幫助的資訊。',
      items: [
        { title: '討論', body: '說明團體已讀完哪些路線。' },
        { title: '評論', body: '評論翻譯時，註明所用的修補程式。' },
        { title: '閱讀順序', body: '說明為什麼先走畫家路線。' },
        { title: '個人筆記', body: '別把自己的結局清單放進公開指南。' },
      ] as Item[],
    },
    script: {
      text: '同一地點可以有',
      more: '不只一個名字。',
      body: '保留各版本的拼法。核對日文原文的人和閱讀譯本的人，可能需要不同線索。',
    },
    creators: {
      label: '給貢獻者',
      headline: '將指南連到署名。',
      body: '附上團隊名稱和實際採用的修補說明。另一個團體即使推薦不同版本，也能核對出處。',
    },
    finale: '核對其他領域的版本和相容性。',
  },
};

export type VnStrings = typeof strings;

export default {
  id: 'visual-novels',
  base: '/visual-novels/',
  name: '視覺小說',
  theme: { kind: 'visual-novels' },
  next: 'mcp',
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: meta(
        '為你的視覺小說尋找翻譯',
        '比較虛構視覺小說各發行版本和修補程式的語言、平台與涵蓋範圍。',
      ),
    },
    {
      slug: 'releases',
      label: '發行版本',
      meta: meta(
        '核對語言修補程式需要的版本',
        '分辨譯名、試玩版與適用於特定遊戲版本的完整修補程式。',
      ),
    },
    {
      slug: 'translations',
      label: '譯本',
      meta: meta(
        '比較兩個修補程式的涵蓋範圍',
        '核對譯文每次修訂的譯者、對應遊戲本體與收錄路線。',
      ),
    },
    {
      slug: 'characters',
      label: '角色',
      meta: meta(
        '跨語言核對角色署名',
        '根據場景和發行版本追查譯名或配音員署名，避免透露另一條路線的劇情。',
      ),
    },
    {
      slug: 'spoilers',
      label: '劇透',
      meta: meta(
        '撰寫保留結局懸念的路線攻略',
        '選擇要告訴新讀者的內容，以及在哪裡為另一條路線加上劇透警告。',
      ),
    },
    {
      slug: 'wiki',
      label: '維基',
      meta: meta(
        '引用視覺小說場景',
        '提供發行版本、修補程式、路線和選擇，讓讀者用自己的遊戲核對台詞。',
      ),
    },
    {
      slug: 'zones',
      label: '社群',
      meta: meta(
        '比較兩個社群的閱讀指南',
        '看看使用不同語言的團體如何向各自的讀者介紹同一部視覺小說。',
      ),
    },
  ],
  strings,
} satisfies MiniSite<VnStrings>;
