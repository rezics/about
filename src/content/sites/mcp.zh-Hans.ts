import type { MiniSite } from '../schema';
import type { McpStrings } from './mcp';

const strings: McpStrings = {
  next: { page: '下一页', site: '下一个站点' },

  pictures: {
    hero: '几张赭黄色的纸用穿过圆孔的纸绳彼此连接，一张浅蓝色和一张浅绿色的纸也系在其中。',
    records: '一张赭黄色的纸，边缘的圆孔用纸绳系着几张空白小吊牌，其中一个孔还空着。',
    identity: '一张纸分成四块并稍稍拉开：两块赭黄色、一块深青色、一块浅蓝色。',
    versions: '五张大小相同的纸排成一列，颜色由深到浅，最后一张是白色。',
    zone: '一张赭黄色的纸折成一座小型立体屏风，旁边放着几片小纸。',
  },

  pageLines: {
    directory: '查找当前会话中的工具',
    evidence: '阅读任务报告示例',
    versions: '比较两种主机配置',
    community: '分享可复现的示例',
    maintainers: '记录访问权限变更',
  },

  landing: {
    hero: {
      label: '模型上下文协议',
      headline: '检查助手的工具。',
      lede: '本地助手能读取聊天导出文件。连接 REZICS 后，还能查询模型的开发者。看看开发版在各配置下提供哪些工具。',
    },
    record: {
      label: '比较权限',
      headline: '从本地聊天记录到模型署名',
      body: '假设同一个问题有两个回答。导出文件为其中一条注明了模型版本，另一条只写了应用名。请助手核对两条回答，不保存任何内容。',
      fields: [
        { title: '读取导出文件', body: '用 conversation_import 导入选定的一段对话。保留发言者姓名和已有的模型标签。本地工具的输出仍可能经客户端传给模型。' },
        { title: '查看当前会话', body: '调用 rezics_capabilities 查看主机提供的指南、工具和访问级别。' },
        { title: '查询发行版', body: '在已连接的主机上，使用 subject_search 和 subject_inspect 对照目录核实记录中的版本和开发者。' },
        { title: '保留空缺', body: '如果第二条回复只注明应用名，保留该名称，将模型标为未知。' },
        { title: '保存前停下', body: '向读者展示结果。保存笔记需要私密保存位置和 draft 权限。发布需要单独批准。' },
      ],
      link: '阅读任务报告示例',
    },
    statement: {
      text: '同一应用可以使用多个模型。',
      sub: '这里仅有一条回复带有版本信息。',
    },
    pages: {
      label: 'MCP 指南',
      headline: '先查主机，再看结果',
    },
    neighbours: {
      label: '工具背后',
      headline: '追踪请求',
      body: '主机决定提供哪些工具，指南介绍用法，已连接的服务检查请求。',
      tiles: [
        { kind: 'software', line: '比较客户端发行版' },
        { kind: 'apis', line: '查看 Kernel 操作' },
        { kind: 'skills', line: '阅读 Conversations 指南' },
      ],
      developers: { name: '开发者', line: '用 Bun 设置本地主机', href: '/developers/mcp-server/' },
    },
    closing: {
      title: '只给助手所需权限。',
      body: '先做一项本地任务，审核结果后再连接笔记本或授权发布。',
    },
  },

  directory: {
    hero: {
      headline: '查找当前会话中的工具。',
      lede: '两个人运行相同的代码，看到的工具可能不同。判断工具缺失是否属于软件故障前，先检查主机设置和当前会话。',
    },
    records: {
      label: '设置',
      headline: '确认客户端启动了什么',
      body: 'REZICS 示例使用本地进程。它可以从仓库副本提供指南，也能按操作人员的配置连接另一套部署。',
      items: [
        { title: '来源', body: '从可信的 REZICS 仓库副本及其 Bun 工作区依赖开始。记录修订号，方便同事查看同一份代码。' },
        { title: '命令', body: '使用 bun，参数为 ["examples/agents/cli.ts","mcp"]，工作目录为仓库副本的根目录。' },
        { title: '连接', body: '没有 Kernel 源地址时，进程可以在本地工作。操作人员可以提供 REZICS_ORIGIN 来启用联网读取。' },
        { title: '工具列表', body: '请客户端列出本次会话的工具。列出的工具有输入架构。指南中还可能提到其他工具。' },
      ],
    },
    filters: {
      label: '查找',
      headline: '选择合适的帮助方式',
      body: '兼容的客户端可以将说明作为资源读取，也可以通过工具请求。查看你的客户端支持哪一种。',
      rows: [
        { title: 'tools/list', body: '查看主机提供的名称和输入架构。' },
        { title: 'rezics_capabilities', body: '用空对象调用，查看访问级别和指南主题。' },
        { title: 'resources/list', body: '查找可用的指南 URI，选择一个用于 resources/read。' },
        { title: 'rezics_guide', body: '如果客户端只支持工具调用，请用主题 conversations 获取聊天导入指南。' },
      ],
      caption: '即使主机未提供对应工具，仍能阅读本地指南。',
      note: '操作前再次检查工具列表。',
    },
    traversal: {
      label: '访问权限',
      headline: '按需选择最小连接范围',
      facts: [
        { title: '仅本地', body: '无需配置账号或服务，即可准备摘录或阅读指南。' },
        { title: '联网读取', body: '通过部署的 Kernel 源地址查看公开 Subject。读取私密内容需要在主机上配置所选账号及其令牌。' },
        { title: '更改', body: '仅在任务需要时启用 draft 或 publish 权限。发送前核对目标位置和具体改动。' },
      ],
    },
    parts: {
      label: '项目笔记',
      headline: '留下方便他人追查的记录',
      body: '比较两份服务器报告时，从这些问题开始。它们能帮你判断差别来自不同项目，还是同一份代码的不同配置。',
      notes: {
        identity: '确认源仓库和主机命令。',
        editions: '比较每次运行使用的确切修订版。',
        specs: '阅读受测工具的输入架构。',
        credits: '确认谁维护主机，谁配置了当前会话。',
        ratings: '了解评测者想完成什么。',
        discussion: '找到原始报告和后续更正。',
        lists: '在项目笔记中一并记录客户端、主机和指南。',
        follow: '工具发生变化时，回看维护者的发布说明。',
      },
    },
    statement: {
      text: '指南会提到有用的工具。',
      sub: '当前会话能告诉你能否调用它。',
      note: '主机可能按主题限制工具列表。已连接的服务也可能拒绝访问特定记录。',
    },
    next: '阅读一次本地会话的示例报告。',
    closing: '查看自己的会话提供了什么。',
  },

  evidence: {
    hero: {
      headline: '说明成功完成的任务。',
      lede: '助手导入了两个回答，保留了发言者标签。其他读者据此能得出哪些可靠结论？',
    },
    specimen: {
      label: '示例报告',
      headline: '本地读取一段对话',
      fields: {
        server: { label: '服务器', value: 'REZICS 示例主机', note: '测试者运行本地仓库副本，启用了 Conversations 工具。' },
        client: { label: '客户端', value: '示例编辑器 3.2', note: '这款虚构客户端通过标准输入和标准输出通信。' },
        task: { label: '任务', value: '导入含两条回复的聊天记录', note: '测试者提供了一段带有两个发言者标签的简短样本。' },
        language: { label: '语言', value: '英语', note: '测试只覆盖样本中的标签。' },
        result: { label: '结果', value: '已导入', note: '读者可以区分两条回复。' },
        date: { label: '日期', value: '2026/10/12', note: '后续版本需要重新检查。' },
        submitter: { label: '测试者', value: '一位读书会成员', note: '该成员对照样本核对了导入的消息顺序。' },
        review: { label: '审核', value: '仅本地', note: '该成员在保存任何内容前就停止了操作。' },
      },
      caption: '虚构测试报告。日期和客户端仅用于说明一种配置，不构成兼容性保证。',
    },
    compare: {
      label: '范围',
      headline: '分清实际结果和待解问题',
      says: {
        heading: '本例观察结果',
        items: [
          '客户端启动了本地主机。',
          '会话提供了 conversation_import。',
          '导入保留了两个发言者标签。',
          '读者对照样本核对了顺序。',
        ],
      },
      not: {
        heading: '仍然未知',
        items: [
          '其他导出格式能否使用。',
          '两条回复各由哪个模型生成。',
          '联网服务是否会接受草稿。',
          '另一个客户端会如何显示结果。',
        ],
      },
    },
    states: {
      label: '结果',
      headline: '解读第二份报告',
      body: '第二位测试者可能得出不同答案。比较依据时，同时列出两种配置。',
      names: { ok: '已完成', fail: '未通过', disputed: '有争议', none: '未测试' },
      items: {
        ok: '测试者看到了预期的发言者，顺序也正确。',
        fail: '同样的检查返回了错误或不同的结果。保留原始步骤以便再试。',
        disputed: '两份描述不一致。下结论前先比较导出文件、客户端、主机修订版和工具。',
        none: '没有人提供该配置的结果。指南中的说法无法填补这一空白。',
      },
    },
    statement: {
      text: '导入聊天记录能保留对话内容。',
      sub: '确认回答来自谁还需要更多依据。',
    },
    layers: {
      label: '来源',
      headline: '为每项说法查找对应来源',
      chapters: [
        { title: '指南', body: 'Conversations 技能介绍可接受的输入和审核导入结果的方法。' },
        { title: '工具列表', body: '客户端显示这台主机是否提供导入工具。' },
        { title: '结果', body: '返回的对话、发言者和警告表明工具从样本中读到了什么。' },
        { title: '评论', body: '采信发言者或模型标签前，将返回文本与原文对照。' },
      ],
    },
    client: {
      label: '重复检查',
      headline: '从小样本开始',
      body: [
        '选择相同的客户端和主机修订版。使用可以分享的简短对话，交给远程模型前删除个人信息。',
        '如果结果不同，记下哪一步发生变化，以及哪份输入产生了这个结果。任何报告中都不要放入凭据和私人对话记录。',
      ],
    },
    next: '看看连接主机后有什么变化。',
    closing: '把来源与结论记在一起。',
  },

  versions: {
    hero: {
      headline: '比较两份工具列表。',
      lede: '缺少工具可能是因为客户端启动了另一版本，也可能有人改了主机权限。每次只测试一个改动。',
    },
    start: {
      label: '配置',
      headline: '保持软件版本不变',
      body: '从同一份 REZICS 仓库副本启动两次。第一台主机只在本地工作。第二台配置 Kernel 源地址和读取权限，不设账号。两次会话均保留默认主题。',
      note: '下方比较展示了开发示例中的部分工具名，不会发出网络请求。',
    },
    diff: {
      label: '工具',
      headline: '连接后有什么变化',
      body: '两台主机都能导入本地聊天记录。只有已连接的主机提供公开 Subject 查询。',
      columns: ['工具', '本地', '已连接'],
      rows: [
        { tool: 'rezics_guide', before: '有', after: '已列出' },
        { tool: 'conversation_import', before: '有', after: '已列出' },
        { tool: 'subject_search', before: '未提供', after: '已列出' },
        { tool: 'subject_inspect', before: '未提供', after: '已列出' },
        { tool: 'knowledge_create', before: '未提供', after: '未提供' },
      ],
      consequence: '两种配置都无法保存私人笔记。保存需要连接账号，并单独授予草稿修改权限。',
      caption: 'REZICS 示例中的部分工具。两台主机使用同一仓库副本和默认主题，均未配置账号。只有第二台连接了 Kernel。',
    },
    ledger: {
      label: '修订版',
      headline: '现在比较两个软件版本',
      body: '两边恢复为相同配置。如果工具不同，调整工作流程前先检查以下细节。',
      rows: [
        { title: '仓库副本', body: '记录每台机器上的源仓库和安装的确切修订版。' },
        { title: '客户端', body: '记下应用、构建版本和选定的工作目录。' },
        { title: '主机设置', body: '记录主题和访问级别。共享报告中不要包含账号详情、私有源地址和令牌。' },
        { title: '传输', body: '示例主机通过标准输入和标准输出使用 JSON-RPC 通信。确认客户端能启动它。' },
        { title: '指南', body: '核对说明和正在运行的工具是否来自同一份仓库副本。' },
        { title: '输入架构', body: '重读必填字段。工具名称可以不变，接受的输入却可能变化。' },
      ],
    },
    follow: {
      label: '复测',
      headline: '重复执行一项任务',
      body: '用一段简短的模拟对话，保留每个版本返回的结果。',
      levels: [
        { title: '导入', body: '比较消息数量、顺序和警告。' },
        { title: '选择范围', body: '核对所选摘录保留了哪些回复，输出又如何标识这些回复。' },
        { title: '署名', body: '查找原始模型标签。无法确认的身份如实标明，不要猜测。' },
        { title: '导出', body: '打开生成的本地文件，核对想保留的文字是否在内。' },
      ],
      channels: '本地导出成功，无法说明是否有权上传草稿。',
    },
    statement: {
      text: '比较版本时保持权限不变。',
      sub: '比较权限时保持版本不变。',
      note: '在报告中写明这两项，方便其他读者重复检查。',
    },
    next: '分享其他读者能复现的案例。',
    closing: '更改权限前先阅读智能体设置说明。',
  },

  community: {
    hero: {
      headline: '分享足以说明问题的最小示例。',
      lede: '两个读书小组对聊天导入结果有分歧。一组粘贴了对话，另一组用了导出文件。一个简短的公开示例就能说明差别。',
    },
    score: {
      label: '评论',
      headline: '说明小组试过什么',
      items: [
        { title: '问题', body: '新成员能把两个备选回复分开保留吗？' },
        { title: '输入', body: '注明格式，描述消息结构。帖子中不要包含私人聊天记录。' },
        { title: '版本', body: '记录客户端版本和确切的主机修订版。附上工具名和访问级别。' },
        { title: '结果', body: '描述小组的预期和实际看到的情况。警告中若无私人细节，也请附上。' },
        { title: '观众', body: '指出哪些读者会在意这种差别。档案整理者可能需要普通读者略过的细节。' },
      ],
      note: '这是供小组评测参考的示例问题。',
    },
    discussion: {
      label: '讨论',
      headline: '让分歧可以复现',
      body: '发布一段虚构的简短对话，采用相同的消息结构。邀请使用另一客户端的人重复检查并描述结果。',
      agents: '拥有独立账号的机器人有明确的运营者和自己的权限。人在会话中使用助手时，仍由本人决定分享什么。',
    },
    list: {
      label: '项目清单',
      headline: '把工具列在一起',
      body: '在阅读指南中注明每个组件的用途，方便新成员判断差异可能来自哪里。',
      title: '审核简短对话',
      items: [
        { kind: 'mcp', name: 'REZICS 主机', note: '执行本地导入。' },
        { kind: 'skills', name: 'Conversations 指南', note: '介绍如何选择回复。' },
        { kind: 'apis', name: 'Kernel API', note: '连接后可以提供公开的模型记录。' },
        { kind: 'software', name: '编辑器', note: '向审核者显示导入的文本。' },
      ],
      caption: '读书小组的项目清单示例。',
    },
    zone: {
      label: '站点',
      headline: '给新人写一份简明指南',
      body: '读书会可以在 Zone 说明配置，链接到 Realm 供大家讨论。谁能加入或回复由 Realm 决定。',
      routes: '先准备欢迎页、示例对话和一页已知的客户端差异。',
    },
    next: '为自己的主机编写设置指南。',
    closing: '核对每份报告结果对应的权限。',
  },

  maintainers: {
    hero: {
      headline: '说明你的服务器提供哪些功能。',
      lede: '新用户应能启动主机，找到无风险的示例，并了解连接账号后会有什么变化。',
    },
    steps: {
      label: '设置指南',
      headline: '写下最先要做的四步',
      items: [
        { title: '注明来源', body: '指明仓库、支持的版本和工作目录。说明需要预装哪些依赖。' },
        { title: '演示本地读取', body: '给出一个无需账号的示例。在 REZICS 主机上，读者可以先列出本地指南。' },
        { title: '说明连接方式', body: '解释设置服务源地址能启用哪些功能，哪些任务需要账号。私密配置留在主机上。' },
        { title: '指出可以停下的位置', body: '说明如何核对结果并结束操作，同时不保存、不发布也不丢弃任何内容。' },
      ],
    },
    rules: {
      label: '评论',
      headline: '明确依据能支持的范围',
      can: {
        heading: '应包含',
        items: ['一份小型模拟输入及预期结果。', '试过的客户端、主机修订版和主题设置。', '对尚未确定之处的说明。'],
      },
      cannot: {
        heading: '应省略',
        items: ['凭据和私人原始材料。', '对未经测试的客户端作出的兼容性声明。', '将工具可用视为已获发布权限的说明。'],
      },
    },
    licence: {
      label: '许可协议',
      headline: '让条款与文件一一对应',
      body: '主机可以附带指南，也可能依赖单独维护的代码。确认实际分发的组件适用哪些条款。',
      rows: [
        { title: '许可协议', body: '链接到原始条款，注明版本。' },
        { title: '发行商', body: '指明谁提供了文件或声明。' },
        { title: '时间', body: '记下核对过的发行版或日期。' },
        { title: '范围', body: '列出声明涵盖的文件和版本。' },
        { title: '依据', body: '让记录可以追溯到发行版和来源。' },
      ],
    },
    agent: {
      text: '助手可以帮你复现报告中的情况。',
      sub: '由你决定哪些内容可以离开本机。',
      note: '核对具体示例和公开发布位置。本地工具返回的文本可能对远程模型可见。',
      link: '设置 REZICS 主机',
      href: '/developers/mcp-server/',
    },
    next: {
      headline: '检查助手接下来要读的指南。',
      lines: {
        skills: '查看技能及其说明',
        apis: '查找已安装的接口契约',
        software: '比较客户端发行版',
      },
    },
    closing: '让新读者从本地任务开始。',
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
      label: '总览',
      meta: {
        title: '了解 REZICS MCP 会话能做什么',
        description:
          '看看本地模型上下文协议主机如何审核对话，以及连接目录后有什么变化。',
      },
    },
    {
      slug: 'directory',
      label: '设置',
      meta: {
        title: '查找本地 MCP 会话中的工具',
        description:
          '启动 REZICS 示例主机，查看可用工具，阅读指南，再决定是否需要连接。',
      },
    },
    {
      slug: 'evidence',
      label: '证据',
      meta: {
        title: '阅读 MCP 任务报告示例',
        description:
          '查看一次虚构本地导入的客户端、输入和结果。分清读取成功与模型身份待核实这两件事。',
      },
    },
    {
      slug: 'versions',
      label: '版本',
      meta: {
        title: '按权限和修订版比较 MCP 工具',
        description:
          '在同一份 REZICS 仓库副本中比较本地和联网工具列表。了解如何单独排查配置或版本变化。',
      },
    },
    {
      slug: 'community',
      label: '社区',
      meta: {
        title: '讨论 MCP 结果',
        description:
          '分享一个小示例，让另一个读书小组无需查看私人对话记录也能复现。',
      },
    },
    {
      slug: 'maintainers',
      label: '维护者',
      meta: {
        title: '编写 MCP 服务器文档',
        description:
          '用新用户可以在本地复现的示例说明设置、访问级别和许可协议。',
      },
    },
  ],
  strings,
} satisfies MiniSite<McpStrings>;
