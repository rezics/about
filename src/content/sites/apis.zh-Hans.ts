import type { MiniSite } from '../schema';
import type { ApisStrings } from './apis';

export default {
  id: 'apis',
  base: '/apis/',
  name: 'API',
  theme: { kind: 'apis' },
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: '升级前核对 API 版本',
        description:
          '了解身份验证方式的变化如何影响时刻表应用，再追踪 REZICS Kernel 中的实际操作。',
      },
    },
    {
      slug: 'directory',
      label: '查找',
      meta: {
        title: '查找 API 操作',
        description:
          '在已安装的 REZICS 接口契约中查看 subject.get。核对请求所用的访问身份、版本和相关文档。',
      },
    },
    {
      slug: 'versions',
      label: '版本',
      meta: {
        title: '比较 API 版本和发布依据',
        description:
          '虚构的时刻表服务更改了访问要求。判断车站显示屏还能使用哪个版本。',
      },
    },
    {
      slug: 'specs',
      label: '规范',
      meta: {
        title: '了解 API 要求和测量结果',
        description:
          '核对操作的方法、路径、访问要求和响应。了解一次计时结果能说明当前部署的哪些情况。',
      },
    },
    {
      slug: 'connections',
      label: '关联内容',
      meta: {
        title: '从客户端追踪到 API 服务',
        description:
          '沿着智能体指南、本地 MCP 主机、类型化客户端和 Kernel 追踪一次 Subject 查询。',
      },
    },
    {
      slug: 'community',
      label: '社区',
      meta: {
        title: '撰写 API 集成报告',
        description:
          '讨论具体版本，点评文档，列出车站显示屏的依赖项。',
      },
    },
    {
      slug: 'publishing',
      label: '纠错',
      meta: {
        title: '依据来源修正 API 示例',
        description:
          '确认受影响的发行版，引用支持修改的规范。运行时观察结果另行记录。',
      },
    },
  ],
  strings: {
    example: '示例 · ',
    next: { label: '继续阅读', aria: '其他 API 指南' },
    closingBody: 'REZICS 仍在开发中。首个公开版本以图书和站内托管小说为主。通用合作伙伴 API 已推迟。',
    pictures: {
      hero: '暖白色纸面上，几张浅蓝色的纸交叠，边缘打着整齐排列的圆孔，底下露出一张深蓝色的纸。',
      request: '五张浅蓝色的纸片像闸门一样排成一列，一条深灰蓝色的纸带依次穿过每张纸上的切口。',
      versions: '六张浅蓝色卡纸依次错开排成扇形，颜色由浅渐深，顶端的圆孔逐张对齐。',
      specs: '三张浅蓝色厚纸交叠，角落各有一圈空白方形压纹，底下露出深灰蓝色纸面。',
      connections: '一张浅蓝色的纸中央打着一排圆孔，土黄色、浅绿色和深青色三条纸带从边缘伸来，分别穿进一个孔。',
    },
    home: {
      hero: {
        headline: '核对应用调用的版本。',
        lede: '车站显示屏无需密钥就能读取发车信息。下一个 API 版本却要求提供密钥。先看这个虚构的升级案例，再了解如何查看 REZICS 的开发版 API。',
      },
      pages: {
        eyebrow: '集成指南',
        headline: '从请求代码查到相关依据',
        rows: {
          directory: '在已安装的接口契约中查找操作',
          versions: '比较版本',
          specs: '查看访问要求',
          connections: '追踪 Subject 查询',
          community: '向团队解释结果',
          publishing: '修正过时的示例',
        },
      },
      directory: {
        eyebrow: 'REZICS Kernel',
        headline: '查看单个操作，无需执行',
        lead: '在已配置的部署环境中，先查看当前访问者的 OpenAPI 索引。找到 subject.get 并查看定义。即使操作列在索引中，客户端调用时仍需通过权限检查。',
        link: '查找 Subject 操作',
      },
      statement: {
        lead: '第二版仍能满足车站需求。',
        rest: '第三版需要密钥，显示屏还没有。',
      },
      parts: {
        eyebrow: '版本审查',
        headline: '切换前要核对哪些内容',
        lead: '在时刻表示例中，车站团队要判断现有显示屏能否继续读取发车信息。服务商文档里的一处小改动影响了整个项目。',
        notes: {
          identity: '确认新文档描述的是同一家服务商的同一项时刻表服务。',
          editions: '把现有的 v2 调用和拟采用的 v3 调用并排列出。记下显示屏目前使用的版本。',
          specs: '比较发车查询操作的身份验证方式。新版要求提供 API 密钥。',
          credits: '交通管理部门发布规范，另一个团队维护显示屏软件。',
          ratings: '文档质量评分无法说明旧客户端能否正常工作。',
          discussion: '向其他车站请教切换经验时，注明确切版本。',
          follow: '决定继续使用 v2 前，先查服务商是否公布了停用日期。',
          lists: '把显示屏、客户端库和 API 版本列在一起，方便下一位维护者重复核对。',
        },
      },
      connections: {
        eyebrow: '关联内容',
        headline: '追踪实际请求',
        lead: '助手可以根据指南选择工具。本地 REZICS 主机提供工具，客户端发送请求，由 Kernel 决定读者能看到哪些内容。',
        link: '追踪查询',
      },
      closing: '按项目需要，尽量缩小集成范围。',
    },
    directory: {
      hero: {
        headline: '查询单个操作。',
        lede: '已知一个 REZICS 版本 ID，要找到对应的目录记录，先看当前部署的接口契约。它可能与仓库示例不同。',
      },
      facets: {
        eyebrow: '查找',
        headline: '查找 subject.get',
        lead: '以下读取操作使用部署方提供的 Kernel 源地址。首个公开版本不包含通用合作伙伴 API。',
        rows: [
          { title: '先确认访问身份', body: '查找和最终读取时使用同一身份。队友的权限可能不同。' },
          { title: '查看索引', body: 'GET /v1/openapi.json?view=index 列出当前部署中该访问者可见的操作。' },
          { title: '选择 ID', body: '找到 subject.get。核对操作 ID 及其路径和方法。' },
          { title: '请求定义', body: 'GET /v1/openapi.json?operationId=subject.get 只返回此操作的接口契约。' },
          { title: '核对权限动作', body: '读取 Subject 对应 subject:read。服务还会检查访问目标的权限。' },
          { title: '确认输入', body: 'GET /v1/subjects/{id} 需要一个 Subject UUID。用所选版本的 ID 替换带花括号的占位符。' },
          { title: '查看响应', body: '核对成功响应的结构和可能的错误。应用需要处理版本不可用的情况。' },
          { title: '记录环境', body: '随结果记下部署版本和日期。共享笔记中不要包含凭据或私人数据。' },
        ],
      },
      complete: {
        lead: '路径集合为空有两种可能。',
        rest: '操作可能不存在，也可能对当前访问者不可用。',
        note: '检查拼写和已安装的修订版。别因为名称相似就换用无关操作。',
      },
      identity: {
        eyebrow: '智能体工具',
        headline: '让助手核对同一份定义',
        lead: '连接 REZICS 主机后，先列出可用工具。以下步骤只读取接口契约。',
        rows: [
          { title: 'rezics_capabilities', body: '在当前会话中查找 API 发现工具。指南中提到的工具可能已被主机禁用。' },
          { title: 'rezics_operations', body: '用关键词 subject 和 get 搜索，指定方法 GET。如有更多结果，使用下一页的偏移量。' },
          { title: 'rezics_operation', body: '传入确切的操作 ID。查看权限动作、开放范围、响应码和可用章节。' },
          { title: 'section', body: '需要详细信息时，请求 responses 部分。结果过大时，用返回的键缩小范围。' },
        ],
      },
      views: {
        eyebrow: '决策',
        headline: '把四项答案记在一起',
        lead: '读取版本前，记下从接口契约中查到的信息。四项都吻合后，再使用配置好的客户端。',
        tiles: [
          { name: '操作', line: 'subject.get' },
          { name: '方法', line: 'GET' },
          { name: '路径', line: '/v1/subjects/{id}' },
          { name: '权限动作', line: 'subject:read' },
        ],
        caption: '字段取自 REZICS 开发版接口契约。可用内容取决于当前部署。',
      },
      closing: '核对接口契约后再选客户端。',
    },
    versions: {
      hero: {
        headline: '时刻表升级改变了读取权限。',
        lede: '示例中的虚构车站通过时刻表 API 第二版显示发车信息。团队正在考虑访问要求不同的新版。',
      },
      closed: {
        lead: '旧显示屏仍在为乘客服务。',
        rest: '升级前要想好如何满足新要求。',
      },
      sequence: {
        eyebrow: '发布历史',
        headline: '同一时刻表服务的四个版本',
        lead: '对照查看服务商公告和发布说明。显示屏发出匿名请求，这里仍可用的版本中只有一个接受匿名请求。',
        tiles: [
          { name: 'v1', rel: '已撤回', line: '6 月 18 日停止匿名读取。' },
          { name: 'v2', rel: '可用', line: '8 月 12 日的说明允许匿名读取。' },
          { name: 'v3', rel: '可用', line: '10 月 1 日的规范要求提供密钥。' },
          { name: 'v4', rel: '已宣布', line: '10 月 19 日的公告提议沿用这一规则。' },
        ],
        caption: '服务、版本、日期和访问规则均为虚构。',
      },
      events: {
        eyebrow: '依据',
        headline: '把日期和事件一一对应',
        lead: '团队看到 v4 公告，想知道 v2 是否已经停用。每件事都要分别查证。',
        rows: [
          { title: '公告', body: '一则公告介绍 v4 拟议的变更。' },
          { title: '日程', body: '目标日期能提醒团队何时复查，无法证明版本已发布。' },
          { title: '获取途径', body: 'v3 发布公告写明，符合新要求的客户端可以使用该操作。' },
          { title: '延期', body: '如果服务商调整 v4 的日期，保留两份公告，方便其他维护者追溯变更。' },
          { title: '停用', body: 'v1 公告明确表示停止服务。判断 v2 是否停用前，也要找到相应公告。' },
        ],
      },
      follow: {
        eyebrow: '决策',
        headline: '规划车站的下一步',
        lead: '团队考察其他方案时，显示屏可以继续使用 v2。在这个例子里，服务商尚未公布该版本的停用日期。',
        rows: [
          { title: '核对必需字段', body: '确认新服务仍提供站台号和计划发车时间。' },
          { title: '阅读服务商条款', body: '查看服务商接受哪些客户端，以及数据的预期用途。' },
          { title: '检查客户端库', body: '找到支持目标 API 版本的发行版。记下两个版本号。' },
          { title: '走完整个流程', body: '先核对响应，再看显示屏。即使请求成功，车次仍可能列在错误的站台下。' },
        ],
        footnote: '记录决策时附上测试日期。执行变更前再查一次服务商公告。',
      },
      closing: '追查自己的客户端使用的版本。',
    },
    specs: {
      hero: {
        headline: '了解一次调用的要求。',
        lede: '在时刻表 API 中，读取今天的发车信息和更改时刻表可能需要不同权限。比较报告前，先确认具体操作和发行版。',
      },
      facts: {
        eyebrow: '规范',
        headline: '细读服务商文档',
        lead: '在这个虚构示例中，发车查询操作从 v2 允许匿名读取改为 v3 必须提供 API 密钥。',
        rows: [
          { title: '操作', body: '确认方法和路径。站点查询可用，并不能说明显示屏能否读取发车信息。' },
          { title: '访问权限', body: '核对这个操作在该版本中的要求。不要根据服务的公开网站推断。' },
          { title: '响应', body: '找到站台号字段以及缺值处理规则。确定站台未知时屏幕该显示什么。' },
          { title: '来源', body: '每项说法都附上文档版本、发布日期和章节。后续测试只能说明受测配置的情况。' },
        ],
      },
      measure: {
        lead: '服务商说明预期行为。',
        rest: '测量记录实际结果。',
      },
      fields: {
        eyebrow: '测量',
        headline: '让计时结果有参考价值',
        lead: '假设一座车站报告耗时中位数为 180 毫秒。要和另一座车站比较，先弄清测量方法。',
        rows: [
          { title: '指标', body: '从发出请求计时，直到收到完整响应。' },
          { title: '方法', body: '车站取 21 次成功请求的耗时中位数，另报失败情况。' },
          { title: '条件', body: '测试在同一座车站通过有线网络进行，缓存已预热，每次使用相同的 v2 请求。' },
          { title: '单位', body: '统一以毫秒记录。比较前先换算以秒为单位的结果。' },
          { title: '时间', body: '保留日期和测试时段。早班车运营期间，服务商的负载可能不同。' },
        ],
        footnote: '这些数字仅用于说明方法，不代表任何真实服务或 REZICS 的性能。',
      },
      absent: {
        eyebrow: '缺少的数据',
        headline: '明确标出未知值',
        lead: '缺少站台号时，乘客不知道去哪个站台。另一座车站可能真有 0 号站台。选择默认值前，先看服务商如何表示这两种情况。',
      },
      closing: '编写客户端前，先读对应的接口契约。',
    },
    connections: {
      hero: {
        headline: '用四种工具追踪一次查询。',
        lede: '读者想知道某位译者参与了哪个版本。指南、主机、客户端和服务各有分工。',
      },
      relations: {
        eyebrow: 'REZICS 示例',
        headline: '从助手到目录',
        lead: '以已连接且允许读取 Subject 的开发环境为例。从公开的版本链接开始。',
        rows: [
          { title: '技能', body: 'Subjects 指南介绍如何区分作品和版本，以及如何对照来源核对署名。' },
          {
            title: 'MCP 主机',
            body: '本地主机可能为当前会话提供 subject_inspect。它接受确切的 Subject ID，也可以只读取一个属性。',
          },
          {
            title: '类型化客户端',
            body: '主机通过配置好的 Kernel 客户端发送请求。客户端更新后，助手收到的字段可能变化。',
          },
          { title: 'Kernel', body: '服务先检查权限，再返回记录。助手应指明版本，并引用相应的署名依据。' },
        ],
      },
      both: {
        lead: '工具可以返回标题，',
        rest: '署名却可能仍待核实。',
      },
      provider: {
        eyebrow: '署名',
        headline: '找对地方反馈缺失信息',
        lead: '如果缺少操作，检查主机启用的主题和当前部署的接口契约。如果记录缺少署名，先找出版方资料，再提议补录。',
        more: '分开记录工具版本和版本条目的修订号。软件更新和编辑纠错可能发生在不同日期。',
      },
      neighbours: {
        eyebrow: '下一步',
        headline: '逐项检查请求流程',
        lines: {
          mcp: '检查会话工具',
          skills: '阅读 Subjects 指南',
          software: '比较客户端发行版',
        },
        developers: { name: '开发者', line: '查询 Kernel 操作' },
      },
      closing: '从项目确实需要的一次读取开始。',
    },
    community: {
      hero: {
        headline: '写一份有用的集成报告。',
        lede: '有团队觉得 v3 时刻表指南清楚易懂，也有团队在更新车站显示屏时遇到困难。先看看每条评论回答的是什么问题。',
      },
      rating: {
        eyebrow: '评论示例',
        headline: '围绕指南本身评价',
        lead: '假设团队正在给一份虚构时刻表规范的清晰度打分。保留足够的背景，让下一个团队能判断这些经验是否适用。',
        rows: [
          { title: '问题', body: '新维护者能找到读取发车信息的要求吗？' },
          { title: '量表', body: '提问前先定义评分两端的含义。例如，一分代表未列出要求，五分代表示例解释得很完整。' },
          { title: '版本', body: '注明 v3 指南的修订版。后续修订中新增的示例可能改变答案。' },
          { title: '群体', body: '车站维护者和规范发布团队的需求不同。' },
          { title: '人数', body: '一起看完示例的三位同事提供的视角，比多个独立团队更有限。' },
        ],
      },
      discussion: {
        lead: '说明问题出现的具体位置。',
        rest: '将修复记录关联到解决问题的版本。',
      },
      lists: {
        eyebrow: '项目清单',
        headline: '给下一位维护者一个起点',
        lead: '这个示例项目列出车站显示屏的组成部分，以及核对文档所用的助手。每项都附有用途说明。',
        tiles: [
          { kind: 'apis', rel: 'API', name: '发车信息 v2', line: '时间和站台号' },
          { kind: 'apis', rel: 'API', name: '站点查询', line: '车站名称和标识符' },
          { kind: 'software', rel: '软件', name: '显示屏客户端', line: '将每个响应转换为一行信息' },
          { kind: 'mcp', rel: 'MCP', name: '指南阅读器', line: '读取所选规范' },
          { kind: 'skills', rel: '技能', name: '版本检查', line: '比较两个版本' },
        ],
        caption: '虚构车站项目，未连接实际服务。',
      },
      zone: {
        eyebrow: '社区与 Zone',
        headline: '将讨论与指南分开',
        lead: '可以在 Realm 讨论是否升级。团队达成一致后，可在 Zone 展示简短的阅读指南。首个公开版本计划支持作者编写的 Zone 页面。',
        link: '探索 Zone',
      },
      closing: '分享足够的细节，方便其他读者核对。',
    },
    publishing: {
      hero: {
        headline: '修正关于某个版本的说法。',
        lede: '一份示例集成指南称，任何车站都能匿名读取发车信息。这对 v2 来说准确，却会误导 v3 的读者。',
      },
      path: {
        eyebrow: '纠错',
        headline: '先限定适用范围，再改写',
        rows: [
          { title: '找到受影响的文档', body: '记下指南的确切版本和涉及发车信息的段落。' },
          { title: '确认服务', body: '对照指南示例核对服务商、操作和 API 发行版。' },
          { title: '查找来源', body: '使用服务商的 v3 规范，记下说明访问要求的章节。' },
          { title: '只做必要修改', body: '说明 v2 允许匿名读取，v3 要求提供密钥。将原示例保留在对应版本下。' },
          { title: '说明不确定之处', body: '团队还没有收到 v4 发布公告。把拟议要求与当前操作说明分开。' },
          { title: '检查结果', body: '回看修正后的段落，打开引用来源。再从新维护者的角度读一遍。' },
        ],
      },
      proposal: {
        eyebrow: '辅助审查',
        headline: '给助手一个范围明确的问题',
        lead: '先让助手拟稿。在 REZICS 中，提交目录提案需要可用的 Subject、合适的属性和贡献权限。此例涉及一份虚构指南。',
        rows: [
          { title: '目标', body: '指明确切的文档和修订版。' },
          { title: '变更', body: '请助手改正一句关于发车查询操作的说明。' },
          { title: '证据', body: '要求引用服务商对应版本指南中的具体章节。' },
          { title: '方法', body: '让助手比较两个版本，说明原文适用于哪一版。' },
          { title: '不确定之处', body: '如果无法确认发行版，保留问题并请对方提供其他来源。' },
          { title: '批准', body: '授权公开提交前，核对最终文本和提交位置。' },
        ],
      },
      paid: {
        lead: '成功的测试可以佐证观察结果。',
        rest: '已发布的条款仍需单独提供来源。',
      },
      provider: {
        eyebrow: '跟进',
        headline: '服务商修订指南后',
        lead: '记下修订日期。后续澄清可以解释此前的结果，原文当时的表述依然不变。',
        more: '在原报告中保留旧引用，在修正处添加新引用。确认两者指向同一操作。',
      },
      closing: '采用读者可以回查的来源。',
    },
  },
} satisfies MiniSite<ApisStrings>;
