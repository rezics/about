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
    nextSite: '次のサイト',
    more: { label: '開発者', headline: '別の連携を選ぶ' },
    closing: {
      title: '読者の判断から始めましょう。',
      body: 'ツールを接続する前に正確なフィールド、権限、リリース範囲を確認します。',
    },
  },
  alts: {
    hero: '温かな白い紙の上に、上、右、下から3本の紙帯が伸び、端が一枚の濃い青灰色の紙の下に重なっています。',
    mcp: '濃い青灰色の紙に一列の丸い穴を開け、薄青色の紙帯を穴に上下交互に通しています。',
    apps: '大きさの異なる4枚の紙を重ねています。一番下は濃い青灰色、一番上は小さな薄青色です。',
    wiki: 'アイボリーと薄青の厚い紙をきれいに重ね、横に細長い濃い青灰色の紙片を3枚置いています。',
    zones: '濃い青灰色の紙を小さな枠の形に折り、窓を開けています。後ろに薄青色の紙を立てています。',
  },

  landing: {
    hero: {
      headline: '本に保存リンクを付けましょう。',
      lede: '表示中の版を読者がそのまま保存できるようにします。読者はREZICSで確定し、書店にはコールバックが届きません。この連携は開発中です。',
    },
    ways: {
      label: '保存リンクを比べる',
      headline: '同じ版、異なる言語',
      lead: 'フランス語のペーパーバック版を2言語の読者に販売するとします。開発者ガイドで「REZICSに保存するリンクを作成」を選びます。言語、出版社、ISBNを手元の本と照合します。',
      person: { label: 'リンクの言語', body: '言語を切り替えてHTMLを比べます。例のIDを生成ツールで確認したSubject IDに置き換えます。' },
      calls: [
        {
          label: '英語',
          sample: { language: 'html', code: saveLink('en', 'Save to REZICS') },
        },
        {
          label: 'フランス語',
          sample: {
            language: 'html',
            code: saveLink('fr', 'Enregistrer dans REZICS'),
          },
          caption: 'リンク先の表示言語が変わります。本はフランス語のままです。',
        },
      ],
      shared: {
        label: '版IDの例',
        sample: { language: 'text', code: edition },
      },
    },
    pages: {
      label: '連携',
      headline: '必要なアクセス範囲を選ぶ',
      lead: '保存リンクに登録は不要です。ログイン、エージェント用ツール、開発版APIにはそれぞれ要件があります。汎用のパートナー向けAPIは初回公開版の対象外です。',
      lines: {
        api: '型付きクライアントで1つの版を読む',
        'mcp-server': 'ローカルホストにアシスタントを接続する',
        apps: '1冊の読書状況の共有を依頼する',
        'wiki-toolkit': '出典付きでクレジットを提案する',
        zones: '読書会の読書ガイドを公開する',
        'open-source': 'ローカルの例を実行する',
      },
    },
    statement: {
      text: 'クリックでわかるのは誰かがリンクを開いたことです。',
      sub: 'リンクから書店に保存の有無が伝わることはありません。',
    },
    rules: {
      label: 'リンクの確認',
      headline: 'ボタンを追加する前に',
      rows: [
        { title: '対象の版を確認する', code: 'subjectId', body: 'タイトルを探すか公開Subjectのアドレスを貼り付けます。該当版のUUIDを使います。別の翻訳でも表紙が同じことがあります。' },
        { title: '表示言語を選ぶ', code: '/en/ · /fr/', body: '読者向けの言語を設定します。プレビューで同じ版を指していることを確認します。' },
        { title: '確認画面を開く', code: '?slot=save', body: 'ページを直接開く通常のリンクを使います。読者はログインして状態と公開範囲を選び、確定するかそのまま離れられます。' },
        { title: '選択を非公開に保つ', code: 'rel="noopener noreferrer"', body: '保存時に書店へのコールバックはありません。読書会で会員の状況が必要なら、登録済みクライアントを通じて別途依頼します。' },
      ],
    },
    hubs: {
      label: 'エージェント用ツール',
      headline: 'ツールの出どころをたどる',
      lead: '操作を勧めるガイド、ツールを提供するホスト、アクセスを確認するAPIを調べます。それぞれ独立して変更されることがあります。',
      items: [
        { kind: 'mcp', line: 'ホストのツール一覧を調べる' },
        { kind: 'skills', line: 'タスクの手順を読む' },
        { kind: 'apis', line: '特定の操作を確認する' },
      ],
    },
  },

  api: {
    hero: {
      headline: 'リンク先の版を読み取る。',
      lede: '版のSubject IDから始めます。型付きクライアントでREZICS環境から項目を読み取れます。これらの開発用契約はサイトの背後で動くKernelを記述しています。汎用のパートナー向けAPIは後日検討します。',
    },
    anatomy: {
      label: '検索',
      headline: 'まず操作を調べる',
      request: {
        language: 'http',
        code: lines('GET /v1/openapi.json?view=index', 'GET /v1/openapi.json?operationId=subject.get'),
      },
      caption: '利用環境で設定したKernelのオリジンに別々のリクエストを2回送ります。どちらも同じ閲覧者を使います。',
      rows: [
        { code: 'view=index', title: '操作を探す', body: 'Subjectを1件読む操作をインデックスで検索します。表示内容はインストール済みのバージョンと現在の閲覧者で決まります。' },
        { code: 'operationId=subject.get', title: '契約を読む', body: 'パラメーターとレスポンスを確認します。paths が空なら未知の操作か、この閲覧者が利用できない操作です。' },
        { code: 'subject:read', title: 'アクセスを確認する', body: 'インデックスにある操作でも特定のリクエストを拒否することがあります。同じ本人情報で対象を確認します。' },
        { code: 'GET /v1/subjects/{id}', title: '版IDを使う', body: 'プレースホルダーを確認済みの公開UUIDに置き換えます。本とそのペーパーバック版には別々のIDがあります。' },
        { code: 'application/problem+json', title: 'エラーコードを読む', body: '問題のコードに応じて対処を決めます。コードが同じでも翻訳されたメッセージは変わることがあります。' },
      ],
    },
    replay: {
      label: 'エージェントの視点',
      headline: 'アシスタントから同じ契約を調べる',
      lead: '接続済みのホストは検索用ツールを2つ提供できます。rezics_operations で検索し、rezics_operation で正確なIDや特定の節を調べます。以下の入力では操作を実行せずに文書を読みます。',
      responses: [
        {
          label: '検索',
          sample: { language: 'json', code: lines('{', '  "query": "subject get",', '  "method": "GET"', '}') },
        },
        {
          label: '調査',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get"', '}') },
        },
        {
          label: 'レスポンスを確認する',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get",', '  "section": ["responses"]', '}') },
        },
      ],
    },
    sdk: {
      label: 'TypeScript',
      headline: 'Subjectを1件読む',
      lead: 'リポジトリには @rezics/client が含まれます。アプリからこの関数にKernelのオリジンと選択したUUIDを渡します。返されたSubjectと読者が選んだ版を比べます。',
      sample: {
        language: 'ts',
        code: lines('import {', '  createKernelClient, decodeKernelFailure,', "} from '@rezics/client';", '', 'async function readEdition(origin: string, id: string) {', '  const client = createKernelClient(origin);', '  const result = await client.subjects({ id }).get();', '  if (result.error) throw decodeKernelFailure(result);', '  return result.data.subject;', '}'),
      },
      caption: 'ワークスペースのクライアント例を改変しました。デコード済みの失敗結果は呼び出し側で処理します。',
      openapi: '生成されたクライアントとOpenAPI文書は同じ登録済み操作を記述します。両者のバージョンが異なる場合は利用環境の契約を確認します。',
      code: { path: 'packages/client/README.md' },
    },
    reads: {
      label: '復旧',
      headline: '結果から次の手順を選ぶ',
      rows: [
        { code: 'problem', body: '検証済みのエラーにはコードとリクエストIDがあります。利用者向けメッセージに非公開情報を含めないようにします。' },
        { code: 'http · malformed · transport', body: 'レスポンスが別形式だったり、検証に失敗したり、届かなかったりする場合があります。理由を推測せず、結果が得られないことを伝えます。' },
        { code: 'effect_status', body: 'applied と記された書き込みは状態を読み直します。届いたか不明なら、元の入力とキーを保持して結果を確認します。' },
        { code: 'Retry-After', body: '指定の時間を待って再試行します。リビジョンが古ければ最新版を読み、変更を再確認します。' },
      ],
    },
  },

  mcp: {
    hero: {
      headline: 'アシスタントにローカルガイドを渡す。',
      lede: '信頼できるチェックアウトからREZICSのModel Context Protocolホストを起動します。サービスに接続したりログインしたりする前に版の特定方法を説明できます。',
    },
    adapter: {
      label: 'ローカルツール',
      headline: '本についての質問から始める',
      body: [
        '2つの翻訳を正しい版に対応付けるガイドをアシスタントに探してもらいます。未接続でも確認方法を説明し、必要なフィールドを列挙できます。',
        '実際の本を調べるにはホストにKernelのオリジンと適切なツールへのアクセスが必要です。根拠が足りず版を区別できなければ照合は保留します。',
      ],
    },
    connect: {
      label: '設定',
      headline: '対応クライアントを接続する',
      rows: [
        { title: 'ワークスペースを確認する', code: 'bun examples/agents/cli.ts tools', body: 'Bunの依存関係をインストールしたリポジトリのルートから、有効なツールと入力スキーマを調べます。' },
        { title: '作業ディレクトリを設定する', code: 'bun examples/agents/cli.ts mcp', body: 'チェックアウトのルートを使います。クライアントのコマンドは bun に、引数は ["examples/agents/cli.ts","mcp"] に設定します。ホストは標準入力と標準出力で読み書きします。' },
        { title: 'セッションを調べる', code: 'tools/list', body: 'クライアントに利用可能なツールを一覧表示させます。空のオブジェクトで rezics_capabilities を呼ぶとアクセスレベルとガイド一覧がわかります。' },
        { title: '手順を読む', code: 'resources/read', body: 'resources/list が返したURIを選びます。ツール呼び出しだけに対応したクライアントでは同じトピックで rezics_guide を使えます。' },
      ],
    },
    same: {
      label: '契約の照会',
      headline: '接続したツールとAPIを照合する',
      calls: [
        { label: 'Kernelへのリクエスト', sample: { language: 'http', code: 'GET /v1/openapi.json?operationId=subject.get' } },
        {
          label: 'MCPツール呼び出し',
          sample: {
            language: 'json',
            code: lines('{', '  "name": "rezics_operation",', '  "arguments": {', '    "operationId": "subject.get"', '  }', '}'),
          },
          caption: 'API検索を有効にしたホストで tools/call に以下のパラメーターを使います。',
        },
      ],
      shared: {
        label: '比較するフィールド',
        sample: { language: 'text', code: lines('subject.get', 'GET /v1/subjects/{id}', 'subject:read') },
      },
      caption: 'この例は定義を読みます。実際の版を調べるには、このツールがあるホストで確認済みのSubject IDを使い subject_inspect を呼びます。',
    },
    tools: {
      label: 'ツールリファレンス',
      headline: '会話記録から出典付きのメモへ',
      lead: '各行にツールのアクセスレベルと入力フィールドの一部を示します。完全なスキーマはセッションのツール一覧で確認します。ホストによっては一部のツールのみ公開されます。',
      scopes: 'アクセスレベル',
      groups: [
        {
          name: 'Subjectを特定する',
          tools: [
            { title: 'ここで使えるガイドとアクセスレベルを一覧にします。', code: { tool: 'rezics_capabilities', op: 'local', scopes: ['{}'] } },
            { title: 'タイトルと言語で本を探します。', code: { tool: 'subject_search', op: 'read', scopes: ['text', 'language'] } },
            { title: '特定の型のフィールドを調べます。', code: { tool: 'subject_describe', op: 'read', scopes: ['typeId', 'propertyId'] } },
            { title: '版の現在の根拠を読みます。', code: { tool: 'subject_inspect', op: 'read', scopes: ['subjectId'] } },
            { title: '保存した受付記録で以前の提案の判定を確認します。', code: { tool: 'subject_proposal_status', op: 'read', scopes: ['candidate'] } },
          ],
        },
        {
          name: '会話を確認する',
          tools: [
            { title: 'ローカルで取り込んだ内容から選んだメッセージだけを残します。', code: { tool: 'conversation_project', op: 'local', scopes: ['conversation', 'selection'] } },
            { title: '選んだ形式でローカルにコピーを保存します。', code: { tool: 'conversation_export', op: 'local', scopes: ['conversation', 'format'] } },
            { title: 'この端末でエクスポートを確認し、警告を調べます。', code: { tool: 'conversation_import', op: 'local', scopes: ['source'] } },
            { title: '引用する公開版をひとつ読みます。', code: { tool: 'conversation_get', op: 'read', scopes: ['id', 'revisionId'] } },
            { title: '非公開の草稿から選んだ箇所を正確に確認します。', code: { tool: 'conversation_preview', op: 'private', scopes: ['id', 'expectedRevisionId', 'selection'] } },
            { title: '著者の許可がある場合のみ確認済みの選択範囲を公開します。', code: { tool: 'conversation_publish', op: 'publish', scopes: ['id', 'selection', 'previewSha256', 'permissionConfirmed', 'key'] } },
            { title: '非公開の草稿を再び開いて確認します。', code: { tool: 'conversation_draft', op: 'private', scopes: ['id'] } },
            { title: '確認済みの会話を非公開で保存します。', code: { tool: 'conversation_create', op: 'draft', scopes: ['conversation', 'key'] } },
          ],
        },
        {
          name: 'メモを書く',
          tools: [
            { title: 'ローカルで本文と引用を表示します。', code: { tool: 'knowledge_prepare', op: 'local', scopes: ['content'] } },
            { title: 'Subjectに関する非公開ノートブックを一覧にします。', code: { tool: 'knowledge_notebooks', op: 'private', scopes: ['subjectId'] } },
            { title: '選んだノートブックに草稿を保存します。', code: { tool: 'knowledge_create', op: 'draft', scopes: ['notebookId'] } },
            { title: '著者が公開した場合は公開版を別途読み直します。', code: { tool: 'knowledge_get', op: 'read', scopes: ['documentId'] } },
          ],
        },
      ],
    },
    limits: {
      label: '権限',
      headline: 'このセッションのアクセス範囲を選ぶ',
      rows: [
        { title: 'ローカル', body: 'ガイドと取り込みツールはオリジンなしで動きます。リモートモデルには渡したプロンプトとツール結果が見えます。' },
        { title: '接続済み', body: 'REZICS_ORIGIN でKernelを選びます。非公開情報の読み取りには信頼できるホスト内のアカウントとトークンも必要です。メッセージやツール引数に認証情報を含めないようにします。' },
        { title: '変更', body: 'REZICS_AGENT_ACCESS の既定値は read です。非公開の変更には draft、承認済みの公開作業には publish を使います。サービスは操作ごとに確認します。' },
      ],
    },
  },

  apps: {
    hero: {
      headline: '1冊だけについて尋ねる。',
      lede: '読書会で今月の版を誰が読み終えたか知りたいとします。会員はREZICSでログインし、読書状況を共有するか別に決められます。',
    },
    layers: {
      label: '読者の選択',
      headline: 'どちらを選んでも参加できるようにする',
      body: ['ある会員はスナップショットを共有します。別の会員はログインして任意項目をすべて省きます。どちらも議論に参加できるようにします。いずれの場合も会が会員のライブラリを閲覧できるようにはなりません。'],
    },
    each: {
      label: '登録',
      headline: '正しい公開元でクライアントをテストする',
      rows: [
        { title: '公開元を選ぶ', body: 'アカウントで「開発者コンソール」を開き、「個人アプリ」か「組織アプリを管理」を選びます。登録先は当初の公開元に固定されます。' },
        { title: 'クライアントを追加する', body: '「新しいアプリ」でプラットフォームを選び、正確な戻り先アドレスを登録し、必要な任意項目だけを有効にします。権限が異なる場合は別のクライアントを追加します。' },
        { title: 'ローカルでログインを試す', body: 'ガイドの例を使います。所有者または公開組織の現メンバーとしてテストします。承認と拒否の両方を確認します。' },
        { title: '審査を依頼する', body: '一般公開するには各クライアントにコールバックと同じHTTPSオリジンのホームページ、プライバシーポリシー、サポートページを添えて提出します。ディレクトリ掲載は任意です。' },
      ],
    },
    authorize: {
      label: 'OpenID Connect',
      headline: '承認されたスナップショットを読む',
      sample: {
        language: 'http',
        code: lines('GET /connect/.well-known/openid-configuration', 'GET /connect/userinfo'),
      },
      caption: 'ログインにはディスカバリを使います。認可後に発行済みのアクセストークンでUserInfoを読みます。IDトークンには任意のプロフィール情報や読書情報は含まれません。',
    },
    consent: {
      label: '共有',
      headline: 'フィールドの欠落に備える',
      rows: [
        { text: 'ログインでこのアプリ内の会員を識別します。検証済みの issuer と subject を組み合わせて使います。', code: 'openid · sub' },
        { text: '表示名や公開ハンドルは必要な場合のみ求めます。', code: 'profile' },
        { text: 'メールアドレスとその確認状況には会員の別途の承認が必要です。', code: 'email' },
        { text: 'このスコープでは保存済みの本か版の小文字のUUIDを1件だけリクエストに含めます。ほかのリクエストではIDを省きます。', code: 'reading_status · subject_id' },
        { text: '返されたIDと型をリクエストと照合します。状態値の内部構造は解釈しません。進捗、メモ、履歴は非公開です。', code: 'subject_id · subject_type · state' },
      ],
      note: '会員が任意の依頼をすべて断ってもログインできます。状況がなければアプリには答えがわかりません。',
    },
    revoke: {
      label: 'ログイン後',
      headline: 'アクセス終了時の挙動',
      rows: [
        { title: '5分間', body: 'アプリが承認済みフィールドを取得できるのは最長5分間です。スナップショットはその後の変更を追跡しません。' },
        { title: '共有の管理', body: '読者は期限前でもカテゴリの共有を止められます。サービスには受け取った情報のコピーが残っている場合があります。' },
        { title: 'セキュリティ', body: '読者はアカウントからアプリの接続を解除できます。アプリ側のアカウント記録は別です。' },
        { title: 'ディレクトリ', body: '掲載を取りやめるとクライアントを見つけられる場所が変わります。既存の接続は維持されます。' },
      ],
    },
  },

  wiki: {
    hero: {
      headline: '翻訳者のクレジットを確認する。',
      lede: '2つの版でタイトル、表紙、出版社が同じことがあります。アシスタントが修正を提案する前に、正確な版と読者が確認できる出典までクレジットをたどります。',
    },
    boundary: {
      label: '根拠資料',
      headline: '扉から始める',
      body: [
        '出版社がペーパーバック版を新訳として掲載し、ハードカバー版には元の翻訳者名が残っているとします。両方のカタログ項目を探し、日付、形式、識別子を比べます。',
        'ペーパーバック版のID、現在のクレジットの根拠、照合結果に疑問があればその理由を求めます。ハードカバー版には手を加えません。',
      ],
    },
    steps: {
      label: 'SubjectとWiki',
      headline: 'ガイドを読んで根拠を確認する',
      sample: {
        language: 'sh',
        code: lines('echo \'{"topic":"subjects"}\' |', '  bun examples/agents/cli.ts rezics_guide'),
      },
      caption: '依存関係を導入した信頼できるチェックアウトで、ローカルのSubjectsガイドを読みます。次のツールには接続設定が必要です。',
      rows: [
        { code: 'subject_search', title: '版を探す', body: '原題、翻訳タイトル、別名を試します。最初のページに収まらなければ次のカーソルをたどります。' },
        { code: 'subject_inspect', title: '候補を比べる', body: '各IDを出版社の情報と照合します。似た名前の人物を区別するため、クレジットにある人物も別に調べます。' },
        { code: 'subject_describe', title: 'プロパティを調べる', body: '利用できるフィールドと対象の型を確認します。追加の修飾情報が必要なクレジットにはカタログエディターを使います。' },
        { code: 'subject_propose', title: '提出前に許可を求める', body: '版、プロパティ、値、公開出典を正確に確認します。提案には許可、publish 権限、新しいキーが必要です。' },
        { code: 'subject_proposal_status', title: '受付記録を残す', body: '元の受付記録を使い、提案の判定、値の選択状況、読者に見える根拠を確認します。' },
      ],
    },
    limits: {
      label: 'レビュー',
      headline: '立ち止まる3つの理由',
      rows: [
        { title: 'タイトルが2件一致する', body: '名前を残して曖昧な点を説明します。IDを選ぶ前に刊行日かISBNを尋ねます。' },
        { title: '出典が非公開', body: '非公開のURLやファイルは共有しません。このクレジットを裏付ける公開資料を探します。' },
        { title: '応答がない', body: '元のリクエストとキーを保持します。同じリクエストを再試行する前に結果を確認します。' },
      ],
    },
    statement: {
      text: '提案が採用されてから',
      sub: '読者にクレジットが見えるまで時間がかかることがあります。',
      licence: '現在の判定、値の選択、この読者に見える根拠は個別に確認します。検索結果にないだけではどれも判断できません。',
    },
  },

  zones: {
    hero: {
      headline: '読書会の拠点を作る。',
      lede: 'Zoneで会を紹介し、読書順を説明できます。初回公開版では編集者が執筆するページを予定しています。自動更新リストとカタログの情報源には別途アクセス権が必要です。',
    },
    theme: {
      label: 'サイト設計',
      headline: '2ページから始める',
      body: ['「マイZone」で「シンプルなページ」を選びます。ホームに歓迎の言葉、2ページ目に読書順を載せます。両方をナビゲーションに入れます。読書順を直接開いた人にもどの会が書いたかわかるようにします。'],
    },
    settings: {
      label: 'ホーム',
      headline: '保存済みのZone IDを使う',
      tokens: {
        language: 'ts',
        code: lines('const home = (id: string) =>', '  `/en/zones/${id}`;'),
      },
      caption: 'サイトのホームのパスには表示言語とZone IDが含まれます。保存済みのZoneのIDを指定します。',
    },
    slots: {
      label: 'ページのリンク',
      headline: '読書順を直接共有する',
      lead: 'reading-order などのルートでページを保存します。保存済みのプレビューからリンクをコピーして想定のパスと照合します。',
      pkg: {
        language: 'ts',
        code: lines('const readingOrder = (id: string) =>', '  `${home(id)}/reading-order`;'),
      },
      caption: '英語サイト用のパス生成例です。異なる場合は実際に保存したルートを使います。',
    },
    rules: {
      label: '管理主体',
      headline: 'ガイドからリンクできるもの',
      rows: [
        { title: '本', body: '版、刊行情報、クレジットはSubjectにリンクします。別の会の読者も同じページを使えます。' },
        { title: 'コレクション', body: '作成者が順序と公開範囲を管理します。ガイドに公開アドレスを付けてもその権限は変わりません。' },
        { title: 'Realm', body: '訪問者はリンクから議論に進みます。参加や投稿の条件はコミュニティが管理します。' },
        { title: '読書位置', body: '読んだ位置は各読者が管理します。会のガイドは誰が読み終えたか知らなくても次の章を勧められます。' },
        { title: '自動更新リスト', body: '動的な情報源を使うには利用環境に明示的なアクセス権が必要です。静的なガイドでも読書順を説明できます。' },
      ],
    },
    review: {
      label: '公開',
      headline: '初めて訪れるゲストの視点で試す',
      rows: [
        { title: '保存したページをプレビューする', body: 'ナビゲーションから各ページを開いて2つ目のリンクをコピーします。下書きのルートにはまだ公開先がありません。' },
        { title: '公開範囲を選ぶ', body: '非公開サイトにはアクセス権が必要です。限定公開サイトには直接リンクを持つ対象者がアクセスできます。公開サイトはディレクトリにも掲載できます。' },
        { title: '両方のリンクを確認する', body: 'ゲストとしてホームと専用アドレスの両方からガイドを試します。非公開のリンク先が非公開のままか確認します。' },
        { title: '次の編集を確認する', body: '限定公開または公開のZoneでは保存後すぐに変更が見えます。機密の変更を下書きする前に非公開に切り替えます。' },
      ],
    },
    statement: {
      text: 'ひとつのリンクで会を紹介できます。',
      sub: '参加は別に決めます。',
      note: 'フォローはZone全体に適用されます。議論への参加資格はRealmで管理され、読者の所蔵本はライブラリに残ります。',
    },
  },

  open: {
    hero: {
      headline: 'ガイドの裏にあるコードを読む。',
      lede: 'REZICSリポジトリにはウェブサイト、サービス、型付きクライアント、動作する例が含まれます。アカウントなしでローカルのエージェントガイドを試し、コードでリクエストをたどります。',
      link: 'リポジトリを見る',
      href: shared.footer.sourceUrl,
    },
    licences: {
      label: '出典',
      headline: 'プロジェクトと利用条件を確認する',
      rows: [
        { code: { name: 'AGPL-3.0', paths: 'LICENSE' }, line: 'プロジェクトのルートライセンスはGNU Affero General Public License バージョン3です。' },
        { code: { name: 'Examples', paths: 'examples/agents/README.md' }, line: 'サービスに接続する前に各例の設定とアクセス要件を読みます。' },
      ],
    },
    map: {
      label: 'リポジトリ',
      headline: 'ワークスペースでリクエストをたどる',
      rows: [
        { code: 'services/kernel/', licence: 'AGPL-3.0', body: 'Subjectを1件読み取り、公開範囲を確認する操作を探します。' },
        { code: 'apps/web/', licence: 'AGPL-3.0', body: '版のページから保存確認を始める仕組みを見ます。' },
        { code: 'apps/web/public/agents/', licence: 'AGPL-3.0', body: 'スキルの索引を探し、版を確認する手順を読みます。' },
        { code: 'apps/auth/', licence: 'AGPL-3.0', body: '開発者コンソールでクライアント登録と任意の共有を確認します。' },
        { code: 'packages/client/', licence: 'AGPL-3.0', body: '型付きリクエストかエージェントのツールディスパッチャーをたどります。' },
        { code: 'examples/agents/', licence: 'AGPL-3.0', body: 'リポジトリのルートからローカルCLIかMCPホストを起動します。' },
        { code: 'examples/connect/', licence: 'AGPL-3.0', body: 'ローカルでログインを試すか読書状況のオフライン例を開きます。' },
        { code: 'docs/', licence: 'AGPL-3.0', body: '製品ガイド、初回公開範囲、技術リファレンスを確認します。' },
      ],
    },
    run: {
      label: 'ローカルの例',
      headline: 'ログインせずにガイドを読む',
      lead: '指定バージョンのBunとワークスペースの依存関係を導入した信頼できるチェックアウトを使います。ローカル作業ではオリジンとアカウントを未設定にします。',
      blocks: [
        { sample: { language: 'sh', code: lines('bun examples/agents/cli.ts tools', 'echo \'{}\' | bun examples/agents/cli.ts rezics_capabilities') }, caption: '最初のコマンドは入力スキーマを表示します。次のコマンドはこのセッションで使えるガイドとアクセスレベルを報告します。' },
        {
          sample: {
            language: 'ts',
            code: lines("import { rezicsAgent } from '@rezics/client/agent';", "import { guides } from './cli.ts';", '', 'const host = rezicsAgent({ guides });', "const guide = await host.call('rezics_guide', {", "  topic: 'subjects',", '});', 'console.log(guide);'),
          },
          caption: 'examples/agents ディレクトリのTypeScriptの例では、同じガイド読み取り機能をディスパッチャーに渡して結果を調べます。',
        },
      ],
    },
    statement: {
      text: 'コードでツールの仕組みがわかります。',
      sub: '表示するタイミングはホストが決めます。',
      note: '接続先サービスも読者と要求された操作を確認します。利用環境で使えると判断する前に初回公開範囲を確認します。',
    },
  },
};

export default {
  id: 'developers',
  base: '/developers/',
  name: '開発者',
  theme: { field: '#3b4a5a', on: 'paper' },
  next: 'books',
  pages: [
    {
      slug: '',
      label: '概要',
      meta: {
        title: 'REZICSに保存するリンクを作る',
        description: '読者が正確な版を保存できるようにし、2つの言語設定を比べ、連携に登録済みのログイン用クライアントが必要か判断します。',
      },
    },
    {
      slug: 'api',
      label: 'API と SDK',
      meta: {
        title: 'REZICSのAPIとSDKでSubjectを読む',
        description: '開発環境のOpenAPIインデックスで subject.get を探し、要件を調べ、型付きクライアントで選択した版を読み取ります。',
      },
    },
    {
      slug: 'mcp-server',
      label: 'MCP サーバー',
      meta: {
        title: 'ローカルのREZICS MCPホストを実行する',
        description: 'Bunでローカルホストを起動し、アシスタントが使えるツールを調べ、タスクに合うアクセス範囲を選びます。',
      },
    },
    {
      slug: 'apps',
      label: '連携アプリ',
      meta: {
        title: 'REZICSでログインして1冊の読書状況を共有する',
        description: 'クライアントを登録し、ログインを試し、1件の読書状況を共有するかどうかという読者の選択に対応します。',
      },
    },
    {
      slug: 'wiki-toolkit',
      label: 'Wikiのクレジット',
      meta: {
        title: '出典付きでWikiのクレジットを提案する',
        description: 'Subjectsガイドを使って2つの版を区別し、翻訳クレジットを検証して提案の受付記録を確認します。',
      },
    },
    {
      slug: 'zones',
      label: 'Zoneページ',
      meta: {
        title: '読書会の読書ガイドを共有する',
        description: '2ページのZoneを作り、読書順を共有し、会に参加していない訪問者に何が見えるか確認します。',
      },
    },
    {
      slug: 'open-source',
      label: 'オープンソース',
      meta: {
        title: 'REZICSのソースを見る',
        description: 'REZICSリポジトリでウェブサイト、サービス、型付きクライアント、ローカルエージェントの例を探します。',
      },
    },
  ],
  strings,
} satisfies MiniSite<DevelopersStrings>;
