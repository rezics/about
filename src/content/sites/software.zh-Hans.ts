import type { MiniSite } from '../schema';
import type { SoftwareStrings } from './software';

const site = {
  id: 'software',
  base: '/software/',
  name: '软件',
  theme: { kind: 'software' },
  next: 'visual-novels',
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: '比较软件发行版',
        description:
          '按设备核对版本，查看功能依据，区分应用本身和电脑上的副本。',
      },
    },
    {
      slug: 'catalogue',
      label: '发行版',
      meta: {
        title: '选择合适的软件发行版',
        description:
          '比较一款虚构编辑器五个版本的发布说明、日期和平台。了解哪些细节属于应用本身。',
      },
    },
    {
      slug: 'compatibility',
      label: '相容性',
      meta: {
        title: '核对所用设备的兼容性',
        description:
          '通过完整示例了解为什么测试版试用成功，稳定版却仍有待确认。',
      },
    },
    {
      slug: 'reviews',
      label: '评价',
      meta: {
        title: '在评论中注明软件发行版',
        description:
          '描述一次发布任务、试用的版本、运行环境，以及其他读者能复现的部分。',
      },
    },
    {
      slug: 'updates',
      label: '更改',
      meta: {
        title: '更新前阅读发布说明',
        description:
          '追踪已安装的编辑器与拟升级版本之间的变化。切换前检查插件是否缺失。',
      },
    },
    {
      slug: 'publishing',
      label: '软件包',
      meta: {
        title: '规划软件包更新',
        description:
          '核对依赖项和许可依据，在项目快照中保留选择，再比较下一个发行版。',
      },
    },
    {
      slug: 'connections',
      label: '关联',
      meta: {
        title: '追踪软件依赖',
        description:
          '追查翻译包所需的版本，区分随附内容、必需软件和可选工具。',
      },
    },
  ],
  strings: {
    common: { nextPage: '下一页', nextSite: '下一个网站', sample: 'Proofroom 为虚构软件。逐一选择系统，比较相同的三个发行版。日期表示测试者打开示例章节的时间。', go: '比较发行版' },
    pictures: {
      hero: { name: 'hero', alt: '深青色纸片一张张错开放置，像扇子一样展开，最上面一张是淡蓝色。' },
      versions: { name: 'versions', alt: '三张深青色纸封依次排开，各自用一条灰蓝色纸带束住。' },
      holes: { name: 'holes', alt: '一张深青色的纸上打着整齐的圆孔，其中几个位置没有打穿。' },
      slit: { name: 'slit', alt: '一张深青色纸片穿过灰蓝色纸上的一道切口。' },
      tabs: { name: 'tabs', alt: '深青色纸片用两条纸扣分别连起一张芥黄色纸和一张浅绿色纸。' },
    },
    states: { compatible: '兼容', incompatible: '不兼容', unknown: '未知', stale: '已过期', unavailable: '无法获取' },
    channels: { stable: '稳定版', beta: '测试版' },
    sample: {
      program: 'Proofroom',
      releases: [
        { version: '4.1', channel: 'beta', date: '2026-10-06', platforms: '系统 A · 系统 B · 系统 C', note: '新增分屏视图，方便对照原文核对译文。' },
        { version: '4.0', channel: 'stable', date: '2026-08-25', platforms: '系统 A · 系统 B · 系统 C', note: '新增项目工作区，停止支持旧版批注插件格式。' },
        { version: '3.2', channel: 'stable', date: '2026-03-17', platforms: '系统 A · 系统 B · 系统 C', note: '新增移动版，改进长章节内的搜索。' },
        { version: '3.1', channel: 'stable', date: '2025-11-04', platforms: '系统 A · 系统 B' },
        { version: '3.0', channel: 'stable', date: '2025-06-10', platforms: '系统 A · 系统 B' },
      ],
      environments: [
        { name: '系统 A · 64 位', short: 'A 64' },
        { name: '系统 A · 32 位', short: 'A 32' },
        { name: '系统 B · 64 位', short: 'B 64' },
        { name: '系统 C · 移动端', short: 'C 移动' },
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
        label: '软件',
        headline: '为项目选择版本。',
        lede: '译者需要适用于 64 位系统 A 和系统 B 的稳定版编辑器。最新三个发行版中，只有一个有两个系统的测试结果。试试开发中的软件比较功能。',
      },
      pages: {
        label: '发行版指南',
        headline: '查看升级会改变什么',
        lines: {
          catalogue: '选择应用或具体版本',
          compatibility: '阅读标有日期的测试结果',
          reviews: '描述试过的任务',
          updates: '查看 3.2 之后的变化',
          publishing: '审核依赖方案',
          connections: '追查内容包需要的软件',
        },
      },
      compatibility: {
        label: '兼容性',
        headline: '一次测试只能回答一部分问题',
        lead: '这三个发行版中，只有 3.2 既是稳定版，又在两个 64 位系统上测试成功。团队可以继续使用它，同时安排人在系统 B 上测试 4.0。批注插件仍需单独测试。',
        link: '阅读测试记录',
      },
      statement: {
        text: '缺少结果，问题就还没有答案。',
        sub: '再做一次测试才能确定。',
      },
      program: {
        label: '比较条目',
        headline: '并排查看依据',
        items: [
          { title: '从两个条目开始', body: '在“比较”中，两侧分别输入名称或粘贴公开条目链接或 ID。选定比较对象前，先核对发布者和版本。' },
          { title: '选对层级', body: '比较许可协议和服务时选择应用。比较版本号、组件和发布说明时选择具体发行版。' },
          { title: '设置要求', body: '为关注的字段选择“比较值”，或选定所需的一个值。无关字段保留“跳过”。' },
          { title: '阅读来源', body: '选择“显示来源”，再选“为什么是这个值”。商店页面可能列出平台。功能请查对应发行版的文档。' },
          { title: '分享问题', body: '“复制链接”保留顺序、视图和要求。每次访问都会检查当前公开记录，因此同事可能看到更新的答案。' },
          { title: '保留查看结果', body: '导出文本，保留审核过的值。文件中的来源链接仍可能变更或失效。' },
        ],
      },
      neighbours: {
        label: '相关工具',
        headline: '双向追查依赖关系',
        lead: '从扩展查起，看看它需要哪个程序。从程序查起，看看升级后哪些扩展可能失效。',
        link: '追查依赖项',
        tiles: [
          { kind: 'games', line: '为游戏发行版匹配模组' },
          { kind: 'mcp', line: '检查助手的工具' },
          { kind: 'skills', line: '阅读任务指南' },
          { kind: 'apis', line: '比较 API 版本' },
        ],
      },
      closing: '将比较结果带回项目。',
    },

    catalogue: {
      hero: {
        headline: '按包含的内容选择发行版。',
        lede: '翻译团队既需要批注插件，又需要移动端访问。单看版本号，无法确定两者是否兼备。',
      },
      releases: {
        label: '发布历史',
        headline: '一款编辑器的五个发行版',
        lead: '虚构编辑器 Proofroom 在 3.2 版加入了移动端支持。4.0 版有更新的工作区，却不再支持团队所用的插件格式。汇总信息前，先逐行看清楚。',
      },
      list: {
        caption: 'Proofroom 为虚构软件。表中列出各发行公告提到的平台。',
        columns: ['版本', '发布渠道', '日期', '平台'],
        points: [
          { title: '发布渠道', body: '团队需要稳定版。4.1 测试版可以展示某项功能，稳定构建却可能还没有。' },
          { title: '版本', body: '团队用过 3.2。从这里往后读变更说明，也要留意停止支持的内容。' },
          { title: '平台', body: '每行都有系统 A。选择具体构建前，核对处理器架构和受测任务。' },
        ],
      },
      statement: {
        text: '发布者列出了平台。',
        sub: '团队仍需试用自己的插件。',
      },
      identity: {
        label: '身份',
        headline: '判断应打开哪个条目',
        rows: [
          { title: '应用', body: '从 Proofroom 查看项目名称、开发者和许可协议。其他注册表中的相似名称需要另行查证。' },
          {
            title: '发行版',
            body: '打开 3.2 查看首个移动版及可用文件。其他构建可能有不同的组件。',
          },
          { title: '个人副本', body: '用书库记下已有或想要的发行版。保存的条目无法说明目前已安装哪些文件。' },
          { title: '安装', body: '对支持的软件，Launcher 可以管理本机安装。两个工作文件夹可以指向同一目录条目。' },
        ],
      },
      browse: {
        label: '要求',
        headline: '在“比较”中核对两者',
        lead: '使用 3.2 和 4.0 的确切发行版链接。选择“要求”，再选可能影响团队工作的字段。',
        points: [
          { title: '比较组件', body: '并排核对组件列表和版本标签。如果插件单独分发，检查它自己的要求。' },
          { title: '阅读两份说明', body: '用“两个条目”查看共有细节。选择“不同的值”重点查看变化。一侧显示的字段，在另一条记录中可能缺失。' },
          { title: '确认决定', body: '阅读每项说法依据的发布说明。迁移团队项目前先单独测试插件。' },
        ],
      },
      closing: '找到对应发行版的依据。',
    },

    compatibility: {
      hero: {
        headline: '检查实际使用的系统。',
        lede: '发行页列出了系统 A，同事也说启动成功。采信之前，先确认对方是否在同样的处理器上试过同一构建。',
      },
      anatomy: {
        label: '一条实测',
        headline: '描述别人可以复现的结果',
        lead: '本例中，测试者在系统 A 上启动虚构编辑器 Proofroom，打开一章示例。下列结果只涵盖这项任务。',
        rows: [
          { title: '任务', body: '打开提供的章节，确认第一段出现在编辑器中。' },
          { title: '方法', body: '从全新配置开始。打开同一文档，重试前记录所有警告。' },
          { title: '环境', body: '记录系统版本、处理器和相关设置。64 位版成功，32 位构建仍可能未经测试。' },
          { title: '文件', body: '注明版本和安装程序的来源。如果提供了校验和，其他测试者可以据此核对使用的文件内容。' },
          { title: '日期', body: '操作系统更新可能改变结果。除发布日期外，也要注明测试日期。' },
          { title: '局限', body: '测试者从未打开批注插件。承诺可用前，请单独测试。' },
        ],
      },
      states: {
        label: '测试日志',
        headline: '看懂表格里的空白',
        lead: '先看系统 B 那一行。最新发行版有成功结果，旁边的稳定版在本例中没有结果。',
        body: {
          compatible: '所示日期，编辑器在该环境下打开了示例章节。',
          incompatible: '测试者能用这个发行版和配置复现故障。',
          unknown: '本例没有该组合的结果。',
          stale: '测试后系统发生了变化。采信旧结果前请重新检查。',
          unavailable: '本例未提供适合该组合的构建。',
        },
        caption: 'Proofroom 为虚构软件。日期指示例章节的测试日期，并非发布日期。',
        corner: '环境',
      },
      conditions: {
        label: '选择版本',
        headline: '在同一发行版上核对所有要求',
        lead: '团队要找 4.0 或更高的稳定版，且在 64 位系统 B 上测试成功。',
        example: '两个候选版本进入最后核对阶段。',
        candidates: [
          { title: '4.1 测试版', body: '系统 B 成功打开了章节。该发行版仍是测试版。' },
          { title: '4.0 稳定版', body: '这是稳定版。系统 A 测试成功，无法说明系统 B 的情况。' },
        ],
        result: '两个候选版本都未满足全部三项要求。可以在系统 B 上测试 4.0，如果团队能推迟升级，也可以继续用 3.2。',
      },
      statement: {
        text: '缺失的结果可能影响选择，',
        sub: '但无法证明软件运行失败。',
        note: '保留决策依据。如果团队后来测试了 4.0，请对照最初的要求检查结果。',
      },
      closing: '比较发行信息，追查来源。',
    },

    reviews: {
      hero: {
        headline: '点评用过的版本。',
        lede: '为长篇翻译挑选编辑器的人，需要知道你用哪个版本打开了书稿，批注有没有保留下来。',
      },
      rules: {
        label: '目标',
        headline: '把评论写在能帮到人的地方',
        facts: [
          { title: '应用整体', body: '如果你关注项目多年，可以谈谈编辑器整体。注明实际试过哪些发行版。' },
          { title: '单个发行版', body: '如果介绍的是 3.2 的移动版，请选 3.2。即使 4.0 已推出，该版本的评分仍有用。' },
          { title: '特定受众', body: '社团可能根据译者需求评价工具。与更大范围的评分比较前，核对问题和受众。' },
        ],
      },
      anatomy: {
        label: '示例',
        headline: '让其他译者用得上的评论',
        lead: '假设一位评论者用练习章节测试虚构编辑器 Proofroom。',
        points: [
          { title: '设置', body: '“我在一台运行 64 位系统 A 的电脑上打开 Proofroom 3.2，启用了旧版批注插件。”' },
          { title: '任务', body: '“我给两段文字加上批注，关闭章节再打开。两条批注仍指向正确的行。”' },
          { title: '评价', body: '“这足以满足我们桌面端的审校需要。打算在火车上用的话，我还是会先试试移动版。”' },
        ],
      },
      statement: {
        text: '结果只涵盖桌面端的两条批注。',
        sub: '移动端的情况仍待确认。',
      },
      picks: {
        label: '阅读评论',
        headline: '判断是否适用于自己的工作',
        rows: [
          { title: '哪个发行版', body: '查找具体版本、发布渠道和平台。' },
          { title: '哪项任务', body: '成功启动无法说明批注保存得如何。' },
          { title: '哪种比较', body: '4.0 的评论可能描述了相对 3.2 的变化。看看评论者在哪个环节试过两个版本。' },
          { title: '哪个问题', body: '易用性评分和计时测量回答的是不同问题。' },
          { title: '哪些读者', body: '如有信息，请查看评分群体和人数。平均分被隐藏，无法据此断定无人投票。' },
        ],
      },
      closing: '选好发行版再权衡评论。',
    },

    updates: {
      hero: {
        headline: '从已安装版本往后读。',
        lede: '新版本可能在同一次更新中新增一项功能，又移除另一项。追查团队在用的批注插件会受到什么影响。',
      },
      levels: {
        label: '升级计划',
        headline: '比较 3.2 和 4.0',
        lead: '用虚构编辑器 Proofroom 演练。团队想用项目工作区，却依赖一个为 3.2 开发的插件。',
        rows: [
          { title: '确认安装版本', body: '核对应用显示的版本。商店页面可能已经在介绍下一个版本。' },
          { title: '查找变化', body: '阅读 4.0 说明中关于插件格式的部分。新工作区听起来很实用，还要看看这个版本移除了什么。' },
          { title: '检查依赖项', body: '找到插件自身的发布说明。查找支持新格式并保留已有批注的版本。' },
          { title: '选择测试', body: '用拟采用的组合打开示例章节的副本。迁移项目前，核对批注及其位置。' },
        ],
      },
      targets: {
        label: '依据',
        headline: '区分这些日期',
        rows: [
          { title: '公告', body: '计划更新日期告诉团队何时开始检查。' },
          { title: '发行版', body: '发布者说明各平台实际推出了什么。' },
          { title: '测试', body: '团队成员可以确认特定插件在受测机器上成功加载。' },
          { title: '安装', body: '每位成员自行决定何时更改自己的副本。两个人可能使用不同的发行版工作。' },
        ],
      },
      changelog: {
        label: '更新说明',
        headline: '查看编辑器自身的历史',
        lead: '从 3.2 开始往上读。4.0 说明解释了团队为何需要单独检查插件。',
        more: '测试版新增分屏视图。这里没提到恢复对旧插件格式的支持。',
        caption: '虚构编辑器 Proofroom 的发布说明示例。',
        start: '已安装版本',
      },
      statement: {
        text: '分屏视图可以等等。',
        sub: '团队得先保住批注。',
      },
      closing: '用相同要求核对下一个版本。',
    },

    publishing: {
      hero: {
        headline: '规划软件包更新。',
        lede: '翻译团队想更换批注插件。在任何人改动安装之前，依赖方案就能显示新包需要哪个编辑器版本。',
      },
      record: {
        label: '软件包示例',
        headline: '核对拟采用的替代品',
        lead: '假设 Proofroom 4.0 要求新插件格式。维护者提供了名为 Margins 的替代品。结合发布者的文件详情阅读要求。',
        caption: '本例的软件、软件包、文件和条款均为虚构。',
        fields: [
          { title: '软件包', body: 'Margins' },
          { title: '发行版', body: '2.1' },
          { title: '用途', body: '为译文段落添加批注' },
          { title: '宿主要求', body: 'Proofroom 4.0' },
          { title: '已包含', body: '批注面板和示例章节' },
          { title: '可选', body: '第二本词典' },
          { title: '发布者提供的依据', body: '2.1 的发布说明和文件列表' },
          { title: '缺失的依据', body: '词典的校验和' },
          { title: '待解问题', body: '插件能重新打开旧格式的笔记吗？' },
        ],
      },
      steps: {
        label: '依赖方案',
        headline: '下载前审核选择',
        steps: [
          { title: '打开软件包', body: '在目录中查看所选发行版。区分随附内容和需要另行获取的内容。' },
          { title: '解析依赖项', body: '在“依赖方案”中将可用发行版与现有软件对照。自行确认已安装的版本。' },
          { title: '决定附加内容', body: '选择可选组件。项目需要时锁定具体发行版。只有愿意考虑替换时才允许备选方案。' },
          {
            title: '重新解析',
            body: '检查冲突、缺失的依赖项和跳过的组件。“保存版本锁定”会保留选定的软件包和发行版 ID。',
          },
          { title: '保存快照', body: '如有“文件和许可协议”，请先审核。下载项目快照，将选择结果与现有文件和许可依据一并保存。' },
        ],
        note: '规划功能仍在开发中，不会改动现有安装。首个公开版本不含付费分发。',
      },
      licence: {
        label: '文件和许可协议',
        headline: '为每个组件保留对应条款',
        lead: '即使插件附有词典链接，词典也可能有独立的发布者和条款。',
        points: [
          { title: '逐一阅读许可协议', body: '核对具体版本、范围和来源。决定如何分发项目前，记下任何缺漏。' },
          { title: '审核署名', body: '为已完成依赖解析的项目选择“审核署名”。对照原始来源逐行核对，只纳入审核过的署名。' },
          { title: '将文件保存在一起', body: '将署名表与项目快照一起保存。即使所有文件一致，条款变化也可能需要重新审核。' },
        ],
      },
      lock: {
        label: '项目历史',
        headline: '比较下一个方案',
        lead: '在相同的目录环境下，从同一软件包或它的另一发行版打开之前的项目。',
        points: [
          { title: '选择早先的快照', body: '使用原始 JSON 文件。它仍在你的设备上。' },
          { title: '确认本地版本', body: '快照保留了所需的运行时版本范围。检查电脑目前实际安装的版本。' },
          { title: '解析新选择', body: '如果新运行时与编辑器冲突，先保留早先的记录，再决定改什么。' },
          { title: '检查变更的文件', body: '有校验和时请比较。仅凭文件名和大小相同，无法认定文件一致。' },
        ],
      },
      statement: {
        text: '保存的方案记录了选择。',
        sub: '机器上可能还在运行昨天的构建。',
        note: '审完方案，先用章节副本测试新插件，再更改团队的安装。',
      },
      maintenance: {
        label: '维护',
        headline: '为下次更新留下有用的依据',
        rows: [
          { title: '版本', body: '分别发布软件包和宿主的变更说明。' },
          { title: '依赖项', body: '注明哪些组件随附、哪些必需、哪些可选。' },
          { title: '文件', body: '写明具体文件，尽可能添加校验和，标明镜像站。' },
          { title: '演职人员', body: '为每份许可协议保留创作者、发行版和来源。发布署名前补齐缺失信息。' },
        ],
      },
      closing: '审核完整的软件包方案。',
    },

    connections: {
      hero: {
        headline: '从翻译包追查宿主。',
        lede: '编号 3.1 的翻译包可能要求游戏版本 1.0。判断是否适用前，先找到具体的游戏发行版。',
      },
      relations: {
        label: '要求',
        headline: '从平台和语言开始',
        lead: '查看游戏的“发行版”是否列出内置译文。如果没有，保留所选平台，显示全部语言，检查该发行版列出的内容包。',
        rows: [
          { title: '必需软件', body: '译文可能需要特定游戏发行版和加载器。按翻译包的要求查找两者。' },
          { title: '随附文件', body: '如果包中已包含字体，重新分发前确认创作者和条款。' },
          { title: '可选附加内容', body: '词典可能对读者有帮助，启动游戏却未必需要。' },
          { title: '冲突', body: '两个补丁可能替换同一个文件。核对这个组合与发行版的相关依据。' },
          { title: '备选方案', body: '新版游戏可能已包含目标语言。添加独立翻译包前，先检查已有内容。' },
        ],
      },
      kinds: {
        label: '游戏之外',
        headline: '看看每个工具有何用途',
        rows: [
          {
            kind: 'games',
            line: '查找匹配的游戏',
            body: '核对版本、平台和所含语言。补丁可以有自己的发行版本号。',
          },
          {
            kind: 'mcp',
            line: '查看可用工具',
            body: '如果主机提供相应工具，助手可以通过主机查看目录条目。',
          },
          { kind: 'skills', line: '阅读任务指南', body: '说明可以指明该查哪个发行版，缺少依据时又应在哪里停下。' },
          { kind: 'apis', line: '查看接口契约', body: '客户端和它调用的 API 可能有不同的发布历史。换版本前请核对两者。' },
        ],
      },
      people: {
        label: '署名',
        headline: '寻找译者',
        lead: '一位译者可能参与过多款游戏和一部小说的翻译。认定两个名字属于同一人前，先追查署名并核对来源。',
      },
      statement: {
        text: '同一位译者可以串联两部作品。',
        sub: '补丁仍然对应特定发行版。',
      },
      closing: '下次核对，从具体版本开始。',
    },
  },
} satisfies MiniSite<SoftwareStrings>;

export default site;
