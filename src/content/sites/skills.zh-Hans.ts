import type { MiniSite } from '../schema';
import type { SkillsStrings } from './skills';

const skills = {
  id: 'skills',
  base: '/skills/',
  name: '智能体技能',
  theme: { kind: 'skills' },
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: '为 REZICS 智能体选择技能',
        description:
          '借助三项 REZICS 技能，从聊天导出文件整理出私人笔记。核对原始依据，决定助手应该在哪里停下。',
      },
    },
    {
      slug: 'directory',
      label: '攻略',
      meta: {
        title: '查找 REZICS 智能体指南',
        description:
          '根据任务选择 REZICS 指南，查看主机提供了哪些工具。',
      },
    },
    {
      slug: 'versions',
      label: '文件',
      meta: {
        title: '阅读技能文件并比较修订版',
        description:
          '查看 SKILL.md 示例，检查配套文件，比较两版识别回复的说明。',
      },
    },
    {
      slug: 'evidence',
      label: '依据',
      meta: {
        title: '审核智能体的回答',
        description:
          '核对助手有没有把未知模型留作待查。阅读一项小测试，了解预期结果和局限。',
      },
    },
    {
      slug: 'use',
      label: '使用技能',
      meta: {
        title: '使用 REZICS Conversations 技能',
        description:
          '阅读本地指南，选择一段对话，编写笔记并准确引用一条已发布的回复。',
      },
    },
    {
      slug: 'publish',
      label: '编写技能',
      meta: {
        title: '为读书小组编写技能',
        description:
          '描述任务，列出必要工具，添加示例，检查缺少来源时会发生什么。',
      },
    },
  ],
  strings: {
    ui: {
      nextPage: '下一页',
      nextSite: '下一个网站',
    },
    landing: {
      hero: {
        eyebrow: '智能体技能',
        headline: ['把一条回复', '整理成带引用的笔记。'],
        lede: '技能为助手提供任务说明。沿着三份 REZICS 指南，从聊天导出文件整理出私人草稿。这些工具仍在开发中。',
        pic: {
          src: 'fold',
          alt: '一张青柠绿色的纸对折后半展开，下面错落叠着米白、浅绿和淡蓝色的纸，每一层都露出边缘。',
        },
      },
      layers: {
        eyebrow: '跟着示例试试',
        headline: ['一条回复，', '三份指南'],
        lead: '一位读者问一堵墙离自己有多远。助手建议拍手，测量回声传回的时间。小组经许可发布了这段交流。一位成员想引用其中一条回复。',
        rows: [
          {
            title: '对话',
            body: '找到建议将往返距离减半的回复。对照选定的发布版本核对提示词和措辞。',
          },
          {
            title: 'Subject 与 Wiki',
            body: '导出文件只列出了应用名。保留该标签，将模型标为未知。同一款应用可以使用多个模型。',
          },
          {
            title: '知识',
            body: '起草笔记，解释距离为什么要减半。引用公开对话、修订版和消息。保存前让笔记作者过目。',
          },
        ],
      },
      files: {
        eyebrow: 'SKILL.md',
        headline: ['阅读说明', '再选择工具。'],
        body: '先看指南名称和简介。核对步骤、要求的依据和助手应停下的位置。再把指南提及的工具和主机提供的工具对照。',
        link: '打开技能示例',
        pic: {
          src: 'folder',
          alt: '一张青柠绿色的纸对折成文件夹，封面掀起，里面叠着米白、浅绿、淡蓝和芥黄色的纸，每张都露出边缘。',
        },
      },
      statement: {
        text: '回答已经公开。',
        muted:
          '引用它的笔记仍可保密。',
      },
      pages: {
        eyebrow: '智能体指南',
        headline: ['选择一份指南', '或自己编写'],
        tiles: [
          { slug: 'directory', line: '按任务查找 REZICS 指南' },
          { slug: 'versions', line: '阅读 SKILL.md 示例' },
          { slug: 'evidence', line: '测试署名不明的情况' },
          { slug: 'use', line: '试用本地指南' },
          { slug: 'publish', line: '给其他读者清楚的步骤' },
        ],
      },
      neighbours: {
        eyebrow: '相关工具',
        headline: ['指南解释任务。', '主机控制权限。'],
        lead: '同样的方法也适用于聊天之外的场景。引用前，读者可以先确认图书版本、游戏发行版或程序版本。核对所选工具实际能读取的内容。',
        tiles: [
          { to: 'software', line: '比较发行版' },
          { to: 'mcp', line: '检查主机工具列表' },
          { to: 'books', line: '辨认版本' },
          { to: 'visual-novels', line: '区分补丁和游戏本体' },
        ],
      },
      closing: {
        title: '从能核对的来源开始。',
        body: '给助手一项任务，决定哪些结果可以传出设备。',
      },
    },
    directory: {
      head: {
        headline: ['选择一份指南，', '让它适合当前任务。'],
        lede: 'REZICS 仓库副本中的每份指南都介绍了一项任务的操作步骤。即使当前会话缺少某个工具，你也可以阅读相关指南。',
      },
      specimens: {
        eyebrow: '身份',
        headline: ['先想清楚', '你要回答的问题'],
        lead: '两份指南可以协助处理同一段对话。先用第一份还原原话，再用第二份核对是谁或什么模型说的。',
        rows: [
          { title: 'rezics-conversations', body: '导入选定的对话，审核分支，准备摘录。保留引出这条回复的提示词。' },
          { title: 'rezics-subjects', body: '对照目录核实名称和身份。检查发行版，或经许可提议向 Wiki 补充有来源的事实。' },
        ],
      },
      filters: {
        eyebrow: '其他指南',
        headline: ['查找下一项任务，', '从技能索引开始'],
        lead: '仓库的网站文件包含 /agents/index.json。每个条目列出主题、技能名、简介和说明链接。',
        rows: [
          { title: 'rezics-api', body: '发现可用工具，以当前访问身份查看 Kernel 操作。' },
          { title: 'rezics-knowledge', body: '准备带引用的私人笔记。发布前单独审核具体修订版。' },
          { title: 'rezics-library', body: '明确选择“书库”，找回上次读到的位置。导出私人记录前，需要单独授权接收数据的主机。' },
          { title: 'rezics-feeds', body: '预览排序规则，或处理读者已授权的动态流设置。' },
          { title: 'rezics-publishing', body: '审核发布授权，以指定作者的身份提交获准的讨论或回复。' },
          { title: 'rezics-benchmarks', body: '核对比较所依据的方法、对象和证据。评测工具的访问权限各有不同。' },
          { title: 'rezics-openings', body: '查找场地或查看时段邀请。Openings 需要单独授权，首版暂不开放。' },
        ],
      },
      statement: {
        text: '索引说明技能涵盖哪些内容。',
        muted: '工具列表告诉你这里能做什么。',
      },
      lists: {
        eyebrow: '阅读顺序',
        headline: ['查证需要时，可以结合多份指南。'],
        body: '遇到关于小说的回答，先看 Conversations。用 Subjects 确认版本。准备撰写带引用的笔记时，再读 Knowledge。',
        pic: {
          src: 'bundle',
          alt: '五张大小不同的纸叠在一起，颜色有青柠绿、米白、淡蓝和芥黄，中间用一条青柠绿纸带绕一圈束起。',
        },
      },
      views: {
        eyebrow: '本地访问',
        headline: ['同一份指南', '有三种读取途径'],
        lead: '使用已安装 Bun 工作区依赖的可信仓库副本。示例主机和命令行读取相同的本地 Markdown 文件。',
        rows: [
          { title: '仓库', body: '在文本编辑器中打开 apps/web/public/agents/skills/rezics-conversations/SKILL.md。' },
          { title: '终端', body: '在仓库副本根目录，通过标准输入将 {"topic":"conversations"} 传给 bun examples/agents/cli.ts rezics_guide。' },
          { title: 'MCP 客户端', body: '在资源列表中选择 rezics://skills/conversations。如果客户端只支持工具调用，使用主题 conversations 调用 rezics_guide。' },
        ],
      },
      end: {
        next: '阅读指南对应的文件。',
        closing: '查看主机提供哪些工具。',
      },
    },
    versions: {
      head: {
        headline: ['打开文件，', '看看简介背后的内容。'],
        lede: '在 REZICS 仓库中，每份指南都有一个 SKILL.md，包含名称、简介和说明。其他作者提供的指南可能还附有配套文件。',
      },
      frontmatter: {
        eyebrow: 'SKILL.md 示例',
        headline: ['先读开头，', '再看步骤'],
        lead: '以读书小组的虚构技能 reply-check 为例。前两个字段说明用途。其余示例展示作者提供更多细节时应核对什么。',
        rows: [
          {
            key: 'name',
            value: 'reply-check',
            body: '比较这个示例的两份副本时，使用确切名称。',
          },
          {
            key: 'description',
            value: '将每条回复的模型标签与来源对照。身份存疑时保留疑问。',
            body: '使用指南前，核对任务和停止条件。',
          },
          {
            key: 'license',
            value: '见 LICENSE',
            body: '阅读引用的条款，核对适用文件。此例不授予任何额外权限。',
          },
          {
            key: 'compatibility',
            value: '需要带发言者标签的聊天导出文件',
            body: '明确的要求有助于选择输入。先用无风险的样本测试结果。',
          },
          {
            key: 'allowed-tools',
            value: 'read-file',
            body: '文档里写了工具名，并不会启用主机权限。核对主机实际提供的工具。',
          },
          { key: '其他字段', body: '遇到陌生字段，先查作者的说明再使用。' },
        ],
      },
      files: {
        eyebrow: '文件夹内容',
        headline: ['逐一检查将要使用的文件'],
        lead: '此例附有可选的配套材料。REZICS 指南也可以只有说明文件。',
        rows: [
          { title: '说明文件', path: 'SKILL.md', body: '阅读需要检查和返回的内容，以及何时应先询问再继续。' },
          {
            title: '脚本',
            path: 'scripts/',
            mark: '可執行',
            body: '先读辅助程序，再判断是否需要。审核指南无需运行脚本。',
          },
          { title: '参考资料', path: 'references/', body: '将引用的架构或示例与手中的源格式对照。' },
          { title: '素材', path: 'assets/', body: '对话样本可以展示预期输入。共享示例中不要放入真实对话。' },
          { title: '其他', body: '查找许可协议、修订说明，以及作者希望随指南分发的数据。' },
          { title: '引用缺失', mark: '缺少', body: '如果说明依赖的文件缺失，请在该步停下，说明无法核对哪些内容。' },
        ],
      },
      history: {
        eyebrow: '修订版',
        headline: ['逐行比较说明'],
        body: [
          '技能名称不变，结论也可能变化。在笔记中保留指南的源修订号。',
          '此例中，作者改动了助手处理应用标签的方式。选用前，给两个版本输入同一个小样本。',
        ],
        pic: {
          src: 'fan',
          alt: '五张纸从同一个角向外扇形展开，最前面是青柠绿，后面的颜色逐渐变浅，最后一张是米白色。',
        },
      },
      historyExample: {
        eyebrow: '修订版示例',
        headline: ['一次调整，', '改动了停止规则'],
        lead: '这些 reply-check 修订版均为虚构。',
        rows: [
          { title: '1.1', body: '按原样保留应用标签。除非来源明确标出模型发行版，否则记为未知。' },
          { title: '1.0', body: '只复制明确的模型标签。说明没有说清如何处理应用名。' },
        ],
      },
      packages: {
        eyebrow: '依赖项',
        headline: ['检查工具，', '了解指南的依赖'],
        rows: [
          {
            title: '必需工具',
            body: '本地审核需要提供的文本。查询目录需要建立连接，主机也须提供相应的读取工具。',
          },
          { title: '可选工具', body: '导出工具可以方便保存结果。看看没有它能否按原说明操作。' },
          { title: '不可用的工具', body: '如实报告检查未完成。即使不支持某项操作，也不能虚构身份。' },
        ],
      },
      statement: {
        text: '保留指南修订号，',
        muted:
          '与审核过的结果放在一起。',
      },
      end: {
        next: '测试缺少依据的情况。',
        closing: '阅读主机的访问要求。',
      },
    },
    evidence: {
      head: {
        headline: ['用一条回复做测试，', '看看缺少署名会怎样。'],
        lede: '指南要求助手识别模型。看看对话记录只注明应用名时会发生什么。',
      },
      declaration: {
        eyebrow: '输入示例',
        headline: ['给助手', '两种不同的标签'],
        lead: '在这段虚构对话中，第一条回复标有版本，第二条标有应用名。比较两项归属判断的依据。',
        code: 'Reply A\n  model: Finch 2.1\nReply B\n  app: Reading Desk',
        codeLabel: '两条来源标签不同的虚构回复',
        caption: '标签仅供演示，均未指明已验证的 REZICS 记录。',
      },
      record: {
        eyebrow: '评论示例',
        headline: ['有用的结果', '也会留下一处空白'],
        lead: '这个完整示例使用虚构的 reply-check 指南，演示重复任务时应检查哪些内容。',
        rows: [
          { title: '任务', body: '保留每条回复的原始标签，区分应用与模型。' },
          { title: '助手', body: '一个没有连接目录的本地阅读器示例。' },
          { title: '客户端版本', body: '小组使用同一款虚构客户端的 3.2 版处理两条回复。' },
          { title: '指南修订版', body: 'reply-check 1.1 明确要求对未知身份保留疑问。' },
          { title: '语言', body: '样本和说明均为英语。' },
          { title: '输入', body: '两个回复标签，没有提供方链接或公开 ID。' },
          { title: '方法', body: '分别审核标签，将答案与提供的文本对照。' },
          { title: '预期结果', body: 'A 标注 Finch 2.1，B 标注 Reading Desk。B 使用的模型未知，两条回复都没有已验证的目录 ID。' },
        ],
      },
      rules: {
        eyebrow: '解读',
        headline: ['对照输入核对结论'],
        rows: [
          { title: '阅读原文', body: '模型标签提供了一条线索。关联公开身份前，核对提供方和发行版。' },
          {
            title: '保留区别',
            body: '一个应用可以使用多个模型。把 A 的模型套到 B 上，会造成错误署名。',
          },
          { title: '报告缺失的依据', body: '明确指出缺了哪个字段，哪些信息有助于确认回复来源。' },
          {
            title: '核对权限',
            body: '仅在本地运行的阅读器无法确认当前目录记录。联网读取也仍受现有依据限制。',
          },
          { title: '更改后重试', body: '如果作者修订了指南，用相同输入重试，先检查归属未明的回复。' },
        ],
      },
      opinions: {
        eyebrow: '反馈',
        headline: ['给作者', '一个可复现的案例'],
        rows: [
          {
            title: '描述结果',
            body: '注明指南修订版、助手和任务。说明输出是否保留了两个标签。',
          },
          {
            title: '分享小示例',
            body: '公开讨论时使用虚构标签。原始私人对话留在自己的设备上。',
          },
        ],
      },
      statement: {
        text: '第二条回复注明了应用。',
        muted:
          '使用的模型仍然未知。',
      },
      end: {
        next: '用自己的对话试做同样的检查。',
        closing: '根据现有依据选择合适的任务。',
      },
    },
    use: {
      head: {
        headline: ['试用一项技能，', '从一段对话开始。'],
        lede: '先选一份可以分享的简短样本。请助手核对一条回复，保存或发布任何内容前先展示结果。',
      },
      steps: {
        eyebrow: '本地审核',
        headline: ['顺着回答', '追溯来源'],
        rows: [
          { title: '列出工具', body: '用 rezics_capabilities 查看本次会话的指南主题和实际访问级别。' },
          { title: '打开说明', body: '用主题 conversations 请求 rezics_guide。查看指南如何处理分支、私人文本和模型标签。' },
          { title: '选择一段对话', body: '将文本交给助手前，选好需要的对话。使用远程模型前删除私人细节。' },
          {
            title: '审核导入结果',
            body: '在本地使用 conversation_import。对照原文检查发言者、消息顺序和警告。',
          },
          {
            title: '核对署名',
            body: '如果导出文件注明了发行版，且主机可以联网，请与提供方的资料对照。如果有多个候选项吻合，保留疑问。',
          },
          { title: '准备笔记', body: '引用已发布的回复时，使用公开对话 ID、发布修订号和消息 ID。请助手先预览，再决定是否保存笔记。' },
        ],
      },
      agent: {
        eyebrow: '本地主机',
        headline: ['阅读指南，', '无需账号'],
        paragraphs: [
          '兼容的 MCP 客户端可以将指南作为资源读取。如需在终端核对，请在已安装依赖的可信仓库副本中运行本地示例。',
          '私人笔记本需要单独连接账号。主机的 draft 设置允许私密修改。公开贡献还需要额外权限和明确许可。',
        ],
        link: '查看本地 MCP 设置',
      },
      later: {
        eyebrow: '修订后',
        headline: ['保留结果，', '方便核对'],
        rows: [
          { title: '来源', body: '记录使用的指南和主机版本。' },
          { title: '更改', body: '检查新说明是否要求不同的输入或更广的权限。' },
          { title: '重复测试', body: '允许新版指南访问自己的作品前，先试用原示例。' },
          { title: '评论', body: '检查引用能否打开那条确切的公开回复。如果不可用，说明缺失情况。' },
          {
            title: '报告',
            body: '用最小示例展示发现的差异。省略私人笔记和凭据。',
          },
        ],
      },
      end: {
        next: '写一份别人可以测试的指南。',
        closing: '从本地读取开始。',
      },
    },
    publish: {
      head: {
        headline: ['编写技能', '供读书小组使用。'],
        lede: '一位编辑想核对共享对话记录中的每条回复来自哪个助手。给小组一份可查看、可用虚构标签试验的指南。',
      },
      import: {
        eyebrow: '初稿',
        headline: ['先写一个文件，', '让读者能打开查看。'],
        body: '在 SKILL.md 中记下任务、输入和预期答案。通过自己的项目分享审核过的文件夹。以下步骤介绍如何为兼容主机编写指南。',
        pic: {
          src: 'slit',
          alt: '一张青柠绿色的纸中间有一道切口，一条米白色纸带从上方穿过切口，再从纸的下边穿出；下面露出一角芥黄色的纸。',
        },
      },
      steps: {
        eyebrow: '编写指南',
        headline: ['给助手', '明确的停止条件'],
        rows: [
          { title: '为任务命名', body: '使用 reply-check 之类的短名称。说明何时使用技能，以及应该返回什么。' },
          { title: '选择小型输入', body: '只要求提供一段对话。保留足以理解回复的提示词内容。' },
          { title: '说明依据', body: '区分应用标签、模型名称和发行版标识符。举例说明什么时候仅凭名称还不够。' },
          { title: '按用途列出工具', body: '说明本地可以读取什么，以及何时查询目录有帮助。' },
          {
            title: '设定界限',
            body: '请助手展示结果。保存、发布和删除材料都需要分别决定。',
          },
          { title: '测试说明', body: '试用两条回复，一条明确标注模型，另一条只有应用名。确认第二条仍保留疑问。' },
        ],
      },
      limits: {
        eyebrow: '分享前',
        headline: ['检查文件夹'],
        rows: [
          { title: '说明', body: '确保读者无需查看你的原始对话就能照着指南操作。' },
          { title: '示例', body: '使用虚构文本或获准分享的材料。' },
          { title: '参考资料', body: '打开指南依赖的文件，确认引用的章节仍然存在。' },
          { title: '工具', body: '确保说明涵盖工具不可用的情况，且不会要求读者粘贴凭据。' },
          { title: '版本', body: '注明审核过的修订版。如果新版说明会改变结果，附上简短说明。' },
        ],
        after: '收到文件夹的人应能查看技能，自行决定是否使用。',
      },
      statement: {
        text: '给读者一个选择这项技能的理由。',
        muted:
          '说清可以期待什么结果。',
        note: '比较同一示例的两种描述。',
        rows: [
          {
            title: '具体',
            body: '检查每条回复的原始模型标签，报告缺少的依据。',
          },
          { title: '过于宽泛', body: '处理聊天记录。' },
        ],
      },
      credits: {
        eyebrow: '维护',
        headline: ['记录改动'],
        rows: [
          { title: '作者', body: '注明撰写者和示例文件维护者。' },
          { title: '条款', body: '附上适用于指南及其示例的条款。' },
          { title: '贡献', body: '说明读者可在哪里建议修正，以及你会如何核实。' },
          {
            title: '助手草稿',
            body: '对照实际工具和主机配置审核建议步骤。',
          },
          { title: '修订版', body: '保留一份测试过的说明，方便其他读者复现早先的结果。' },
        ],
      },
      end: {
        next: '查看联网工具使用的 API。',
        nextLine: '核对一个操作及其版本',
        closing: '让第一次检查易于重复。',
      },
    },
  },
} satisfies MiniSite<SkillsStrings>;

export default skills;
