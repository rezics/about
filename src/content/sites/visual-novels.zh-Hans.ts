import type { Item, Meta, MiniSite, PartId } from '../schema';
import type { Dim, VnRelease, VnStrings } from './visual-novels';

const meta = (title: string, description: string): Meta => ({ title, description });

const releases: VnRelease[] = [
  { id: 'r1', name: '日语原版 1.02', values: { language: 'ja', platform: 'pc', region: 'jp', coverage: 'full' }, translator: '無', source: '無', status: '官方' },
  { id: 'r2', name: '中文主机版', values: { language: 'zh', platform: 'console', region: 'tw', coverage: 'full' }, translator: '发行商', source: '日语原版', status: '官方' },
  { id: 'r3', name: '民间补丁 1.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'partial' }, coverageNote: '共通线和两条路线', translator: 'Quay Circle', source: 'PC 1.02', status: '非官方' },
  { id: 'r4', name: '民间补丁 2.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'full' }, translator: 'Quay Circle', source: 'PC 1.02', status: '非官方' },
  { id: 'r5', name: '英文试玩版', values: { language: 'en', platform: 'pc', region: 'any', coverage: 'trial' }, translator: '发行商', source: '原版', status: '官方' },
  { id: 'r6', name: '手機版', values: { language: 'ja', platform: 'mobile', region: 'tw', coverage: 'full' }, titleLanguage: 'zh', translator: '無', source: '無', status: '官方' },
];

const strings = {
  /** Labels shared by several pages of this site. */
  shared: {
    demo: '示例数据',
    dims: { language: '语言', platform: '平台信息', region: '地区', coverage: '内容完整度' } as Record<Dim, string>,
    columns: { name: '版本', translator: '译者', source: '依据', status: '状态' },
    options: {
      language: { zh: '简体中文', ja: '日语', en: '英语' },
      platform: { pc: '电脑', console: '家用主机', mobile: '手机' },
      region: { jp: '日本地区', tw: '台湾', any: '不限制' },
      coverage: { full: '完整内容', partial: '部分内容', trial: '试玩' },
    } as Record<Dim, Record<string, string>>,
    /** Followed by the name of the condition a release fails. */
    fails: '缺少 · ',
    titleOnly: '仅标题为中文',
    match: '匹配',
    closed: '尚未读到',
    nextPage: '下一页',
    nextSite: '下一个站点',
    nextSiteLine: '比较服务器提供的工具。',
    /** The closing statement on every page of the site. */
    closing: '核对译文对应的版本。',
    releases,
  },

  images: {
    routes: '紫色纸条在暖白色纸面上分岔，一条蓝色分支向右延伸。',
    window: '紫色、蓝色和粉色纸张层层交叠，同一个开口贯穿每一层。',
    thread: '深浅不同的两张紫色纸通过穿孔相连，对应翻译和它的来源。',
    fold: '一条紫色纸带逐段展开，末端仍然折叠着。',
    sites: '同一张紫色纸折成两个独立的小结构，共用相连的底面。',
  },

  landing: {
    hero: {
      headline: '用熟悉的语言读完每条路线。',
      lede: '第一版补丁没译到画家的结局。试试从《The Tide Ledger》的虚构发行版中找出译得更全的一版。',
    },
    match: {
      label: '游戏与补丁',
      headline: '补丁号是补丁自己的版本号。',
      body: 'Quay Circle 的补丁 2.0 翻译了所有路线。它仍需要 PC 原版游戏 1.02。选择前请核对补丁要求。',
      queriesLabel: '繁体中文全文',
      /** A match: the release's name, then its translator and source. */
      answer: '{name} 由 {translator} 翻译，基于 {source}。',
      none: '移动版有中文标题，对白却是日语。',
      caption: '同一故事在三个平台上的结果示例。',
    },
    statement: { text: '包装上的名字', more: '可能是唯一译成你所用语言的部分。' },
    parts: {
      label: '发行版核对清单',
      headline: '核对你打算读的那一版。',
      body: '视觉小说目录仍在开发中。以下线索有助于区分不同发行版。',
      notes: {
        identity: '核对译名对应的原作。',
        editions: '将游戏版本与语言包匹配。',
        names: '对比包装上的标题和正文语言。',
        credits: '在翻译说明中查找团队署名。',
        relations: '从移植版或改编作品追溯到原作。',
        facets: '把平台、语言和覆盖范围记在一起。',
        progress: 'Launcher 中的本地阅读日志对应一份具体的安装。',
        wiki: '引用角色细节时注明发行版和路线。',
      } as Partial<Record<PartId, string>>,
    },
    pagesIndex: {
      label: '更多探索',
      headline: '选定版本之后。',
      rows: {
        releases: '比较发行版',
        translations: '检查补丁覆盖哪些路线',
        characters: '确认配音署名',
        spoilers: '写一条不剧透的提示',
        wiki: '引用引出某句台词的选项',
        zones: '比较两个社团的阅读指南',
      } as Record<string, string>,
    },
    neighbours: {
      label: '改编',
      headline: '看看这条路线之外的画家。',
      body: '同一角色在纸上和屏幕上走了不同的路。以下示例追踪串联它们的线索。',
      items: [
        { kind: 'books', label: '在游戏书中选择路线' },
        { kind: 'anime', label: '追查场景中的录音' },
        { kind: 'manga', label: '读读这一季跳过的章节' },
        { kind: 'games', label: '核对哪个版本包含资料片' },
      ] as { kind: 'books' | 'anime' | 'manga' | 'games'; label: string }[],
    },
  },

  releases: {
    hero: {
      headline: '核对游戏本体。',
      lede: '即使补丁翻译了整个故事，也可能需要旧版游戏。这个例子比较了游戏版本和独立内容包。',
    },
    matrix: {
      label: '发行版示例',
      headline: '找到完整的 PC 版译文。',
      body: '初始条件为 PC 平台的繁体中文全文。对照原版比较两款民间补丁。',
      filtersLabel: '匹配版本',
      any: '不限',
      count: '共 {total} 个版本，{n} 个匹配',
      note: '民间补丁 2.0 需要 PC 版 1.02。选择补丁前，先核对手中的游戏。',
      caption: 'The Tide Ledger · 虚构版本与内容包',
    },
    languages: {
      text: '标题用一种语言，',
      more: '对白却可能用另一种。',
      body: '本例的移动版采用中文标题。游戏本身是日语，所以不在中文文本的搜索结果中。',
    },
    coverage: {
      label: '剧情覆盖范围',
      headline: '看看翻译到哪里结束。',
      body: '一款补丁涵盖开篇和两条路线，另一款还包括画家的结局。',
      items: [
        { title: '完整', body: '译文涵盖该版本中的所有路线。' },
        { title: '部分', body: '第一次选择前，先找找已翻译路线列表。' },
        { title: '试玩', body: '英语试读版到序章结束为止。' },
      ] as Item[],
    },
    status: {
      label: '来源',
      headline: '阅读发布说明。',
      body: '确认内容包的发布者，以及找到的版本是否仍可获取。',
      items: [
        { title: '发行商版本', body: '查看发行商为该平台列出的语言。' },
        { title: '民间补丁', body: '查看团队自己的兼容性说明和源版本。' },
        { title: '已撤回的发行版', body: '旧引用描述的内容包可能已经无法获取。' },
        { title: '已取消的版本', body: '仅凭公告无法确认已有可玩的发行版。' },
      ] as Item[],
    },
    follow: {
      label: '独立内容包',
      headline: '保留平台，放宽语言筛选条件。',
      body: '手册介绍如何选择“显示所有语言”并打开发行版的内容包。单独提供的译文可能不在游戏本体的语言列表里。',
    },
    finale: '比较 Quay Circle 的两款补丁。',
  },

  translations: {
    hero: {
      headline: '第一版补丁有一个结局仍是日语。',
      lede: 'Quay Circle 修订了《The Tide Ledger》的译文。开始画家路线前，先比较团队的第一版和第二版补丁。',
    },
    lineage: {
      label: '翻译署名',
      headline: '主机版由发行商提供。',
      body: '发行商的版本包含中文文本。PC 版译文来自民间团队。语言相同，措辞和所需文件却可能不同。',
    },
    record: {
      label: '补丁说明',
      headline: '除了版本号，还要往下读。',
      items: [
        { title: '团队', body: 'Quay Circle 翻译了 PC 版。' },
        { title: '游戏本体', body: '两款补丁都注明日语 PC 版 1.02。' },
        { title: '范围', body: '补丁 1.0 翻译了共通线和两条角色线。' },
        { title: '修订', body: '补丁 2.0 补上了画家的结局。它仍使用早先的游戏发行版。' },
      ] as Item[],
    },
    reviews: {
      text: '点评译文时，',
      more: '以你实际读过的版本为准。',
      body: '如果后来的补丁改了某处措辞，请注明所谈措辞的出处版本。',
    },
    several: {
      label: '版本',
      headline: '两位读者记得的台词可能不同。',
      body: '更正引文前，比较两人使用的语言包和游戏本体。那句话可能出自主机版译文。',
    },
    teams: {
      label: '翻译团队',
      headline: '让下一位读者有据可查。',
      items: [
        { title: '署名', body: '注明负责该版本的个人或团队。' },
        { title: '要求', body: '注明测试过的平台和游戏版本。' },
        { title: '覆盖范围', body: '说明译了哪些路线和附加内容。' },
        { title: '更正', body: '标明改动涉及的段落和版本。' },
      ] as Item[],
    },
    finale: '从译名查到配音署名。',
  },

  characters: {
    hero: {
      headline: '找到昵称背后的声音。',
      lede: '船长在信上署了一个名字，在码头却回应另一个称呼。配音表里写的是哪个角色？',
    },
    variants: {
      label: '登场',
      headline: '核对这一幕是谁在说话。',
      body: '不同人物可以同名。判断两条署名是否指同一角色前，比较每次登场的情形。',
      items: [
        { title: '码头上', body: '船长从画家手里接过信。' },
        { title: '译文中', body: '船员用昵称称呼船长。' },
        { title: '移植版中', body: '主机版的同一幕换了配音演员。' },
      ] as Item[],
      caption: '《The Tide Ledger》示例。请核对实际听到的版本所附的配音表。',
    },
    names: {
      label: '名称',
      headline: '别在配音表里提前透露后面的情节。',
      body: '开场时用的昵称可以帮助初读者。到后面某个结局才揭晓的名字，需要加上提醒。',
      columns: { kind: '名称类型', language: '语言', where: '出现于', spoiler: '剧透' },
      rows: [
        { kind: '本名', language: '日文', where: '开场', spoiler: '无剧透' },
        { kind: '中文譯名', language: '繁体中文', where: '主机版', spoiler: '无剧透' },
        { kind: '暱稱', language: '日文', where: '共通线', spoiler: '无剧透' },
      ],
      hidden: { kind: '真名', spoiler: '第二条路线揭晓' },
      caption: '按读者遇到名字的时间分组的示例。',
    },
    credits: {
      label: '演员阵容',
      headline: '追查角色和发行版。',
      body: [
        '将角色与配音表中列出的演员对照。移植版可能更换演员，或给原本没有配音的场景加入人声。',
        '同一个人也可能写剧本、为书画插图，或出演另一部改编作品。逐一核对其在各部作品中的分工。',
      ],
    },
    query: {
      label: '核对署名',
      headline: '将场景与正确角色匹配。',
      body: '假设署名写的是围红围巾的水手。码头上另一个角色也穿着同样的颜色。',
      items: [
        { title: '角色匹配', body: '场景中，围红围巾的水手送来了信。' },
        { title: '角色不同', body: '穿红外套的乘客站在水手身后。' },
      ] as Item[],
      caption: '画面线索能缩小查找范围，署名中的角色有助于最终确认。',
    },
    finale: '让读者自己发现船长的另一个名字。',
  },

  spoilers: {
    hero: {
      headline: '提示说到选择处就好。',
      lede: '想走画家路线的玩家需要知道该留哪封信。信里的名字可以稍后再说。',
    },
    fold: {
      label: '剧透',
      headline: '把解释留到后面。',
      body: '在选择附近给出第一条提示。解释另起一节，注明路线，明确提醒剧透。',
    },
    route: {
      label: '攻略示例',
      headline: '初到码头。',
      here: '你读到这里',
      nodes: [
        { name: '序章', fact: '' },
        { name: '共通线', fact: '画家递给你一封信。' },
        { name: '选项', fact: '' },
        { name: '第一条路线', fact: '你没有拆开信封。' },
        { name: '第一个结局', fact: '' },
        { name: '第二条路线', fact: '船长在信上署名。' },
        { name: '最终结局', fact: '画家归来。' },
      ],
      /** Index of the reader's position in `nodes`. */
      at: 3,
      caption: '本例隐藏第一条路线之后的细节。',
      rules: [
        { title: '开篇', body: '介绍画家时别透露信的内容。' },
        { title: '选择', body: '告诉读者哪个选项能开启这条路线。' },
        { title: '结局', body: '解释后续情节前，先提醒读者。' },
        { title: '其他路线', body: '单独介绍第二条路线。走完一条路线，其他路线仍可探索。' },
      ] as Item[],
    },
    votes: {
      label: '描述',
      headline: '有用的标签也可能泄露惊喜。',
      body: '考虑这个词是否有助于读者选择作品，以及过早看到它会不会剧透。',
      columns: { tag: '标签', fit: '有帮助', spoiler: '剧透' },
      rows: [
        { tag: '港口背景', fit: '是', spoiler: '不会' },
        { tag: '多重结局', fit: '是', spoiler: '不会' },
      ],
      hidden: { fit: '是', spoiler: '第二条路线后揭晓' },
      caption: '编辑为这份虚构指南做出的选择。',
    },
    filters: {
      label: '读者笔记',
      headline: '从最概括的描述开始。',
      body: [
        '“一部有多个结局的海滨悬疑故事”能让新读者知道故事的大致类型。',
        '把谜团背后的人名放在后面，留给读完那条路线的人。',
      ],
    },
    apart: {
      text: '提醒可以注明路线，',
      more: '同时保留结局的悬念。',
      body: '玩家可能已经看过一个结局，仍想自行探索其余结局。',
    },
    readings: {
      label: '读书小组',
      headline: '约好读到哪里。',
      body: '初读小组可以读到共通线结束。另一个小组可能讨论全部结局。每场讨论开头都要注明范围。',
    },
    finale: '引用台词时，别把它写进标题。',
  },

  wiki: {
    hero: {
      headline: '让读者能找回那句台词。',
      lede: '画家的回答会随先前的选择变化。引用时注明发行版和路线，方便别人核对场景。',
    },
    steps: {
      label: '来源笔记',
      headline: '从你读的那一版开始。',
      items: [
        { title: '确认发行版', body: '注明平台、游戏本体版本和语言。' },
        { title: '注明补丁', body: '如果文本来自独立语言包，补上翻译团队和版本。' },
        { title: '描述路线', body: '写明之前哪个选择改变了这句回答。' },
        { title: '找到场景', body: '根据第几天、地点和说话人定位台词。' },
        { title: '核对说法', body: '提议修正前，对照段落和现有引用。' },
      ] as Item[],
    },
    locator: {
      label: '来源示例',
      headline: '码头上的信。',
      body: '使用同一发行版的读者可以循着这些线索找到对话。',
      fields: [
        { label: '游戏', value: 'PC 1.02', code: true },
        { label: '译本', value: 'Quay Circle 2.0', code: true },
        { label: '场景', value: '第三天，码头上', code: false },
        { label: '选择', value: '保留未拆封的信', code: false },
      ],
      caption: '《The Tide Ledger》示例。选项不同，回答也可能不同。',
    },
    local: {
      text: '台词是依据。',
      more: '含义可以讨论。',
      body: [
        '写明这个版本里画家说了什么。',
        '在讨论中解释你对回答的理解。',
        '如果另一种译文改变了含义，单独注明其来源。',
      ],
    },
    zone: {
      label: 'Wiki',
      headline: '提出其他读者能核实的修正。',
      body: [
        '在“详情”中查看现有来源。如果条目标错了译者，对照发布说明核实所列姓名。',
        '在提案中引用相关版本。到“历史记录”跟进进度。',
      ],
    },
    finale: '比较两个社区如何解释同一幕。',
  },

  zones: {
    hero: {
      headline: '两个社团，两种读法，同一个故事。',
      lede: '一组读日语原版，另一组从中文译本开始。每份指南都能用自己的语言介绍这部小说。',
    },
    mirror: {
      label: '两份指南',
      headline: '共同使用的记录。',
      body: '小组共用同一作品标识，自行选择先介绍哪个版本。',
      columns: { field: '', zh: '中文指南', ja: '日语指南' },
      rows: [
        { field: '版本', zh: '主机版译本', ja: 'PC 原版' },
        { field: '第一站', zh: '译者笔记', ja: '配音表' },
        { field: '阅读顺序', zh: '先走画家线', ja: '先走船长线' },
      ],
      /** The row both sites share, set across both columns. */
      shared: { field: '作品', value: 'The Tide Ledger' },
      caption: '两个读书小组介绍同一部作品的示例。',
    },
    zone: {
      label: 'Zone',
      headline: '给新读者一个起点。',
      items: [
        { title: '简介', body: '注明故事名称和指南面向的读者。' },
        { title: '版本', body: '列出每个小组使用的版本。' },
        { title: '路线提示', body: '讨论之后的选择前，先提醒读者。' },
        { title: '来源', body: '链接到建议所依据的署名和发布说明。' },
        { title: '下一步', body: '权限允许时，指向社团的讨论。' },
      ] as Item[],
    },
    space: {
      label: '去哪里',
      headline: '按问题选择去处。',
      items: [
        { title: 'Zone', body: '阅读精心编写的主题介绍。' },
        { title: 'Realm', body: '和小组成员讨论路线。' },
        { title: 'Wiki', body: '查看署名的来源。' },
        { title: '书库', body: '为自己关心的版本保留个人记录。' },
      ] as Item[],
    },
    community: {
      label: '读书小组',
      headline: '分享对下一位读者有帮助的信息。',
      items: [
        { title: '讨论', body: '说明小组已经读完哪些路线。' },
        { title: '评论', body: '评价翻译时，注明依据的补丁。' },
        { title: '阅读顺序', body: '解释为什么先走画家路线。' },
        { title: '个人笔记', body: '自己的结局清单不必放进公开指南。' },
      ] as Item[],
    },
    script: {
      text: '同一个地方',
      more: '可以有多个名字。',
      body: '保留每个版本的地名写法。核对日语原文的读者和阅读译本的人，可能需要不同的线索。',
    },
    creators: {
      label: '给贡献者',
      headline: '把指南关联到署名。',
      body: '注明团队名称和实际使用的补丁说明。即使另一个小组推荐的是不同版本，也可以核实引用。',
    },
    finale: '了解其他领域如何核对版本与兼容性。',
  },
};

export default {
  id: 'visual-novels',
  base: '/visual-novels/',
  name: '视觉小说',
  theme: { kind: 'visual-novels' },
  next: 'mcp',
  pages: [
    {
      slug: '',
      label: '总览',
      meta: meta(
        '为视觉小说查找译本',
        '比较虚构视觉小说各发行版和补丁的语言、平台及覆盖范围。',
      ),
    },
    {
      slug: 'releases',
      label: '发行版本',
      meta: meta(
        '核对语言补丁所需的版本',
        '区分译名、试玩版和适用于特定游戏发行版的完整补丁。',
      ),
    },
    {
      slug: 'translations',
      label: '译本',
      meta: meta(
        '比较两个补丁的覆盖范围',
        '核对译文每次修订的译者、游戏本体和所含路线。',
      ),
    },
    {
      slug: 'characters',
      label: '角色',
      meta: meta(
        '跨语言核对角色署名',
        '用场景和发行版追查译名或配音演员署名，同时避免透露另一条路线的情节。',
      ),
    },
    {
      slug: 'spoilers',
      label: '剧透',
      meta: meta(
        '写一份不透露结局的路线攻略',
        '决定告诉新读者哪些信息，以及在哪里为另一条路线加上剧透提醒。',
      ),
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: meta(
        '引用视觉小说中的场景',
        '提供发行版、补丁、路线和选项，方便读者在自己的游戏里核对台词。',
      ),
    },
    {
      slug: 'zones',
      label: '社区',
      meta: meta(
        '比较两个社区的阅读指南',
        '看看使用不同语言的小组如何向各自的读者介绍同一部视觉小说。',
      ),
    },
  ],
  strings,
} satisfies MiniSite<VnStrings>;
