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
    nextSite: '다음 사이트',
    more: { label: '개발자', headline: '다른 연동 선택' },
    closing: {
      title: '독자의 결정에서 시작하세요.',
      body: '도구를 연결하기 전에 정확한 필드, 권한, 출시 범위를 확인하세요.',
    },
  },
  alts: {
    hero: '따뜻한 흰 종이 위쪽, 오른쪽, 아래쪽에서 뻗어 나온 세 장의 종이 끝이 짙은 청회색 종이 한 장 아래에 겹쳐 있습니다.',
    mcp: '짙은 청회색 종이에 줄지어 뚫린 구멍 사이로 연한 파란 종이 띠가 위아래로 지나갑니다.',
    apps: '정사각형 종이 네 장이 크기순으로 겹쳐 있습니다. 가장 바깥은 짙은 청회색이고 맨 위에는 가장 작은 연한 파란 종이가 놓여 있습니다.',
    wiki: '두꺼운 미색과 연한 파란 종이가 가지런히 쌓여 있고, 옆에는 길고 가는 짙은 청회색 종이 세 장이 놓여 있습니다.',
    zones: '짙은 청회색 종이를 작게 세워 창을 낸 틀로 접었고, 뒤에는 연한 파란 종이가 서 있습니다.',
  },

  landing: {
    hero: {
      headline: '책에 저장 링크를 추가하세요.',
      lede: '독자가 화면에 보이는 바로 그 판본을 저장하도록 도우세요. 독자가 REZICS에서 확정하며 상점에는 콜백이 전송되지 않습니다. 이 연동은 개발 중입니다.',
    },
    ways: {
      label: '저장 링크 비교',
      headline: '같은 판본, 다른 언어',
      lead: '두 언어의 독자에게 프랑스어 문고본을 판매한다고 가정해 보세요. 개발자 안내서에서 \'REZICS에 저장 링크 만들기\'를 고르세요. 실제 책과 언어, 출판사, ISBN을 대조하세요.',
      person: { label: '링크 언어', body: '언어를 바꿔 HTML을 비교하세요. 예시 ID를 생성기에서 확인한 Subject ID로 바꾸세요.' },
      calls: [
        {
          label: '영어',
          sample: { language: 'html', code: saveLink('en', 'Save to REZICS') },
        },
        {
          label: '프랑스어',
          sample: {
            language: 'html',
            code: saveLink('fr', 'Enregistrer dans REZICS'),
          },
          caption: '도착 페이지의 언어가 바뀝니다. 책은 프랑스어 그대로입니다.',
        },
      ],
      shared: {
        label: '판본 ID 예시',
        sample: { language: 'text', code: edition },
      },
    },
    pages: {
      label: '연동',
      headline: '필요한 접근 범위 선택',
      lead: '저장 링크에는 등록이 필요 없습니다. 로그인, 에이전트 도구, 개발 API에는 각각 요건이 있습니다. 범용 파트너 API는 첫 공개 버전에 포함되지 않습니다.',
      lines: {
        api: '타입 지정 클라이언트로 판본 하나 조회',
        'mcp-server': '로컬 호스트에 어시스턴트 연결',
        apps: '독서 상태 하나의 공유 요청',
        'wiki-toolkit': '출처와 함께 크레딧 제안',
        zones: '독서 모임 안내 공개',
        'open-source': '로컬 예시 실행',
      },
    },
    statement: {
      text: '클릭으로 누군가 링크를 따라갔다는 것은 알 수 있습니다.',
      sub: '독자가 책을 저장했는지는 링크를 통해 상점에 알려지지 않습니다.',
    },
    rules: {
      label: '링크 검토',
      headline: '버튼을 추가하기 전에',
      rows: [
        { title: '정확한 판본 확인', code: 'subjectId', body: '제목을 찾거나 공개 Subject 주소를 붙여 넣으세요. 일치하는 판본의 UUID를 쓰세요. 두 번역본의 표지가 같을 수 있습니다.' },
        { title: '인터페이스 선택', code: '/en/ · /fr/', body: '독자에게 맞는 언어를 설정하세요. 결과를 미리 보고 여전히 같은 판본인지 확인하세요.' },
        { title: '검토 화면 열기', code: '?slot=save', body: '페이지를 바로 여는 일반 링크를 쓰세요. 독자는 로그인하고 상태와 공개 범위를 고른 뒤 확정하거나 나갈 수 있습니다.' },
        { title: '결정은 비공개로 유지', code: 'rel="noopener noreferrer"', body: '저장 과정에서 상점에 콜백을 보내지 않습니다. 독서 모임이 회원의 상태를 알아야 한다면 등록된 클라이언트로 따로 요청하세요.' },
      ],
    },
    hubs: {
      label: '에이전트 도구',
      headline: '도구의 출처 추적',
      lead: '동작을 제안하는 안내서와 도구를 제공하는 호스트, 접근을 확인하는 API를 찾으세요. 각각 독립적으로 바뀔 수 있습니다.',
      items: [
        { kind: 'mcp', line: '호스트의 도구 목록 살펴보기' },
        { kind: 'skills', line: '작업 지침 읽기' },
        { kind: 'apis', line: '특정 작업 확인' },
      ],
    },
  },

  api: {
    hero: {
      headline: '링크에 연결된 판본을 조회하세요.',
      lede: '판본의 Subject ID부터 시작하세요. 타입 지정 클라이언트로 REZICS 설치 환경에서 해당 항목을 읽을 수 있습니다. 이 개발 계약은 사이트를 지원하는 서비스인 Kernel을 설명합니다. 범용 파트너 API는 추후로 미뤘습니다.',
    },
    anatomy: {
      label: '탐색',
      headline: '작업 먼저 찾기',
      request: {
        language: 'http',
        code: lines('GET /v1/openapi.json?view=index', 'GET /v1/openapi.json?operationId=subject.get'),
      },
      caption: '설치 환경에 설정된 Kernel 오리진으로 보내는 별도 요청 두 개입니다. 둘 다 같은 조회 사용자를 쓰세요.',
      rows: [
        { code: 'view=index', title: '작업 찾기', body: '색인에서 Subject 하나를 읽는 작업을 검색하세요. 설치 버전과 현재 사용자에 따라 보이는 내용이 달라집니다.' },
        { code: 'operationId=subject.get', title: '계약 읽기', body: '매개변수와 응답을 확인하세요. 경로가 비어 있으면 알 수 없는 작업이거나 이 사용자가 이용할 수 없는 작업입니다.' },
        { code: 'subject:read', title: '접근 권한 확인', body: '색인에 있는 작업도 특정 요청을 거부할 수 있습니다. 같은 신원으로 대상을 확인하세요.' },
        { code: 'GET /v1/subjects/{id}', title: '판본 ID 사용', body: '자리표시자를 확인한 공개 UUID로 바꾸세요. 책과 해당 문고본은 ID가 다릅니다.' },
        { code: 'application/problem+json', title: '오류 코드 읽기', body: '문제 코드에 따라 대응을 고르세요. 코드가 같아도 번역된 메시지는 바뀔 수 있습니다.' },
      ],
    },
    replay: {
      label: '에이전트 관점',
      headline: '어시스턴트에서 같은 계약 확인하기',
      lead: '연결된 호스트는 두 가지 탐색 도구를 제공할 수 있습니다. rezics_operations로 검색하고 rezics_operation으로 정확한 ID나 한 섹션을 조회하세요. 이 입력은 작업을 실행하지 않고 문서를 읽습니다.',
      responses: [
        {
          label: '검색',
          sample: { language: 'json', code: lines('{', '  "query": "subject get",', '  "method": "GET"', '}') },
        },
        {
          label: '살펴보기',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get"', '}') },
        },
        {
          label: '응답 확인',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get",', '  "section": ["responses"]', '}') },
        },
      ],
    },
    sdk: {
      label: 'TypeScript',
      headline: 'Subject 하나 조회',
      lead: '저장소에 @rezics/client가 포함됩니다. 앱에서 이 함수에 Kernel 오리진과 선택한 UUID를 전달하세요. 반환된 Subject와 독자가 선택한 판본을 비교하세요.',
      sample: {
        language: 'ts',
        code: lines('import {', '  createKernelClient, decodeKernelFailure,', "} from '@rezics/client';", '', 'async function readEdition(origin: string, id: string) {', '  const client = createKernelClient(origin);', '  const result = await client.subjects({ id }).get();', '  if (result.error) throw decodeKernelFailure(result);', '  return result.data.subject;', '}'),
      },
      caption: '작업 공간의 클라이언트 예시를 변형했습니다. 디코딩된 실패는 호출자가 처리합니다.',
      openapi: '생성된 클라이언트와 OpenAPI 문서는 같은 등록 작업을 설명합니다. 두 버전이 다르면 설치 환경의 계약을 확인하세요.',
      code: { path: 'packages/client/README.md' },
    },
    reads: {
      label: '복구',
      headline: '결과에 따라 다음 단계 선택',
      rows: [
        { code: 'problem', body: '검증된 오류에는 코드와 요청 ID가 있습니다. 사용자 메시지에 비공개 세부 정보를 넣지 마세요.' },
        { code: 'http · malformed · transport', body: '응답 형식이 다르거나 검증에 실패하거나 응답이 오지 않을 수 있습니다. 이유를 추측하지 말고 결과를 받을 수 없다고 알리세요.' },
        { code: 'effect_status', body: '적용으로 표시된 쓰기는 상태를 다시 읽으세요. 전달 여부가 불확실하면 결과를 확인하는 동안 원래 입력과 키를 보관하세요.' },
        { code: 'Retry-After', body: '지정된 시간만큼 기다린 뒤 재시도하세요. 오래된 수정본이라면 최신 버전을 읽고 변경을 다시 검토하세요.' },
      ],
    },
  },

  mcp: {
    hero: {
      headline: '어시스턴트에 로컬 안내서를 제공하세요.',
      lede: '신뢰할 수 있는 체크아웃에서 REZICS Model Context Protocol 호스트를 시작하세요. 서비스 연결이나 로그인 전에도 판본 확인 방법을 설명할 수 있습니다.',
    },
    adapter: {
      label: '로컬 도구',
      headline: '책에 관한 질문부터 시작하기',
      body: [
        '두 번역본을 각각 알맞은 판본과 연결하는 안내서를 찾아 달라고 하세요. 연결 없이도 확인 방법과 필요한 필드를 알려 줄 수 있습니다.',
        '실제 책을 찾으려면 호스트에 Kernel 오리진과 해당 도구 접근 권한이 필요합니다. 근거만으로 판본을 구분할 수 없다면 판단을 보류하세요.',
      ],
    },
    connect: {
      label: '설정',
      headline: '호환 클라이언트 연결',
      rows: [
        { title: '작업 공간 확인', code: 'bun examples/agents/cli.ts tools', body: 'Bun 의존성을 설치한 저장소 루트에서 활성 도구와 입력 스키마를 살펴보세요.' },
        { title: '작업 디렉터리 설정', code: 'bun examples/agents/cli.ts mcp', body: '체크아웃 루트를 쓰세요. 클라이언트 명령은 bun, 인수는 ["examples/agents/cli.ts","mcp"]로 설정하세요. 호스트는 표준 입출력으로 읽고 씁니다.' },
        { title: '세션 살펴보기', code: 'tools/list', body: '클라이언트에 사용 가능한 도구 목록을 요청하세요. 빈 객체로 rezics_capabilities를 호출해 접근 수준과 안내서 목록을 확인하세요.' },
        { title: '지침 읽기', code: 'resources/read', body: 'resources/list가 반환한 URI를 고르세요. 도구 호출만 지원하는 클라이언트는 같은 주제로 rezics_guide를 쓸 수 있습니다.' },
      ],
    },
    same: {
      label: '계약 조회',
      headline: '연결된 도구와 API 대조',
      calls: [
        { label: 'Kernel 요청', sample: { language: 'http', code: 'GET /v1/openapi.json?operationId=subject.get' } },
        {
          label: 'MCP 도구 호출',
          sample: {
            language: 'json',
            code: lines('{', '  "name": "rezics_operation",', '  "arguments": {', '    "operationId": "subject.get"', '  }', '}'),
          },
          caption: 'API 탐색이 활성화된 호스트에서 tools/call에 이 매개변수를 쓰세요.',
        },
      ],
      shared: {
        label: '비교할 필드',
        sample: { language: 'text', code: lines('subject.get', 'GET /v1/subjects/{id}', 'subject:read') },
      },
      caption: '이 예시는 정의를 읽습니다. 실제 판본은 도구를 제공하는 호스트에서 확인된 Subject ID로 subject_inspect를 사용해 살펴보세요.',
    },
    tools: {
      label: '도구 참조',
      headline: '대화 기록에서 출처를 인용한 메모까지',
      lead: '각 행에 도구의 접근 수준과 일부 입력 필드가 나옵니다. 전체 스키마는 세션의 도구 목록을 보세요. 호스트에 따라 일부 도구만 보일 수 있습니다.',
      scopes: '접근 수준',
      groups: [
        {
          name: 'Subject 확인',
          tools: [
            { title: '여기서 쓸 수 있는 안내서와 접근 수준을 나열합니다.', code: { tool: 'rezics_capabilities', op: 'local', scopes: ['{}'] } },
            { title: '제목과 언어로 책을 찾습니다.', code: { tool: 'subject_search', op: 'read', scopes: ['text', 'language'] } },
            { title: '특정 유형의 필드를 조회합니다.', code: { tool: 'subject_describe', op: 'read', scopes: ['typeId', 'propertyId'] } },
            { title: '판본의 현재 근거를 읽습니다.', code: { tool: 'subject_inspect', op: 'read', scopes: ['subjectId'] } },
            { title: '저장한 접수증으로 이전 제안의 결정을 확인합니다.', code: { tool: 'subject_proposal_status', op: 'read', scopes: ['candidate'] } },
          ],
        },
        {
          name: '대화 검토',
          tools: [
            { title: '로컬에서 가져온 메시지 중 선택한 것만 남깁니다.', code: { tool: 'conversation_project', op: 'local', scopes: ['conversation', 'selection'] } },
            { title: '선택한 형식으로 로컬 사본을 저장합니다.', code: { tool: 'conversation_export', op: 'local', scopes: ['conversation', 'format'] } },
            { title: '이 기기에서 내보내기 결과와 경고를 확인합니다.', code: { tool: 'conversation_import', op: 'local', scopes: ['source'] } },
            { title: '인용할 공개 버전 하나를 읽습니다.', code: { tool: 'conversation_get', op: 'read', scopes: ['id', 'revisionId'] } },
            { title: '비공개 초안에서 정확히 선택한 부분을 검토합니다.', code: { tool: 'conversation_preview', op: 'private', scopes: ['id', 'expectedRevisionId', 'selection'] } },
            { title: '저자가 허락한 경우에만 검토한 선택 부분을 공개합니다.', code: { tool: 'conversation_publish', op: 'publish', scopes: ['id', 'selection', 'previewSha256', 'permissionConfirmed', 'key'] } },
            { title: '검토를 위해 비공개 초안을 다시 엽니다.', code: { tool: 'conversation_draft', op: 'private', scopes: ['id'] } },
            { title: '검토한 대화를 비공개로 저장합니다.', code: { tool: 'conversation_create', op: 'draft', scopes: ['conversation', 'key'] } },
          ],
        },
        {
          name: '메모 작성',
          tools: [
            { title: '본문과 인용을 로컬에서 렌더링합니다.', code: { tool: 'knowledge_prepare', op: 'local', scopes: ['content'] } },
            { title: 'Subject의 비공개 노트 목록을 불러옵니다.', code: { tool: 'knowledge_notebooks', op: 'private', scopes: ['subjectId'] } },
            { title: '선택한 노트에 초안을 저장합니다.', code: { tool: 'knowledge_create', op: 'draft', scopes: ['notebookId'] } },
            { title: '저자가 공개하면 공개된 수정본을 별도로 다시 읽습니다.', code: { tool: 'knowledge_get', op: 'read', scopes: ['documentId'] } },
          ],
        },
      ],
    },
    limits: {
      label: '권한',
      headline: '이 세션의 접근 권한 선택',
      rows: [
        { title: '로컬', body: '안내서와 가져오기 도구는 오리진 없이 작동합니다. 원격 모델은 전달받은 프롬프트와 도구 결과를 볼 수 있습니다.' },
        { title: '연결됨', body: 'REZICS_ORIGIN으로 Kernel을 선택합니다. 비공개 조회에는 신뢰하는 호스트에 계정과 토큰도 필요합니다. 메시지와 도구 인수에 인증 정보를 넣지 마세요.' },
        { title: '변경', body: 'REZICS_AGENT_ACCESS 기본값은 read입니다. 비공개 변경은 draft, 승인된 공개 작업은 publish를 쓰세요. 서비스는 각 동작을 확인합니다.' },
      ],
    },
  },

  apps: {
    hero: {
      headline: '책 한 권에 관해 물어보세요.',
      lede: '독서 모임에서 누가 이달의 판본을 다 읽었는지 알고 싶어 합니다. 회원은 REZICS로 로그인하고 상태 공유 여부는 따로 정할 수 있습니다.',
    },
    layers: {
      label: '독자 선택',
      headline: '어느 쪽이든 참여 허용',
      body: ['한 회원은 스냅샷을 공유합니다. 다른 회원은 로그인하고 모든 선택 필드를 건너뜁니다. 둘 다 토론에 참여할 수 있어야 합니다. 어느 경우에도 모임은 회원의 서재를 볼 수 없습니다.'],
    },
    each: {
      label: '등록',
      headline: '올바른 게시자로 클라이언트 테스트',
      rows: [
        { title: '게시자 선택', body: '계정에서 개발자 콘솔을 여세요. 개인 앱이나 조직 앱 관리를 고르세요. 등록은 원래 게시자에게 귀속됩니다.' },
        { title: '클라이언트 추가', body: '새 앱에서 플랫폼을 고르고 정확한 반환 주소를 등록한 뒤 이 클라이언트에 필요한 선택 필드만 활성화하세요. 다른 권한에는 별도 클라이언트를 추가하세요.' },
        { title: '로컬 로그인 시험', body: '안내서의 예시를 쓰세요. 소유자나 게시 조직의 현 구성원으로 테스트하세요. 승인과 거부를 모두 확인하세요.' },
        { title: '심사 요청', body: '공개 사용을 위해 콜백과 동일한 HTTPS 오리진의 홈페이지, 개인정보 처리방침, 지원 페이지를 각 클라이언트와 함께 제출하세요. 목록 등재는 선택 사항입니다.' },
      ],
    },
    authorize: {
      label: 'OpenID Connect',
      headline: '승인된 스냅샷 읽기',
      sample: {
        language: 'http',
        code: lines('GET /connect/.well-known/openid-configuration', 'GET /connect/userinfo'),
      },
      caption: '로그인 흐름에 디스커버리를 쓰세요. 승인 후 발급된 액세스 토큰으로 UserInfo를 읽으세요. ID 토큰에는 선택적 프로필이나 독서 정보가 없습니다.',
    },
    consent: {
      label: '공유',
      headline: '누락 필드 대비',
      rows: [
        { text: '로그인은 이 앱 안에서 회원을 식별합니다. 검증한 issuer와 subject를 함께 쓰세요.', code: 'openid · sub' },
        { text: '필요할 때만 표시 이름이나 공개 핸들을 요청하세요.', code: 'profile' },
        { text: '이메일과 인증 여부에는 회원의 별도 승인이 필요합니다.', code: 'email' },
        { text: '이 범위에서는 저장된 책이나 판본 하나의 소문자 UUID를 요청에 담으세요. 다른 요청에는 ID를 빼세요.', code: 'reading_status · subject_id' },
        { text: '반환된 ID와 유형을 요청과 대조하세요. 상태는 내부 구조를 해석하지 않고 그대로 쓰세요. 진도, 메모, 기록은 비공개입니다.', code: 'subject_id · subject_type · state' },
      ],
      note: '회원이 모든 선택 요청을 거절해도 로그인할 수 있습니다. 상태가 없으면 앱에 답이 없는 것입니다.',
    },
    revoke: {
      label: '로그인 후',
      headline: '접근이 종료되면',
      rows: [
        { title: '5분', body: '앱은 최대 5분 동안 승인된 필드를 가져올 수 있습니다. 스냅샷은 독자의 이후 변경 사항을 추적하지 않습니다.' },
        { title: '공유 관리', body: '독자는 특정 범주의 공유를 더 일찍 중단할 수 있습니다. 서비스에는 이미 받은 정보의 사본이 남아 있을 수 있습니다.' },
        { title: '보안', body: '독자는 계정에서 앱 연결을 끊을 수 있습니다. 앱 자체의 계정 기록은 별개입니다.' },
        { title: '디렉터리', body: '등재를 취소하면 사람들이 클라이언트를 찾는 경로가 바뀝니다. 기존 연결은 유지됩니다.' },
      ],
    },
  },

  wiki: {
    hero: {
      headline: '번역자 크레딧을 확인하세요.',
      lede: '두 판본의 제목, 표지, 출판사가 같을 수 있습니다. 어시스턴트가 수정을 제안하기 전에 정확한 판본과 독자가 확인할 수 있는 출처에서 크레딧을 찾으세요.',
    },
    boundary: {
      label: '근거',
      headline: '속표지부터 시작하기',
      body: [
        '출판사가 문고본에 새 번역을 명시하고 양장본에는 기존 번역자를 그대로 표시한다고 가정하세요. 두 카탈로그 항목을 찾아 날짜와 형식, 식별자를 비교하세요.',
        '문고본 ID와 현재 크레딧의 근거, 일치 여부가 의심되는 이유를 요청하세요. 양장본은 그대로 두세요.',
      ],
    },
    steps: {
      label: 'Subject와 위키',
      headline: '안내서를 읽고 근거 확인하기',
      sample: {
        language: 'sh',
        code: lines('echo \'{"topic":"subjects"}\' |', '  bun examples/agents/cli.ts rezics_guide'),
      },
      caption: '의존성을 설치한 신뢰할 수 있는 체크아웃에서 로컬 Subjects 안내서를 읽습니다. 다음 도구에는 연결 설정이 필요합니다.',
      rows: [
        { code: 'subject_search', title: '판본 찾기', body: '원제와 번역 제목, 다른 이름으로 시도하세요. 첫 페이지 뒤에 결과가 남으면 다음 커서를 따라가세요.' },
        { code: 'subject_inspect', title: '후보 비교', body: '각 ID를 출판사 정보와 정확히 대조하세요. 이름이 비슷한 사람을 구분하려면 크레딧의 인물을 별도로 살펴보세요.' },
        { code: 'subject_describe', title: '속성 조회', body: '사용 가능한 필드와 대상 유형을 확인하세요. 추가 한정자가 필요한 크레딧에는 카탈로그 편집기를 쓰세요.' },
        { code: 'subject_propose', title: '제출 전 확인 요청', body: '정확한 판본과 속성, 값, 공개 출처를 검토하세요. 제안에는 허락과 publish 권한, 새 키가 필요합니다.' },
        { code: 'subject_proposal_status', title: '접수증 보관', body: '원래 접수증으로 제안에 대한 결정, 값 선택 여부, 독자가 볼 수 있는 근거를 확인하세요.' },
      ],
    },
    limits: {
      label: '리뷰',
      headline: '멈춰야 할 세 가지 이유',
      rows: [
        { title: '제목이 두 번 일치', body: '이름을 남기고 모호한 점을 설명하세요. ID를 고르기 전에 출판일이나 ISBN을 요청하세요.' },
        { title: '비공개 출처', body: '비공개 URL이나 파일을 공유하지 마세요. 해당 크레딧을 정확히 뒷받침하는 공개 자료를 찾으세요.' },
        { title: '응답 누락', body: '원래 요청과 키를 보관하세요. 같은 요청을 재시도하기 전에 결과를 확인하세요.' },
      ],
    },
    statement: {
      text: '제안이 채택된 뒤에도',
      sub: '독자에게 크레딧이 보이기까지 시간이 걸릴 수 있습니다.',
      licence: '현재 결정과 값 선택 여부, 이 독자에게 보이는 근거는 각각 확인해야 합니다. 검색 결과에 없다는 사실만으로는 어느 것도 판단할 수 없습니다.',
    },
  },

  zones: {
    hero: {
      headline: '독서 모임을 위한 공간을 마련하세요.',
      lede: 'Zone에서 모임을 소개하고 읽는 순서를 설명할 수 있습니다. 첫 공개 버전은 편집자가 작성한 페이지를 목표로 합니다. 실시간 목록과 카탈로그 출처에는 별도 접근 권한이 필요합니다.',
    },
    theme: {
      label: '사이트 설계',
      headline: '두 페이지로 시작하기',
      body: ['내 Zone에서 간단한 페이지를 고르세요. 홈에는 환영 인사를, 두 번째 페이지에는 독서 순서를 넣으세요. 두 페이지를 모두 탐색 메뉴에 포함하세요. 독서 순서를 바로 연 방문자도 어느 모임이 작성했는지 알 수 있어야 합니다.'],
    },
    settings: {
      label: '홈',
      headline: '저장한 Zone ID 사용',
      tokens: {
        language: 'ts',
        code: lines('const home = (id: string) =>', '  `/en/zones/${id}`;'),
      },
      caption: '사이트 홈 경로에는 인터페이스 언어와 Zone ID가 들어갑니다. 저장한 Zone의 ID를 입력하세요.',
    },
    slots: {
      label: '페이지 링크',
      headline: '독서 순서 바로 공유',
      lead: 'reading-order 같은 경로로 페이지를 저장하세요. 저장한 미리 보기에서 링크를 복사해 예상 경로와 대조하세요.',
      pkg: {
        language: 'ts',
        code: lines('const readingOrder = (id: string) =>', '  `${home(id)}/reading-order`;'),
      },
      caption: '영어 사이트의 경로 도우미 예시입니다. 실제 저장한 경로가 다르면 그 경로를 쓰세요.',
    },
    rules: {
      label: '소유권',
      headline: '안내서가 연결할 수 있는 대상',
      rows: [
        { title: '책', body: '판본과 출판 정보, 크레딧을 볼 수 있게 Subject에 연결하세요. 다른 모임의 독자도 같은 페이지를 이용할 수 있습니다.' },
        { title: '컬렉션', body: '큐레이터가 순서와 공개 범위를 관리합니다. 안내서에 공개 주소를 부여해도 이 설정은 유지됩니다.' },
        { title: 'Realm', body: '링크를 따라 토론으로 이동합니다. 가입과 게시 자격은 커뮤니티가 관리합니다.' },
        { title: '독서 위치', body: '독자마다 읽던 위치를 따로 보관합니다. 모임 안내서는 누가 다 읽었는지 몰라도 다음 장을 추천할 수 있습니다.' },
        { title: '실시간 목록', body: '동적 출처를 쓰려면 설치 환경에 명시적 권한이 필요합니다. 정적 안내서에서도 읽는 순서를 설명할 수 있습니다.' },
      ],
    },
    review: {
      label: '공개',
      headline: '비회원의 첫 방문 시험',
      rows: [
        { title: '저장된 페이지 미리 보기', body: '탐색 메뉴에서 각 페이지를 열고 두 번째 링크를 복사하세요. 초안 경로에는 아직 공개된 목적지가 없습니다.' },
        { title: '공개 범위 선택', body: '비공개 사이트에는 접근 권한이 필요합니다. 미등록 사이트는 직접 링크를 가진 자격 있는 방문자가 볼 수 있습니다. 공개 사이트는 디렉터리에도 나올 수 있습니다.' },
        { title: '두 링크 확인', body: '비회원으로 홈과 안내서 자체 주소에서 각각 접속해 보세요. 비공개 목적지가 계속 비공개인지 확인하세요.' },
        { title: '다음 편집 검토', body: '미등록 또는 공개 Zone의 변경을 저장하면 즉시 보입니다. 기밀 내용을 작성하기 전에 비공개로 전환하세요.' },
      ],
    },
    statement: {
      text: '링크 하나로 모임을 소개할 수 있습니다.',
      sub: '가입은 따로 결정합니다.',
      note: '팔로우는 Zone 전체에 적용됩니다. 토론 회원 관리는 Realm에, 독자의 소장본은 서재에 남습니다.',
    },
  },

  open: {
    hero: {
      headline: '안내서의 기반 코드를 읽어 보세요.',
      lede: 'REZICS 저장소에는 웹사이트, 서비스, 타입 지정 클라이언트, 작동하는 예시가 있습니다. 계정 없이 로컬 에이전트 안내서를 시험한 뒤 코드에서 요청을 추적하세요.',
      link: '저장소 둘러보기',
      href: shared.footer.sourceUrl,
    },
    licences: {
      label: '출처',
      headline: '프로젝트와 약관 확인',
      rows: [
        { code: { name: 'AGPL-3.0', paths: 'LICENSE' }, line: '프로젝트 루트 라이선스는 GNU Affero General Public License 버전 3입니다.' },
        { code: { name: 'Examples', paths: 'examples/agents/README.md' }, line: '서비스를 연결하기 전에 각 예시 옆의 설정과 접근 요건을 읽으세요.' },
      ],
    },
    map: {
      label: '저장소',
      headline: '작업 공간에서 요청 따라가기',
      rows: [
        { code: 'services/kernel/', licence: 'AGPL-3.0', body: 'Subject 하나를 읽고 공개 범위를 확인하는 작업을 찾으세요.' },
        { code: 'apps/web/', licence: 'AGPL-3.0', body: '판본 페이지에서 저장 검토를 시작하는 방법을 살펴보세요.' },
        { code: 'apps/web/public/agents/', licence: 'AGPL-3.0', body: '스킬 색인을 찾아 판본 확인 지침을 읽으세요.' },
        { code: 'apps/auth/', licence: 'AGPL-3.0', body: '개발자 콘솔에서 클라이언트 등록과 선택적 공유를 검토하세요.' },
        { code: 'packages/client/', licence: 'AGPL-3.0', body: '타입 지정 요청이나 에이전트의 도구 디스패처를 추적하세요.' },
        { code: 'examples/agents/', licence: 'AGPL-3.0', body: '저장소 루트에서 로컬 CLI나 MCP 호스트를 시작하세요.' },
        { code: 'examples/connect/', licence: 'AGPL-3.0', body: '로컬 로그인을 시험하거나 오프라인 독서 상태 예시를 여세요.' },
        { code: 'docs/', licence: 'AGPL-3.0', body: '제품 안내서, 첫 공개 범위, 기술 참조를 확인하세요.' },
      ],
    },
    run: {
      label: '로컬 예시',
      headline: '로그인 없이 안내서 읽기',
      lead: '지정된 Bun 버전과 작업 공간 의존성을 설치한 신뢰할 수 있는 체크아웃을 쓰세요. 로컬 작업은 오리진과 계정을 설정하지 않은 채 진행하세요.',
      blocks: [
        { sample: { language: 'sh', code: lines('bun examples/agents/cli.ts tools', 'echo \'{}\' | bun examples/agents/cli.ts rezics_capabilities') }, caption: '첫 명령은 입력 스키마를 출력합니다. 두 번째는 이 세션의 안내서와 접근 수준을 알려 줍니다.' },
        {
          sample: {
            language: 'ts',
            code: lines("import { rezicsAgent } from '@rezics/client/agent';", "import { guides } from './cli.ts';", '', 'const host = rezicsAgent({ guides });', "const guide = await host.call('rezics_guide', {", "  topic: 'subjects',", '});', 'console.log(guide);'),
          },
          caption: 'examples/agents 디렉터리의 TypeScript 예시에서는 같은 안내서 리더를 디스패처에 전달하고 결과를 살펴보세요.',
        },
      ],
    },
    statement: {
      text: '코드는 도구의 작동 방식을 보여 줍니다.',
      sub: '도구가 언제 보일지는 호스트가 결정합니다.',
      note: '연결된 서비스도 독자와 요청된 동작을 확인합니다. 설치 환경에서 제공된다고 가정하기 전에 첫 공개 범위를 확인하세요.',
    },
  },
};

export default {
  id: 'developers',
  base: '/developers/',
  name: '개발자',
  theme: { field: '#3b4a5a', on: 'paper' },
  next: 'books',
  pages: [
    {
      slug: '',
      label: '개요',
      meta: {
        title: 'REZICS에 저장 링크 만들기',
        description: '독자가 정확한 판본을 저장하도록 돕고 두 언어를 비교한 뒤 연동에 등록된 로그인 클라이언트가 필요한지 판단하세요.',
      },
    },
    {
      slug: 'api',
      label: 'API와 SDK',
      meta: {
        title: 'REZICS API와 SDK로 Subject 조회',
        description: '개발 환경의 OpenAPI 색인에서 subject.get을 찾고 요건을 살펴본 뒤 타입 지정 클라이언트로 선택한 판본을 조회하세요.',
      },
    },
    {
      slug: 'mcp-server',
      label: 'MCP 서버',
      meta: {
        title: '로컬 REZICS MCP 호스트 실행',
        description: 'Bun으로 로컬 호스트를 시작하고 어시스턴트가 쓸 도구를 살펴본 뒤 작업에 맞는 권한을 고르세요.',
      },
    },
    {
      slug: 'apps',
      label: '연결된 앱',
      meta: {
        title: 'REZICS 로그인과 책 한 권의 상태 공유',
        description: '클라이언트를 등록하고 로그인을 시험한 뒤 독서 상태 하나를 공유하거나 보류하는 독자의 선택을 처리하세요.',
      },
    },
    {
      slug: 'wiki-toolkit',
      label: '위키 크레딧',
      meta: {
        title: '출처가 있는 위키 크레딧 제안',
        description: 'Subjects 안내서로 두 판본을 구분하고 번역자 크레딧과 제안 접수증을 확인하세요.',
      },
    },
    {
      slug: 'zones',
      label: 'Zone 페이지',
      meta: {
        title: '독서 모임 안내 공유',
        description: '두 페이지로 Zone을 만들고 독서 순서를 공유한 뒤 가입하지 않은 방문자에게 보이는 내용을 확인하세요.',
      },
    },
    {
      slug: 'open-source',
      label: '오픈 소스',
      meta: {
        title: 'REZICS 소스 살펴보기',
        description: 'REZICS 저장소에서 웹사이트와 서비스, 타입 지정 클라이언트, 로컬 에이전트 예시를 찾으세요.',
      },
    },
  ],
  strings,
} satisfies MiniSite<DevelopersStrings>;
