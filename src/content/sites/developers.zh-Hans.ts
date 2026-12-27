import type { MiniSite } from '../schema';
import { site as shared } from '../site';
import type { DevelopersStrings } from './developers';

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
    nextSite: '下一个站点',
    more: { label: '开发者', headline: '选择其他集成方式' },
    closing: {
      title: '先看读者要做什么决定。',
      body: '连接工具前，核对具体字段、权限和版本范围。',
    },
  },
  alts: {
    hero: '暖白色纸面上，三条纸带分别从上方、右侧和下方伸来，末端都压在同一张深蓝灰色纸片下。',
    mcp: '一张深蓝灰色的纸上打了一排圆孔，一条浅蓝色纸带在孔间上下穿过。',
    apps: '四张纸片由大到小叠在一起，最外层是深蓝灰色，最上面是最小的一张浅蓝色纸。',
    wiki: '一叠厚厚的米白色和浅蓝色纸张整齐叠好，旁边放着三张细长的深蓝灰色纸条。',
    zones: '一张深蓝灰色的纸折成立起的小框，框上开了一扇窗，后面立着一张浅蓝色的纸。',
  },

  landing: {
    hero: {
      headline: '给图书加上保存链接。',
      lede: '帮助读者保存页面上展示的确切版本。读者在 REZICS 确认，书店不会收到回调。这项集成仍在开发中。',
    },
    ways: {
      label: '比较保存链接',
      headline: '同一版本，不同界面语言',
      lead: '假设你向使用两种语言的读者出售法语平装版。在开发者指南中选择“创建‘保存到 REZICS’链接”。对照手里的书核对语言、出版社和 ISBN。',
      person: { label: '链接语言', body: '切换语言，比较 HTML。将示例 ID 替换为生成器中已核实的 Subject ID。' },
      calls: [
        {
          label: '英语',
          sample: { language: 'html', code: saveLink('en', 'Save to REZICS') },
        },
        {
          label: '法语',
          sample: {
            language: 'html',
            code: saveLink('fr', 'Enregistrer dans REZICS'),
          },
          caption: '目标页面的界面语言变了，书仍是法语版。',
        },
      ],
      shared: {
        label: '示例版本 ID',
        sample: { language: 'text', code: edition },
      },
    },
    pages: {
      label: '集成',
      headline: '确定所需的访问权限',
      lead: '保存链接无需注册。登录、智能体工具和开发版 API 各有要求。首个公开版本不含通用合作伙伴 API。',
      lines: {
        api: '用类型化客户端读取一个版本',
        'mcp-server': '将助手连接到本地主机',
        apps: '请求分享一条阅读状态',
        'wiki-toolkit': '依据来源提议补录署名',
        zones: '为读书会发布阅读指南',
        'open-source': '运行本地示例',
      },
    },
    statement: {
      text: '一次点击表示有人打开了链接。',
      sub: '链接不会告诉书店读者有没有保存这本书。',
    },
    rules: {
      label: '链接检查',
      headline: '添加按钮之前',
      rows: [
        { title: '核对具体版本', code: 'subjectId', body: '搜索书名或粘贴公开的 Subject 地址。使用对应版本的 UUID。两个译本可能采用同一张封面。' },
        { title: '选择界面', code: '/en/ · /fr/', body: '为读者设置语言。预览结果，确认仍指向同一版本。' },
        { title: '打开确认页', code: '?slot=save', body: '用普通链接直接打开页面。读者可以登录，选择状态和可见范围，再确认或离开。' },
        { title: '保留读者的隐私', code: 'rel="noopener noreferrer"', body: '保存流程不会向书店发送回调。如果读书小组需要成员的阅读状态，请通过已注册的客户端另行请求。' },
      ],
    },
    hubs: {
      label: '智能体工具',
      headline: '追查工具的来源',
      lead: '查找建议执行某项操作的指南、提供工具的主机，以及检查权限的 API。三者都可能独立变化。',
      items: [
        { kind: 'mcp', line: '查看主机的工具列表' },
        { kind: 'skills', line: '阅读任务说明' },
        { kind: 'apis', line: '核对具体操作' },
      ],
    },
  },

  api: {
    hero: {
      headline: '读取链接指向的版本。',
      lede: '从版本的 Subject ID 开始。类型化客户端可以从 REZICS 部署中读取该条目。这些开发版契约描述的是网站背后的服务 Kernel。通用合作伙伴 API 已推迟。',
    },
    anatomy: {
      label: '查找',
      headline: '先查找操作',
      request: {
        language: 'http',
        code: lines('GET /v1/openapi.json?view=index', 'GET /v1/openapi.json?operationId=subject.get'),
      },
      caption: '向当前部署配置的 Kernel 源地址分别发送两个请求。两次使用同一访问身份。',
      rows: [
        { code: 'view=index', title: '查找操作', body: '在索引中搜索读取单个 Subject 的操作。显示哪些内容取决于安装版本和当前访问身份。' },
        { code: 'operationId=subject.get', title: '阅读接口契约', body: '核对参数和响应。路径为空表示操作未知或当前访问者不可用。' },
        { code: 'subject:read', title: '检查权限', body: '即使索引列出了操作，特定请求仍可能被拒绝。以相同身份检查目标。' },
        { code: 'GET /v1/subjects/{id}', title: '使用版本 ID', body: '用已核对的公开 UUID 替换占位符。一本书和它的平装版各有独立 ID。' },
        { code: 'application/problem+json', title: '查看错误码', body: '根据问题代码选择处理方式。提示文案的译文可能变化，代码可以保持不变。' },
      ],
    },
    replay: {
      label: '智能体视角',
      headline: '通过助手查看同一接口契约',
      lead: '已连接的主机可以提供两个发现工具。先用 rezics_operations 搜索，再用 rezics_operation 查询确切的 ID 或某个章节。这些输入仅读取文档，不执行操作。',
      responses: [
        {
          label: '搜索',
          sample: { language: 'json', code: lines('{', '  "query": "subject get",', '  "method": "GET"', '}') },
        },
        {
          label: '查看',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get"', '}') },
        },
        {
          label: '核对响应',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get",', '  "section": ["responses"]', '}') },
        },
      ],
    },
    sdk: {
      label: 'TypeScript',
      headline: '读取单个 Subject',
      lead: '仓库包含 @rezics/client。在应用中将 Kernel 源地址和选定的 UUID 传给此函数。比较返回的 Subject 和读者选中的版本。',
      sample: {
        language: 'ts',
        code: lines('import {', '  createKernelClient, decodeKernelFailure,', "} from '@rezics/client';", '', 'async function readEdition(origin: string, id: string) {', '  const client = createKernelClient(origin);', '  const result = await client.subjects({ id }).get();', '  if (result.error) throw decodeKernelFailure(result);', '  return result.data.subject;', '}'),
      },
      caption: '改编自工作区客户端示例。调用方负责处理解码后的失败信息。',
      openapi: '生成的客户端和 OpenAPI 文档描述同一批已挂载的操作。两者版本不一致时，核对当前部署的接口契约。',
      code: { path: 'packages/client/README.md' },
    },
    reads: {
      label: '恢复',
      headline: '根据结果决定下一步',
      rows: [
        { code: 'problem', body: '通过验证的错误包含代码和请求 ID。向用户显示的消息中不要包含私人细节。' },
        { code: 'http · malformed · transport', body: '响应可能采用其他格式、未通过验证，甚至始终没有返回。只说明结果不可用，别猜测原因。' },
        { code: 'effect_status', body: '写入标为 applied 时，回读状态。如果无法确定请求是否送达，核查期间保留原始输入和键。' },
        { code: 'Retry-After', body: '按指定时间等待后再重试。如果修订版已过期，读取最新版并重新审核变更。' },
      ],
    },
  },

  mcp: {
    hero: {
      headline: '给助手一份本地指南。',
      lede: '从可信的仓库副本启动 REZICS 模型上下文协议主机。连接服务或登录前，它就能说明如何辨认版本。',
    },
    adapter: {
      label: '本地工具',
      headline: '先问一个关于书的问题',
      body: [
        '请助手找出如何为两份译文匹配正确版本的指南。没有连接时，它也能解释核对步骤并列出所需字段。',
        '要查真实图书，主机需要 Kernel 源地址及相应工具的访问权限。如果现有依据不足以区分版本，暂不确定匹配结果。',
      ],
    },
    connect: {
      label: '设置',
      headline: '连接兼容客户端',
      rows: [
        { title: '检查工作区', code: 'bun examples/agents/cli.ts tools', body: '安装 Bun 依赖后，在仓库根目录查看已启用的工具和输入架构。' },
        { title: '设置工作目录', code: 'bun examples/agents/cli.ts mcp', body: '使用仓库副本的根目录。将客户端命令设为 bun，参数设为 ["examples/agents/cli.ts","mcp"]。主机通过标准输入和标准输出读写。' },
        { title: '查看会话', code: 'tools/list', body: '请客户端列出可用工具。用空对象调用 rezics_capabilities，获取访问级别和指南列表。' },
        { title: '阅读说明', code: 'resources/read', body: '选择 resources/list 返回的 URI。只支持工具调用的客户端可以用同一主题调用 rezics_guide。' },
      ],
    },
    same: {
      label: '查询契约',
      headline: '对照 API 核对已连接的工具',
      calls: [
        { label: 'Kernel 请求', sample: { language: 'http', code: 'GET /v1/openapi.json?operationId=subject.get' } },
        {
          label: 'MCP 工具调用',
          sample: {
            language: 'json',
            code: lines('{', '  "name": "rezics_operation",', '  "arguments": {', '    "operationId": "subject.get"', '  }', '}'),
          },
          caption: '在已启用 API 发现功能的主机上，将这些参数用于 tools/call。',
        },
      ],
      shared: {
        label: '待比较字段',
        sample: { language: 'text', code: lines('subject.get', 'GET /v1/subjects/{id}', 'subject:read') },
      },
      caption: '本例读取定义。要查看实际版本，请在提供 subject_inspect 的主机上用已核实的 Subject ID 调用该工具。',
    },
    tools: {
      label: '工具参考',
      headline: '从对话记录到带引用的笔记',
      lead: '每行列出一种工具的访问级别和部分输入字段。完整架构见会话工具列表。主机可能只开放其中部分工具。',
      scopes: '访问级别',
      groups: [
        {
          name: '识别 Subject',
          tools: [
            { title: '列出这里可用的指南和访问级别。', code: { tool: 'rezics_capabilities', op: 'local', scopes: ['{}'] } },
            { title: '按书名和语言找书。', code: { tool: 'subject_search', op: 'read', scopes: ['text', 'language'] } },
            { title: '查询特定类型的字段。', code: { tool: 'subject_describe', op: 'read', scopes: ['typeId', 'propertyId'] } },
            { title: '读取某个版本的现有依据。', code: { tool: 'subject_inspect', op: 'read', scopes: ['subjectId'] } },
            { title: '用保存的回执查看先前提案的处理决定。', code: { tool: 'subject_proposal_status', op: 'read', scopes: ['candidate'] } },
          ],
        },
        {
          name: '审核对话',
          tools: [
            { title: '从本地导入的内容中只保留选定的消息。', code: { tool: 'conversation_project', op: 'local', scopes: ['conversation', 'selection'] } },
            { title: '按所选格式保存本地副本。', code: { tool: 'conversation_export', op: 'local', scopes: ['conversation', 'format'] } },
            { title: '在本设备上检查导出文件并查看警告。', code: { tool: 'conversation_import', op: 'local', scopes: ['source'] } },
            { title: '读取一个公开版本以便引用。', code: { tool: 'conversation_get', op: 'read', scopes: ['id', 'revisionId'] } },
            { title: '核对从私人草稿中选取的具体内容。', code: { tool: 'conversation_preview', op: 'private', scopes: ['id', 'expectedRevisionId', 'selection'] } },
            { title: '仅在作者许可后发布审核过的选段。', code: { tool: 'conversation_publish', op: 'publish', scopes: ['id', 'selection', 'previewSha256', 'permissionConfirmed', 'key'] } },
            { title: '重新打开私人草稿进行审核。', code: { tool: 'conversation_draft', op: 'private', scopes: ['id'] } },
            { title: '将审核过的对话保存为私密内容。', code: { tool: 'conversation_create', op: 'draft', scopes: ['conversation', 'key'] } },
          ],
        },
        {
          name: '写笔记',
          tools: [
            { title: '在本地渲染正文和引用。', code: { tool: 'knowledge_prepare', op: 'local', scopes: ['content'] } },
            { title: '列出某个 Subject 的私人笔记本。', code: { tool: 'knowledge_notebooks', op: 'private', scopes: ['subjectId'] } },
            { title: '在选定的笔记本中保存草稿。', code: { tool: 'knowledge_create', op: 'draft', scopes: ['notebookId'] } },
            { title: '如果作者发布了笔记，另行回读公开修订版。', code: { tool: 'knowledge_get', op: 'read', scopes: ['documentId'] } },
          ],
        },
      ],
    },
    limits: {
      label: '权限',
      headline: '选择本次会话的权限',
      rows: [
        { title: '本地', body: '指南和导入工具无需源地址即可工作。远程模型仍能看到你提供的提示词和工具结果。' },
        { title: '已连接', body: 'REZICS_ORIGIN 指定 Kernel。读取私密内容还需在可信主机中配置账号和令牌。不要把凭据写进消息和工具参数。' },
        { title: '更改', body: 'REZICS_AGENT_ACCESS 默认为 read。私密修改使用 draft，已批准的公开操作使用 publish。服务会逐项检查。' },
      ],
    },
  },

  apps: {
    hero: {
      headline: '只询问一本书。',
      lede: '读书小组想知道谁读完了本月选定的版本。成员可以用 REZICS 登录，再单独决定是否分享阅读状态。',
    },
    layers: {
      label: '读者选择',
      headline: '无论是否分享都能参与',
      body: ['一位成员分享快照，另一位登录后跳过所有可选字段。两人都应能进入讨论。无论哪种选择，小组都看不到成员的书库。'],
    },
    each: {
      label: '注册',
      headline: '以正确的发布者身份测试客户端',
      rows: [
        { title: '选择发布者', body: '在“账号”中打开“开发者控制台”。选择“个人应用”或“管理组织应用”。注册信息始终归最初的发布者所有。' },
        { title: '添加客户端', body: '在“新建应用”中选择平台，注册确切的返回地址，只启用该客户端需要的可选字段。权限需求不同时，另加客户端。' },
        { title: '尝试本地登录', body: '使用指南中的示例。以所有者或发布组织现有成员的身份测试。批准和拒绝两种情况都要检查。' },
        { title: '申请审核', body: '面向公众使用时，逐个提交客户端。首页、隐私政策和支持页面应与回调地址使用同一 HTTPS 源。可自行决定是否在目录中展示。' },
      ],
    },
    authorize: {
      label: 'OpenID Connect',
      headline: '读取已获授权的快照',
      sample: {
        language: 'http',
        code: lines('GET /connect/.well-known/openid-configuration', 'GET /connect/userinfo'),
      },
      caption: '在登录流程中使用发现机制。获授权后，用签发的访问令牌读取 UserInfo。ID 令牌不含可选的个人资料或阅读信息。',
    },
    consent: {
      label: '分享',
      headline: '应对字段缺失',
      rows: [
        { text: '登录可在本应用内识别成员。结合使用已验证的 issuer 和 subject。', code: 'openid · sub' },
        { text: '仅在需要时请求显示名称或公开用户名。', code: 'profile' },
        { text: '电子邮箱和验证状态需要成员另行批准。', code: 'email' },
        { text: '此范围的请求须附上且仅附上一本已保存图书或一个已保存版本的小写 UUID。其他请求省略该 ID。', code: 'reading_status · subject_id' },
        { text: '对照请求核对返回的 ID 和类型。将状态视为不透明值。进度、笔记和历史仍然保密。', code: 'subject_id · subject_type · state' },
      ],
      note: '成员可以拒绝全部可选请求，仍然可以登录。缺少状态代表应用没有得到答案。',
    },
    revoke: {
      label: '登录后',
      headline: '访问权结束后会怎样',
      rows: [
        { title: '五分钟', body: '应用最多可在五分钟内获取获准字段。快照不会跟踪读者之后的改动。' },
        { title: '管理分享', body: '读者可以提前停止分享某类信息。服务可能仍保有已收到的信息副本。' },
        { title: '安全', body: '读者可以在“账号”中断开应用连接。应用自身的账号记录独立保存。' },
        { title: '目录', body: '从目录下架会改变用户发现客户端的方式。现有连接继续保留。' },
      ],
    },
  },

  wiki: {
    hero: {
      headline: '核对译者署名。',
      lede: '两个版本可能书名、封面和出版社都相同。在助手建议修正前，先把署名追溯到具体版本和读者能核对的来源。',
    },
    boundary: {
      label: '依据',
      headline: '从扉页开始',
      body: [
        '假设出版社标明平装版采用新译文，精装版仍署原译者的名字。找到两个目录条目，比较日期、装帧和标识符。',
        '请助手提供平装版 ID、现有署名的依据，以及可能令匹配结果存疑的原因。保留精装版原样。',
      ],
    },
    steps: {
      label: 'Subject 与 Wiki',
      headline: '先读指南，再核对依据',
      sample: {
        language: 'sh',
        code: lines('echo \'{"topic":"subjects"}\' |', '  bun examples/agents/cli.ts rezics_guide'),
      },
      caption: '在已安装依赖的可信仓库副本中，这条命令会读取本地 Subjects 指南。后续工具需要配置连接。',
      rows: [
        { code: 'subject_search', title: '查找版本', body: '尝试原名、译名和别名。如果首页还有后续结果，使用下一页游标。' },
        { code: 'subject_inspect', title: '比较候选项', body: '对照出版社资料逐一核对具体 ID。单独查看署名者，区分姓名相近的人。' },
        { code: 'subject_describe', title: '查询属性', body: '检查可用字段和目标类型。需要额外限定信息的署名请用目录编辑器处理。' },
        { code: 'subject_propose', title: '提交前询问', body: '审核具体版本、属性、值和公开来源。提交提案需要授权、publish 权限和一个新键。' },
        { code: 'subject_proposal_status', title: '保留回执', body: '用原始回执核对提案的处理决定、值是否获选，以及读者可见的依据。' },
      ],
    },
    limits: {
      label: '评论',
      headline: '三种需要暂停的情况',
      rows: [
        { title: '书名匹配两次', body: '保留名称，解释歧义。选择 ID 前，请对方提供出版日期或 ISBN。' },
        { title: '来源不公开', body: '避免分享私人网址或文件。查找能证实这条具体署名的公开资料。' },
        { title: '没有收到响应', body: '保留原始请求和键。重试同一请求前先检查结果。' },
      ],
    },
    statement: {
      text: '提案可能已经获采纳，',
      sub: '读者却还看不到署名。',
      licence: '当前决定、值是否入选、该读者可见的依据都要分别核对。仅凭搜索不到结果，无法确定其中任何一项。',
    },
  },

  zones: {
    hero: {
      headline: '给读书会安个家。',
      lede: 'Zone 可以介绍读书会，说明阅读顺序。首个公开版本计划支持编辑编写的页面。实时列表和目录数据源需要单独授权。',
    },
    theme: {
      label: '站点设计',
      headline: '先建两个页面',
      body: ['在“我的 Zone”选择“简单页面”。首页写欢迎词，第二页放阅读顺序。导航中加入这两页。访客直接打开阅读顺序时，也应知道是哪家读书会写的。'],
    },
    settings: {
      label: '首页',
      headline: '使用已保存的 Zone ID',
      tokens: {
        language: 'ts',
        code: lines('const home = (id: string) =>', '  `/en/zones/${id}`;'),
      },
      caption: '站点首页路径包含界面语言和 Zone ID。请提供已保存的 Zone 的 ID。',
    },
    slots: {
      label: '页面链接',
      headline: '直接分享阅读顺序',
      lead: '保存页面时设置路径，例如 reading-order。从已保存的预览中复制链接，核对是否符合预期路径。',
      pkg: {
        language: 'ts',
        code: lines('const readingOrder = (id: string) =>', '  `${home(id)}/reading-order`;'),
      },
      caption: '英文站点的路径辅助函数示例。如有不同，以实际保存的路径为准。',
    },
    rules: {
      label: '归属',
      headline: '指南可以链接到哪里',
      rows: [
        { title: '一本书', body: '链接到 Subject，展示版本、出版信息和署名。其他读书会的读者也能使用同一页面。' },
        { title: '一个合集', body: '编选者控制合集的顺序和可见范围。指南有了公开地址，这些设置依然有效。' },
        { title: '一个 Realm', body: '链接带访客进入讨论。社区决定谁能加入和发帖。' },
        { title: '阅读位置', body: '每位读者各自保存进度。读书会指南可以推荐下一章，无需知道谁已经读完。' },
        { title: '实时列表', body: '部署环境需要明确授权才能使用动态数据源。静态指南同样可以说明阅读顺序。' },
      ],
    },
    review: {
      label: '发布',
      headline: '测试访客首次访问体验',
      rows: [
        { title: '预览已保存的页面', body: '从导航逐一打开页面，复制第二个链接。草稿路径暂时没有公开的目标页面。' },
        { title: '选择受众', body: '私密站点需要访问权限。未列出的站点允许符合条件的访客通过直达链接访问。公开站点还可以出现在目录中。' },
        { title: '检查两个链接', body: '以访客身份分别从首页和指南自身地址打开指南。确认私密目标仍受保护。' },
        { title: '审核下次编辑', body: '未列出或公开的 Zone 一旦保存改动就会立即可见。起草保密内容前先切到私密模式。' },
      ],
    },
    statement: {
      text: '一条链接就能介绍读书会。',
      sub: '是否加入由访客另行决定。',
      note: '关注适用于整个 Zone。讨论成员资格由 Realm 管理，读者自己的藏本仍在书库里。',
    },
  },

  open: {
    hero: {
      headline: '阅读指南背后的代码。',
      lede: 'REZICS 仓库包含网站、服务、类型化客户端和可运行的示例。无需账号就能试用本地智能体指南，再沿代码追踪一次请求。',
      link: '浏览仓库',
      href: shared.footer.sourceUrl,
    },
    licences: {
      label: '来源',
      headline: '查看项目和相关条款',
      rows: [
        { code: { name: 'AGPL-3.0', paths: 'LICENSE' }, line: '项目根目录采用 GNU Affero 通用公共许可证第 3 版。' },
        { code: { name: 'Examples', paths: 'examples/agents/README.md' }, line: '连接服务前，先看每个示例旁的配置和访问要求。' },
      ],
    },
    map: {
      label: '代码库',
      headline: '在工作区追踪请求',
      rows: [
        { code: 'services/kernel/', licence: 'AGPL-3.0', body: '查找读取单个 Subject 并检查其可见性的操作。' },
        { code: 'apps/web/', licence: 'AGPL-3.0', body: '看看版本页如何发起保存确认。' },
        { code: 'apps/web/public/agents/', licence: 'AGPL-3.0', body: '找到技能索引，阅读核对版本的说明。' },
        { code: 'apps/auth/', licence: 'AGPL-3.0', body: '在开发者控制台查看客户端注册和可选分享设置。' },
        { code: 'packages/client/', licence: 'AGPL-3.0', body: '追踪类型化请求或智能体的工具分派程序。' },
        { code: 'examples/agents/', licence: 'AGPL-3.0', body: '在仓库根目录启动本地 CLI 或 MCP 主机。' },
        { code: 'examples/connect/', licence: 'AGPL-3.0', body: '尝试本地登录，或打开离线阅读状态示例。' },
        { code: 'docs/', licence: 'AGPL-3.0', body: '查看产品指南、首个公开版本的范围和工程参考资料。' },
      ],
    },
    run: {
      label: '本地示例',
      headline: '免登录阅读指南',
      lead: '使用可信的仓库副本，安装指定版本的 Bun 和工作区依赖。本地运行时不设置源地址和账号。',
      blocks: [
        { sample: { language: 'sh', code: lines('bun examples/agents/cli.ts tools', 'echo \'{}\' | bun examples/agents/cli.ts rezics_capabilities') }, caption: '第一条命令打印输入架构。第二条报告当前会话可用的指南和访问级别。' },
        {
          sample: {
            language: 'ts',
            code: lines("import { rezicsAgent } from '@rezics/client/agent';", "import { guides } from './cli.ts';", '', 'const host = rezicsAgent({ guides });', "const guide = await host.call('rezics_guide', {", "  topic: 'subjects',", '});', 'console.log(guide);'),
          },
          caption: '在 examples/agents 目录的 TypeScript 示例中，将相同的指南读取器传给分派程序，查看结果。',
        },
      ],
    },
    statement: {
      text: '代码展示工具如何工作。',
      sub: '主机决定它何时出现。',
      note: '已连接的服务仍会核对读者身份和请求的操作。判断部署是否提供此功能前，先查看首个公开版本的范围。',
    },
  },
};

export default {
  id: 'developers',
  base: '/developers/',
  name: '开发者',
  theme: { field: '#3b4a5a', on: 'paper' },
  next: 'books',
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: '创建“保存到 REZICS”链接',
        description: '帮助读者保存确切版本，比较两种语言选项，判断集成是否需要注册登录客户端。',
      },
    },
    {
      slug: 'api',
      label: 'API 与 SDK',
      meta: {
        title: '使用 REZICS API 和 SDK 读取 Subject',
        description: '在开发环境的 OpenAPI 索引中找到 subject.get，查看要求，再用类型化客户端读取所选版本。',
      },
    },
    {
      slug: 'mcp-server',
      label: 'MCP 服务器',
      meta: {
        title: '运行本地 REZICS MCP 主机',
        description: '用 Bun 启动本地主机，查看助手可用的工具，为任务选择访问权限。',
      },
    },
    {
      slug: 'apps',
      label: '已连接应用',
      meta: {
        title: '用 REZICS 登录并分享一本书的阅读状态',
        description: '注册客户端，测试登录，处理读者分享或保留单条阅读状态的选择。',
      },
    },
    {
      slug: 'wiki-toolkit',
      label: 'Wiki 署名',
      meta: {
        title: '提议添加有来源的 Wiki 署名',
        description: '用 Subjects 指南区分两个版本，核实译者署名，并查看提案回执。',
      },
    },
    {
      slug: 'zones',
      label: 'Zone 页面',
      meta: {
        title: '分享读书会的阅读指南',
        description: '创建两页的 Zone，分享阅读顺序，检查未加入读书会的访客能看到什么。',
      },
    },
    {
      slug: 'open-source',
      label: '开源',
      meta: {
        title: '探索 REZICS 源码',
        description: '在 REZICS 仓库中找到网站、服务、类型化客户端和本地智能体示例。',
      },
    },
  ],
  strings,
} satisfies MiniSite<DevelopersStrings>;
