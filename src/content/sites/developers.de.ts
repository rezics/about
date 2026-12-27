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
    nextSite: 'Nächste Website',
    more: { label: 'Entwickler', headline: 'Andere Integration wählen' },
    closing: {
      title: 'Beginne bei der Entscheidung des Lesers.',
      body: 'Prüfe die genauen Felder, Berechtigungen und den Versionsumfang, bevor du deine Werkzeuge verbindest.',
    },
  },
  alts: {
    hero: 'Auf warmweißem Papier führen drei Papierstreifen von oben, rechts und unten unter dasselbe dunkelblaugraue Blatt.',
    mcp: 'Durch eine Reihe runder Löcher in dunkelblaugrauem Papier läuft ein hellblauer Streifen abwechselnd hindurch.',
    apps: 'Vier quadratische Blätter liegen ineinander, vom dunkelblaugrauen außen bis zum kleinen hellblauen oben.',
    wiki: 'Ein ordentlicher Stapel dicker cremeweißer und hellblauer Blätter liegt neben drei schmalen dunkelblaugrauen Streifen.',
    zones: 'Dunkelblaugraues Papier ist zu einem kleinen Rahmen gefaltet. Hinter seinem Fenster steht ein hellblaues Blatt.',
  },

  landing: {
    hero: {
      headline: 'Füge einem Buch einen Link zum Speichern hinzu.',
      lede: 'Hilf Lesern, genau die angezeigte Ausgabe zu speichern. Sie bestätigen in REZICS, der Shop erhält keinen Rückruf. Diese Integration ist in Entwicklung.',
    },
    ways: {
      label: 'Speicherlinks vergleichen',
      headline: 'Dieselbe Ausgabe, verschiedene Sprachen',
      lead: 'Angenommen, du verkaufst das französische Taschenbuch an Leser in zwei Sprachen. Wähle im Entwicklerleitfaden „Link zum Speichern in REZICS erstellen“. Vergleiche Sprache, Verlag und ISBN mit deinem Exemplar.',
      person: { label: 'Linksprache', body: 'Wechsle die Sprache, um das HTML zu vergleichen. Ersetze die Beispiel-ID durch die geprüfte Subject-ID aus dem Generator.' },
      calls: [
        {
          label: 'Englisch',
          sample: { language: 'html', code: saveLink('en', 'Save to REZICS') },
        },
        {
          label: 'Französisch',
          sample: {
            language: 'html',
            code: saveLink('fr', 'Enregistrer dans REZICS'),
          },
          caption: 'Die Sprache der Zielseite ändert sich. Das Buch bleibt französisch.',
        },
      ],
      shared: {
        label: 'Beispiel-ID einer Ausgabe',
        sample: { language: 'text', code: edition },
      },
    },
    pages: {
      label: 'Integrationen',
      headline: 'Wähle, wie viel Zugriff du brauchst',
      lead: 'Ein Speicherlink braucht keine Registrierung. Für Anmeldung, Agentenwerkzeuge und die Entwicklungs-API gelten jeweils eigene Anforderungen. Eine allgemeine Partner-API ist für die erste öffentliche Version nicht vorgesehen.',
      lines: {
        api: 'Eine Ausgabe mit dem typisierten Client lesen',
        'mcp-server': 'Einen Assistenten mit einem lokalen Host verbinden',
        apps: 'Um Freigabe eines Lesestatus bitten',
        'wiki-toolkit': 'Eine Mitwirkung mit Quelle vorschlagen',
        zones: 'Einen Leseführer für einen Buchclub veröffentlichen',
        'open-source': 'Lokale Beispiele ausführen',
      },
    },
    statement: {
      text: 'Ein Klick zeigt dir, dass jemand einem Link gefolgt ist.',
      sub: 'Der Shop erfährt über den Link nie, ob der Leser das Buch gespeichert hat.',
    },
    rules: {
      label: 'Linkprüfung',
      headline: 'Bevor du die Schaltfläche einfügst',
      rows: [
        { title: 'Genaue Ausgabe prüfen', code: 'subjectId', body: 'Suche nach einem Titel oder füge eine öffentliche Subject-Adresse ein. Nutze die UUID der passenden Ausgabe. Zwei Übersetzungen können dasselbe Cover haben.' },
        { title: 'Oberfläche wählen', code: '/en/ · /fr/', body: 'Stelle die Sprache für den Leser ein. Prüfe in der Vorschau, ob weiterhin dieselbe Ausgabe genannt ist.' },
        { title: 'Prüfansicht öffnen', code: '?slot=save', body: 'Nutze einen normalen Link, der die Seite direkt öffnet. Der Leser kann sich anmelden, Status und Sichtbarkeit wählen und dann bestätigen oder die Seite verlassen.' },
        { title: 'Entscheidung privat halten', code: 'rel="noopener noreferrer"', body: 'Beim Speichern geht kein Rückruf an den Shop. Braucht eine Lesegruppe den Status eines Mitglieds, frage ihn separat über einen registrierten Client an.' },
      ],
    },
    hubs: {
      label: 'Agentenwerkzeuge',
      headline: 'Verfolge ein Werkzeug bis zu seiner Quelle',
      lead: 'Suche die Anleitung, die eine Aktion empfiehlt, den Host, der das Werkzeug anbietet, und die API, die den Zugriff prüft. Alle drei können sich unabhängig voneinander ändern.',
      items: [
        { kind: 'mcp', line: 'Werkzeugliste eines Hosts prüfen' },
        { kind: 'skills', line: 'Anleitung zu einer Aufgabe lesen' },
        { kind: 'apis', line: 'Eine bestimmte Operation prüfen' },
      ],
    },
  },

  api: {
    hero: {
      headline: 'Lies die Ausgabe hinter einem Link aus.',
      lede: 'Beginne mit der Subject-ID einer Ausgabe. Der typisierte Client kann diesen Eintrag aus einer REZICS-Installation lesen. Diese Entwicklungsverträge beschreiben den Kernel, den Dienst hinter der Website. Eine allgemeine Partner-API ist zurückgestellt.',
    },
    anatomy: {
      label: 'Suche',
      headline: 'Zuerst die Operation nachschlagen',
      request: {
        language: 'http',
        code: lines('GET /v1/openapi.json?view=index', 'GET /v1/openapi.json?operationId=subject.get'),
      },
      caption: 'Zwei getrennte Anfragen an die für deine Installation konfigurierte Kernel-Origin. Nutze für beide dasselbe Konto.',
      rows: [
        { code: 'view=index', title: 'Operation finden', body: 'Suche im Index die Operation zum Lesen eines einzelnen Subject. Die installierte Version und der aktuelle Nutzer bestimmen, was erscheint.' },
        { code: 'operationId=subject.get', title: 'Vertrag lesen', body: 'Prüfe Parameter und Antworten. Leere Pfade bedeuten, dass die Operation unbekannt oder für diesen Nutzer nicht verfügbar ist.' },
        { code: 'subject:read', title: 'Zugriff prüfen', body: 'Auch eine im Index aufgeführte Operation kann eine bestimmte Anfrage ablehnen. Prüfe das Ziel mit derselben Identität.' },
        { code: 'GET /v1/subjects/{id}', title: 'Ausgaben-ID verwenden', body: 'Ersetze den Platzhalter durch die geprüfte öffentliche UUID. Ein Buch und seine Taschenbuchausgabe haben eigene IDs.' },
        { code: 'application/problem+json', title: 'Fehlercode lesen', body: 'Wähle die Reaktion anhand des Fehlercodes. Eine übersetzte Meldung kann sich ändern, während der Code gleich bleibt.' },
      ],
    },
    replay: {
      label: 'Aus Sicht eines Agenten',
      headline: 'Prüfe denselben Vertrag mit einem Assistenten',
      lead: 'Ein verbundener Host kann zwei Suchwerkzeuge anbieten. Suche mit rezics_operations und rufe dann mit rezics_operation die genaue ID oder einen Abschnitt ab. Diese Eingaben lesen die Dokumentation, ohne die Operation auszuführen.',
      responses: [
        {
          label: 'Suchen',
          sample: { language: 'json', code: lines('{', '  "query": "subject get",', '  "method": "GET"', '}') },
        },
        {
          label: 'Prüfen',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get"', '}') },
        },
        {
          label: 'Antworten prüfen',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get",', '  "section": ["responses"]', '}') },
        },
      ],
    },
    sdk: {
      label: 'TypeScript',
      headline: 'Ein einzelnes Subject lesen',
      lead: 'Das Repository enthält @rezics/client. Übergib aus deiner Anwendung die Kernel-Origin und die gewählte UUID an diese Funktion. Vergleiche das zurückgegebene Subject mit der vom Leser gewählten Ausgabe.',
      sample: {
        language: 'ts',
        code: lines('import {', '  createKernelClient, decodeKernelFailure,', "} from '@rezics/client';", '', 'async function readEdition(origin: string, id: string) {', '  const client = createKernelClient(origin);', '  const result = await client.subjects({ id }).get();', '  if (result.error) throw decodeKernelFailure(result);', '  return result.data.subject;', '}'),
      },
      caption: 'Nach dem Clientbeispiel im Workspace. Der Aufrufer behandelt den dekodierten Fehler.',
      openapi: 'Der generierte Client und die OpenAPI-Dokumente beschreiben dieselben eingebundenen Operationen. Prüfe bei unterschiedlichen Versionen den Vertrag deiner Installation.',
      code: { path: 'packages/client/README.md' },
    },
    reads: {
      label: 'Fehlerbehebung',
      headline: 'Wähle den nächsten Schritt anhand des Ergebnisses',
      rows: [
        { code: 'problem', body: 'Ein bestätigter Fehler enthält einen Code und eine Anfrage-ID. Lass private Details aus Nutzermeldungen heraus.' },
        { code: 'http · malformed · transport', body: 'Eine Antwort kann ein anderes Format haben, die Validierung nicht bestehen oder ganz ausbleiben. Melde, dass kein Ergebnis verfügbar ist, ohne einen Grund zu erfinden.' },
        { code: 'effect_status', body: 'Lies nach einem als applied markierten Schreibvorgang den Zustand erneut aus. Ist die Zustellung ungewiss, behalte die ursprüngliche Eingabe und den Schlüssel, während du den Ablauf prüfst.' },
        { code: 'Retry-After', body: 'Beachte vor einem erneuten Versuch die Wartezeit. Lies bei einem veralteten Stand die neueste Version und prüfe die Änderung erneut.' },
      ],
    },
  },

  mcp: {
    hero: {
      headline: 'Gib einem Assistenten eine lokale Anleitung.',
      lede: 'Starte den REZICS-Host für das Model Context Protocol aus einem vertrauenswürdigen Checkout. Er kann die Bestimmung einer Ausgabe erklären, bevor du einen Dienst verbindest oder dich anmeldest.',
    },
    adapter: {
      label: 'Lokale Werkzeuge',
      headline: 'Beginne mit einer Frage zu einem Buch',
      body: [
        'Lass den Assistenten die Anleitung zur Zuordnung zweier Übersetzungen zu den richtigen Ausgaben suchen. Ohne Verbindung kann er die Prüfschritte erklären und die benötigten Felder auflisten.',
        'Zum Nachschlagen eines echten Buchs braucht der Host eine Kernel-Origin und Zugriff auf die passenden Werkzeuge. Lass die Zuordnung offen, wenn die Belege keine Unterscheidung zulassen.',
      ],
    },
    connect: {
      label: 'Einrichtung',
      headline: 'Einen kompatiblen Client verbinden',
      rows: [
        { title: 'Workspace prüfen', code: 'bun examples/agents/cli.ts tools', body: 'Prüfe nach Installation der Bun-Abhängigkeiten im Stammverzeichnis des Repositorys die aktivierten Werkzeuge und Eingabeschemas.' },
        { title: 'Arbeitsverzeichnis festlegen', code: 'bun examples/agents/cli.ts mcp', body: 'Nutze das Stammverzeichnis des Checkouts. Setze den Clientbefehl auf bun und die Argumente auf ["examples/agents/cli.ts","mcp"]. Der Host nutzt Standardeingabe und Standardausgabe.' },
        { title: 'Sitzung prüfen', code: 'tools/list', body: 'Lass den Client die verfügbaren Werkzeuge auflisten. Rufe rezics_capabilities mit einem leeren Objekt auf, um Zugriffsstufen und Anleitungen zu sehen.' },
        { title: 'Lies die Anweisungen', code: 'resources/read', body: 'Wähle eine von resources/list zurückgegebene URI. Ein Client, der nur Werkzeugaufrufe unterstützt, kann rezics_guide mit demselben Thema nutzen.' },
      ],
    },
    same: {
      label: 'Vertrag nachschlagen',
      headline: 'Ein verbundenes Werkzeug mit der API abgleichen',
      calls: [
        { label: 'Kernel-Anfrage', sample: { language: 'http', code: 'GET /v1/openapi.json?operationId=subject.get' } },
        {
          label: 'MCP-Werkzeugaufruf',
          sample: {
            language: 'json',
            code: lines('{', '  "name": "rezics_operation",', '  "arguments": {', '    "operationId": "subject.get"', '  }', '}'),
          },
          caption: 'Nutze diese Parameter für tools/call auf einem Host mit aktivierter API-Erkundung.',
        },
      ],
      shared: {
        label: 'Zu vergleichende Felder',
        sample: { language: 'text', code: lines('subject.get', 'GET /v1/subjects/{id}', 'subject:read') },
      },
      caption: 'Dieses Beispiel liest die Definition. Prüfe eine tatsächliche Ausgabe mit subject_inspect und ihrer verifizierten Subject-ID auf einem Host, der dieses Werkzeug anbietet.',
    },
    tools: {
      label: 'Werkzeugreferenz',
      headline: 'Vom Transkript zur Notiz mit Quellen',
      lead: 'Jede Zeile zeigt die Zugriffsstufe und ausgewählte Eingabefelder eines Werkzeugs. Das vollständige Schema steht in der Werkzeugliste der Sitzung. Ein Host kann nur einen Teil dieser Werkzeuge bereitstellen.',
      scopes: 'Zugriffsstufe',
      groups: [
        {
          name: 'Ein Subject bestimmen',
          tools: [
            { title: 'Liste die hier verfügbaren Anleitungen und Zugriffsstufen auf.', code: { tool: 'rezics_capabilities', op: 'local', scopes: ['{}'] } },
            { title: 'Finde ein Buch nach Titel und Sprache.', code: { tool: 'subject_search', op: 'read', scopes: ['text', 'language'] } },
            { title: 'Schlage ein Feld für einen bestimmten Typ nach.', code: { tool: 'subject_describe', op: 'read', scopes: ['typeId', 'propertyId'] } },
            { title: 'Lies die aktuellen Belege für eine Ausgabe.', code: { tool: 'subject_inspect', op: 'read', scopes: ['subjectId'] } },
            { title: 'Prüfe die Entscheidung zu einem früheren Vorschlag anhand seiner gespeicherten Bestätigung.', code: { tool: 'subject_proposal_status', op: 'read', scopes: ['candidate'] } },
          ],
        },
        {
          name: 'Ein Gespräch prüfen',
          tools: [
            { title: 'Behalte nur ausgewählte Nachrichten aus einem lokalen Import.', code: { tool: 'conversation_project', op: 'local', scopes: ['conversation', 'selection'] } },
            { title: 'Speichere eine lokale Kopie im gewählten Format.', code: { tool: 'conversation_export', op: 'local', scopes: ['conversation', 'format'] } },
            { title: 'Prüfe einen Export und lies die Warnungen auf diesem Gerät.', code: { tool: 'conversation_import', op: 'local', scopes: ['source'] } },
            { title: 'Lies eine öffentliche Fassung für ein Zitat.', code: { tool: 'conversation_get', op: 'read', scopes: ['id', 'revisionId'] } },
            { title: 'Prüfe die genaue Auswahl aus einem privaten Entwurf.', code: { tool: 'conversation_preview', op: 'private', scopes: ['id', 'expectedRevisionId', 'selection'] } },
            { title: 'Veröffentliche die geprüfte Auswahl nur mit Erlaubnis des Autors.', code: { tool: 'conversation_publish', op: 'publish', scopes: ['id', 'selection', 'previewSha256', 'permissionConfirmed', 'key'] } },
            { title: 'Öffne einen privaten Entwurf erneut zur Prüfung.', code: { tool: 'conversation_draft', op: 'private', scopes: ['id'] } },
            { title: 'Speichere das geprüfte Gespräch privat.', code: { tool: 'conversation_create', op: 'draft', scopes: ['conversation', 'key'] } },
          ],
        },
        {
          name: 'Eine Notiz schreiben',
          tools: [
            { title: 'Stelle Text und Zitate lokal dar.', code: { tool: 'knowledge_prepare', op: 'local', scopes: ['content'] } },
            { title: 'Liste private Notizbücher für ein Subject auf.', code: { tool: 'knowledge_notebooks', op: 'private', scopes: ['subjectId'] } },
            { title: 'Speichere einen Entwurf im gewählten Notizbuch.', code: { tool: 'knowledge_create', op: 'draft', scopes: ['notebookId'] } },
            { title: 'Lies die öffentliche Fassung separat aus, falls der Autor sie veröffentlicht.', code: { tool: 'knowledge_get', op: 'read', scopes: ['documentId'] } },
          ],
        },
      ],
    },
    limits: {
      label: 'Berechtigungen',
      headline: 'Wähle den Zugriff für diese Sitzung',
      rows: [
        { title: 'Lokal', body: 'Anleitungen und Importwerkzeuge funktionieren ohne Origin. Ein entferntes Modell kann weiterhin die Prompts und Werkzeugergebnisse sehen, die du ihm übergibst.' },
        { title: 'Verbunden', body: 'REZICS_ORIGIN wählt den Kernel aus. Private Abrufe brauchen zusätzlich Konto und Token im vertrauenswürdigen Host. Halte Zugangsdaten aus Nachrichten und Werkzeugargumenten heraus.' },
        { title: 'Änderungen', body: 'REZICS_AGENT_ACCESS steht standardmäßig auf read. Nutze draft für private Änderungen und publish für freigegebene öffentliche Beiträge. Der Dienst prüft jede Aktion.' },
      ],
    },
  },

  apps: {
    hero: {
      headline: 'Frag nach einem Buch.',
      lede: 'Eine Lesegruppe möchte wissen, wer die Ausgabe dieses Monats zu Ende gelesen hat. Mitglieder können sich mit REZICS anmelden und separat entscheiden, ob sie ihren Status teilen.',
    },
    layers: {
      label: 'Entscheidung beim Lesen',
      headline: 'Ermögliche die Teilnahme in beiden Fällen',
      body: ['Ein Mitglied teilt eine Momentaufnahme. Ein anderes meldet sich an und überspringt alle optionalen Felder. Beide sollten die Diskussion erreichen. In beiden Fällen bleibt die Bibliothek für die Gruppe verborgen.'],
    },
    each: {
      label: 'Registrierung',
      headline: 'Teste einen Client mit dem richtigen Herausgeber',
      rows: [
        { title: 'Herausgeber wählen', body: 'Öffne im Konto die „Entwicklerkonsole“. Wähle „Persönliche Apps“ oder „Organisations-Apps verwalten“. Die Registrierung bleibt beim ursprünglichen Herausgeber.' },
        { title: 'Client hinzufügen', body: 'Wähle unter „Neue App“ die Plattform, registriere die genaue Rücksprungadresse und aktiviere nur die benötigten optionalen Felder. Lege für andere Berechtigungen einen weiteren Client an.' },
        { title: 'Lokale Anmeldung testen', body: 'Nutze das Beispiel in der Anleitung. Teste als Eigentümer oder aktuelles Mitglied der herausgebenden Organisation. Prüfe Zustimmung und Ablehnung.' },
        { title: 'Prüfung beantragen', body: 'Reiche für die öffentliche Nutzung jeden Client mit Startseite, Datenschutzerklärung und Supportseite unter derselben HTTPS-Origin wie der Callback ein. Der Verzeichniseintrag ist optional.' },
      ],
    },
    authorize: {
      label: 'OpenID Connect',
      headline: 'Freigegebene Momentaufnahme lesen',
      sample: {
        language: 'http',
        code: lines('GET /connect/.well-known/openid-configuration', 'GET /connect/userinfo'),
      },
      caption: 'Nutze Discovery für den Anmeldeablauf. Rufe nach der Autorisierung UserInfo mit dem ausgestellten Zugriffstoken ab. Das ID-Token enthält keine optionalen Profil- oder Lesedaten.',
    },
    consent: {
      label: 'Teilen',
      headline: 'Fehlende Felder einplanen',
      rows: [
        { text: 'Die Anmeldung identifiziert ein Mitglied innerhalb dieser App. Nutze den verifizierten Issuer und das Subject zusammen.', code: 'openid · sub' },
        { text: 'Frage nur bei Bedarf nach einem Anzeigenamen oder öffentlichen Benutzernamen.', code: 'profile' },
        { text: 'E-Mail-Adresse und Verifizierungsstatus erfordern eine eigene Zustimmung des Mitglieds.', code: 'email' },
        { text: 'Sende für diesen Scope die UUID genau eines gespeicherten Buchs oder einer Ausgabe in Kleinbuchstaben mit. Lass die ID bei anderen Anfragen weg.', code: 'reading_status · subject_id' },
        { text: 'Vergleiche die zurückgegebene ID und den Typ mit deiner Anfrage. Interpretiere den Statuswert nicht weiter. Fortschritt, Notizen und Verlauf bleiben privat.', code: 'subject_id · subject_type · state' },
      ],
      note: 'Ein Mitglied kann alle optionalen Anfragen ablehnen und sich trotzdem anmelden. Fehlt der Status, liegt der App keine Antwort vor.',
    },
    revoke: {
      label: 'Nach der Anmeldung',
      headline: 'Was geschieht, wenn der Zugriff endet',
      rows: [
        { title: 'Fünf Minuten', body: 'Die App kann freigegebene Felder bis zu fünf Minuten lang abrufen. Eine Momentaufnahme erfasst keine späteren Änderungen des Lesers.' },
        { title: 'Freigaben verwalten', body: 'Ein Leser kann die Freigabe einer Kategorie früher beenden. Der Dienst kann noch eine Kopie bereits erhaltener Daten besitzen.' },
        { title: 'Sicherheit', body: 'Ein Leser kann eine App im Konto trennen. Die Kontodaten der App bleiben davon getrennt.' },
        { title: 'Verzeichnis', body: 'Das Entfernen eines Eintrags ändert, wo Nutzer den Client finden. Bestehende Verbindungen bleiben erhalten.' },
      ],
    },
  },

  wiki: {
    hero: {
      headline: 'Prüfe, wer die Übersetzung angefertigt hat.',
      lede: 'Zwei Ausgaben können denselben Titel, dasselbe Cover und denselben Verlag haben. Ordne die Übersetzung der genauen Ausgabe und einer prüfbaren Quelle zu, bevor dein Assistent eine Korrektur vorschlägt.',
    },
    boundary: {
      label: 'Belege',
      headline: 'Beginne mit dem Titelblatt',
      body: [
        'Angenommen, der Verlag nennt für das Taschenbuch eine neue Übersetzung, während die gebundene Ausgabe noch den ursprünglichen Übersetzer nennt. Suche beide Katalogeinträge und vergleiche Daten, Formate und Kennungen.',
        'Frage nach der ID des Taschenbuchs, den Belegen für die aktuelle Angabe und möglichen Zweifeln an der Zuordnung. Lass die gebundene Ausgabe unverändert.',
      ],
    },
    steps: {
      label: 'Subjects und Wiki',
      headline: 'Lies die Anleitung und prüfe dann die Belege',
      sample: {
        language: 'sh',
        code: lines('echo \'{"topic":"subjects"}\' |', '  bun examples/agents/cli.ts rezics_guide'),
      },
      caption: 'Dieser Befehl liest in einem vertrauenswürdigen Checkout mit installierten Abhängigkeiten die lokale Subjects-Anleitung. Die folgenden Werkzeuge brauchen eine konfigurierte Verbindung.',
      rows: [
        { code: 'subject_search', title: 'Ausgabe finden', body: 'Probiere Originaltitel, Übersetzung und alternative Namen aus. Folge dem nächsten Cursor, wenn es nach der ersten Seite weitere Ergebnisse gibt.' },
        { code: 'subject_inspect', title: 'Treffer vergleichen', body: 'Gleiche jede genaue ID mit den Verlagsangaben ab. Prüfe die genannte Person separat, um Personen mit ähnlichen Namen zu unterscheiden.' },
        { code: 'subject_describe', title: 'Eigenschaft nachschlagen', body: 'Prüfe verfügbare Felder und Zieltypen. Nutze für eine Mitwirkung mit zusätzlichen Qualifikatoren den Katalogeditor.' },
        { code: 'subject_propose', title: 'Vor dem Absenden nachfragen', body: 'Prüfe die genaue Ausgabe, Eigenschaft, den Wert und die öffentliche Quelle. Ein Vorschlag braucht Zustimmung, Zugriff mit publish und einen neuen Schlüssel.' },
        { code: 'subject_proposal_status', title: 'Bestätigung aufbewahren', body: 'Prüfe anhand der ursprünglichen Bestätigung die Entscheidung zum Vorschlag, die Auswahl des Werts und die für Leser sichtbaren Belege.' },
      ],
    },
    limits: {
      label: 'Rezension',
      headline: 'Drei Gründe zum Innehalten',
      rows: [
        { title: 'Zwei Titel stimmen überein', body: 'Behalte beide Namen und erkläre die Mehrdeutigkeit. Frage vor der Wahl einer ID nach Erscheinungsdatum oder ISBN.' },
        { title: 'Die Quelle ist privat', body: 'Teile keine privaten URLs oder Dateien. Suche einen öffentlichen Beleg für genau diese Mitwirkung.' },
        { title: 'Die Antwort fehlt', body: 'Bewahre die ursprüngliche Anfrage und den Schlüssel auf. Prüfe das Ergebnis, bevor du dieselbe Anfrage wiederholst.' },
      ],
    },
    statement: {
      text: 'Ein Vorschlag kann angenommen sein,',
      sub: 'bevor Leser die Mitwirkung sehen.',
      licence: 'Prüfe die aktuelle Entscheidung, die Auswahl eines Werts und die für diesen Leser sichtbaren Belege getrennt. Ein fehlender Suchtreffer allein klärt keine dieser Fragen.',
    },
  },

  zones: {
    hero: {
      headline: 'Gib einem Buchclub ein Zuhause.',
      lede: 'Eine Zone kann den Club vorstellen und die Lesereihenfolge erklären. Für die erste öffentliche Version sind redaktionell erstellte Seiten vorgesehen. Live-Listen und Katalogquellen erfordern eigenen Zugriff.',
    },
    theme: {
      label: 'Website gestalten',
      headline: 'Beginne mit zwei Seiten',
      body: ['Wähle in „Meine Zones“ die Option „Einfache Seite“. Begrüße die Besucher auf der Startseite und erläutere die Lesereihenfolge auf einer zweiten Seite. Verlinke beide in der Navigation. Auch wer die Lesereihenfolge direkt öffnet, sollte den Club erkennen.'],
    },
    settings: {
      label: 'Startseite',
      headline: 'Gespeicherte Zone-ID verwenden',
      tokens: {
        language: 'ts',
        code: lines('const home = (id: string) =>', '  `/en/zones/${id}`;'),
      },
      caption: 'Der Startseitenpfad enthält die Oberflächensprache und die Zone-ID. Gib die ID einer gespeicherten Zone an.',
    },
    slots: {
      label: 'Seitenlinks',
      headline: 'Lesereihenfolge direkt teilen',
      lead: 'Speichere die Seite mit einer Route wie reading-order. Kopiere den Link aus der gespeicherten Vorschau und vergleiche ihn mit dem erwarteten Pfad.',
      pkg: {
        language: 'ts',
        code: lines('const readingOrder = (id: string) =>', '  `${home(id)}/reading-order`;'),
      },
      caption: 'Beispielfunktion für Pfade der englischen Website. Nutze bei Abweichungen die tatsächlich gespeicherte Route.',
    },
    rules: {
      label: 'Zuständigkeit',
      headline: 'Worauf der Leseführer verweisen kann',
      rows: [
        { title: 'Ein Buch', body: 'Verlinke ein Subject für Ausgabe, Publikationsangaben und Mitwirkende. Leser können dieselbe Seite auch aus einem anderen Club nutzen.' },
        { title: 'Eine Sammlung', body: 'Wer die Sammlung kuratiert, bestimmt Reihenfolge und Sichtbarkeit. Eine öffentliche Adresse des Leseführers ändert daran nichts.' },
        { title: 'Ein Realm', body: 'Ein Link führt Besucher zur Diskussion. Die Community entscheidet, wer beitreten und schreiben darf.' },
        { title: 'Eine Lesestelle', body: 'Jeder Leser merkt sich seine eigene Stelle. Ein Club kann das nächste Kapitel empfehlen, ohne zu wissen, wer es zu Ende gelesen hat.' },
        { title: 'Eine Live-Liste', body: 'Eine Installation braucht ausdrücklichen Zugriff auf dynamische Quellen. Auch ein statischer Leseführer kann die Lesereihenfolge erklären.' },
      ],
    },
    review: {
      label: 'Veröffentlichung',
      headline: 'Ersten Besuch als Gast testen',
      rows: [
        { title: 'Gespeicherte Seite in der Vorschau ansehen', body: 'Öffne beide Seiten über die Navigation und kopiere den zweiten Link. Eine Entwurfsroute hat noch kein öffentliches Ziel.' },
        { title: 'Publikum wählen', body: 'Private Websites erfordern Zugriff. Nicht gelistete Websites erlauben berechtigten Besuchern den Zugang über einen direkten Link. Öffentliche Websites können auch im Verzeichnis erscheinen.' },
        { title: 'Beide Links prüfen', body: 'Öffne den Leseführer als Gast über die Startseite und seine eigene Adresse. Prüfe, ob private Ziele privat bleiben.' },
        { title: 'Nächste Änderung prüfen', body: 'Speicherst du Änderungen an einer nicht gelisteten oder öffentlichen Zone, sind sie sofort sichtbar. Wechsle vor vertraulichen Entwürfen zu „Privat“.' },
      ],
    },
    statement: {
      text: 'Ein Link kann einen Club vorstellen.',
      sub: 'Der Beitritt ist eine eigene Entscheidung.',
      note: '„Folgen“ gilt für die ganze Zone. Die Mitgliedschaft für Diskussionen bleibt beim Realm und das eigene Exemplar in der Bibliothek.',
    },
  },

  open: {
    hero: {
      headline: 'Lies den Code hinter der Anleitung.',
      lede: 'Das REZICS-Repository enthält Website, Dienste, typisierten Client und lauffähige Beispiele. Probiere ohne Konto eine lokale Agentenanleitung aus und verfolge dann eine Anfrage durch den Code.',
      link: 'Repository durchsuchen',
      href: shared.footer.sourceUrl,
    },
    licences: {
      label: 'Quelle',
      headline: 'Projekt und Bedingungen prüfen',
      rows: [
        { code: { name: 'AGPL-3.0', paths: 'LICENSE' }, line: 'Im Stammverzeichnis des Projekts gilt die GNU Affero General Public License, Version 3.' },
        { code: { name: 'Examples', paths: 'examples/agents/README.md' }, line: 'Lies vor dem Verbinden eines Dienstes die Einrichtungs- und Zugriffsanforderungen beim jeweiligen Beispiel.' },
      ],
    },
    map: {
      label: 'Repository',
      headline: 'Eine Anfrage durch den Workspace verfolgen',
      rows: [
        { code: 'services/kernel/', licence: 'AGPL-3.0', body: 'Finde die Operation, die ein Subject liest und seine Sichtbarkeit prüft.' },
        { code: 'apps/web/', licence: 'AGPL-3.0', body: 'Sieh, wie eine Ausgabenseite die Prüfung vor dem Speichern öffnet.' },
        { code: 'apps/web/public/agents/', licence: 'AGPL-3.0', body: 'Finde den Skill-Index und lies die Anleitung zur Prüfung einer Ausgabe.' },
        { code: 'apps/auth/', licence: 'AGPL-3.0', body: 'Prüfe Clientregistrierung und optionale Freigaben in der Entwicklerkonsole.' },
        { code: 'packages/client/', licence: 'AGPL-3.0', body: 'Verfolge eine typisierte Anfrage oder die Werkzeugverteilung des Agenten.' },
        { code: 'examples/agents/', licence: 'AGPL-3.0', body: 'Starte die lokale CLI oder den MCP-Host im Stammverzeichnis des Repositorys.' },
        { code: 'examples/connect/', licence: 'AGPL-3.0', body: 'Teste eine lokale Anmeldung oder öffne das Offline-Beispiel zum Lesestatus.' },
        { code: 'docs/', licence: 'AGPL-3.0', body: 'Prüfe Produktleitfaden, Umfang der ersten öffentlichen Version und technische Referenz.' },
      ],
    },
    run: {
      label: 'Lokales Beispiel',
      headline: 'Eine Anleitung ohne Anmeldung lesen',
      lead: 'Nutze einen vertrauenswürdigen Checkout mit der festgelegten Bun-Version und installierten Workspace-Abhängigkeiten. Lass Origin und Konto für die lokale Arbeit ungesetzt.',
      blocks: [
        { sample: { language: 'sh', code: lines('bun examples/agents/cli.ts tools', 'echo \'{}\' | bun examples/agents/cli.ts rezics_capabilities') }, caption: 'Der erste Befehl gibt Eingabeschemas aus. Der zweite meldet die Anleitungen und Zugriffsstufen dieser Sitzung.' },
        {
          sample: {
            language: 'ts',
            code: lines("import { rezicsAgent } from '@rezics/client/agent';", "import { guides } from './cli.ts';", '', 'const host = rezicsAgent({ guides });', "const guide = await host.call('rezics_guide', {", "  topic: 'subjects',", '});', 'console.log(guide);'),
          },
          caption: 'Für ein TypeScript-Beispiel im Verzeichnis examples/agents übergib dieselben Lesefunktionen für Anleitungen an den Dispatcher und prüfe das Ergebnis.',
        },
      ],
    },
    statement: {
      text: 'Der Code zeigt, wie ein Werkzeug funktioniert.',
      sub: 'Der Host entscheidet, wann es erscheint.',
      note: 'Ein verbundener Dienst prüft weiterhin den Leser und die angeforderte Aktion. Prüfe den Umfang der ersten öffentlichen Version, bevor du davon ausgehst, dass eine Installation sie anbietet.',
    },
  },
};

export default {
  id: 'developers',
  base: '/developers/',
  name: 'Entwickler',
  theme: { field: '#3b4a5a', on: 'paper' },
  next: 'books',
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: {
        title: 'Einen Link zum Speichern in REZICS erstellen',
        description: 'Hilf Lesern, eine bestimmte Ausgabe zu speichern, vergleiche zwei Sprachoptionen und entscheide, ob deine Integration einen registrierten Anmeldeclient braucht.',
      },
    },
    {
      slug: 'api',
      label: 'API und SDK',
      meta: {
        title: 'Ein Subject mit der REZICS-API und dem SDK lesen',
        description: 'Finde subject.get im OpenAPI-Index einer Entwicklungsinstallation, prüfe die Anforderungen und lies die gewählte Ausgabe mit dem typisierten Client.',
      },
    },
    {
      slug: 'mcp-server',
      label: 'MCP-Server',
      meta: {
        title: 'Den lokalen REZICS-MCP-Host ausführen',
        description: 'Starte den lokalen Host mit Bun, prüfe die verfügbaren Werkzeuge eines Assistenten und wähle den Zugriff für eine Aufgabe.',
      },
    },
    {
      slug: 'apps',
      label: 'Verknüpfte Anwendungen',
      meta: {
        title: 'Mit REZICS anmelden und den Status eines Buchs teilen',
        description: 'Registriere einen Client, teste die Anmeldung und berücksichtige die Entscheidung des Lesers, einen einzelnen Lesestatus zu teilen oder zurückzuhalten.',
      },
    },
    {
      slug: 'wiki-toolkit',
      label: 'Mitwirkende im Wiki',
      meta: {
        title: 'Eine belegte Mitwirkung im Wiki vorschlagen',
        description: 'Unterscheide mit der Subjects-Anleitung zwei Ausgaben, prüfe die Übersetzerangabe und kontrolliere die Bestätigung eines Vorschlags.',
      },
    },
    {
      slug: 'zones',
      label: 'Zone-Seiten',
      meta: {
        title: 'Den Leseführer eines Buchclubs teilen',
        description: 'Erstelle eine Zone mit zwei Seiten, teile die Lesereihenfolge und prüfe, was Besucher ohne Clubbeitritt sehen können.',
      },
    },
    {
      slug: 'open-source',
      label: 'Open Source',
      meta: {
        title: 'REZICS-Quellcode erkunden',
        description: 'Finde Website, Dienste, typisierten Client und lokale Agentenbeispiele im REZICS-Repository.',
      },
    },
  ],
  strings,
} satisfies MiniSite<DevelopersStrings>;
