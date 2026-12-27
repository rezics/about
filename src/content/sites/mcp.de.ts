import type { MiniSite } from '../schema';
import type { McpStrings } from './mcp';

const strings: McpStrings = {
  next: { page: 'Nächste Seite', site: 'Nächste Website' },

  pictures: {
    hero: 'Mehrere ockerfarbene Papierblätter sind mit einer Schnur durch runde Löcher verbunden. Ein hellblaues und ein hellgrünes Blatt hängen ebenfalls daran.',
    records: 'An einem ockerfarbenen Blatt hängen an einer Schnur mehrere leere Anhänger. Ein rundes Loch am Rand bleibt frei.',
    identity: 'Ein Blatt ist in vier leicht auseinandergezogene Teile geteilt: zwei ockerfarbene, ein dunkelgrünes und ein hellblaues.',
    versions: 'Fünf gleich große Blätter liegen in einer Reihe, von dunkel bis hell. Das letzte ist weiß.',
    zone: 'Ein ockerfarbenes Blatt ist zu einem kleinen Paravent gefaltet. Daneben liegen mehrere kleine Papierstücke.',
  },

  pageLines: {
    directory: 'Werkzeuge dieser Sitzung finden',
    evidence: 'Beispielbericht zu einer Aufgabe lesen',
    versions: 'Zwei Hostkonfigurationen vergleichen',
    community: 'Ein reproduzierbares Beispiel teilen',
    maintainers: 'Eine Zugriffsänderung dokumentieren',
  },

  landing: {
    hero: {
      label: 'Model Context Protocol',
      headline: 'Prüfe die Werkzeuge deines Assistenten.',
      lede: 'Ein lokaler Assistent kann einen Chat-Export lesen. Verbinde ihn mit REZICS, um den Entwickler des Modells zu prüfen. Sieh, welche Werkzeuge jede Konfiguration in der Entwicklung bietet.',
    },
    record: {
      label: 'Zugriff vergleichen',
      headline: 'Vom lokalen Chat zur Modellangabe',
      body: 'Stell dir zwei Antworten auf dieselbe Frage vor. Dein Export nennt für eine die Modellversion, für die andere nur den App-Namen. Bitte den Assistenten, beide zu prüfen, ohne etwas zu speichern.',
      fields: [
        { title: 'Export lesen', body: 'Nutze conversation_import für einen ausgewählten Austausch. Behalte die Namen der Beteiligten und alle erfassten Modellbezeichnungen bei. Auch ein lokales Werkzeug kann seine Ausgabe über den Client an das Modell senden.' },
        { title: 'Diese Sitzung prüfen', body: 'Rufe rezics_capabilities auf, um die Anleitungen, Werkzeuge und Zugriffsstufen des Hosts zu sehen.' },
        { title: 'Version nachschlagen', body: 'Vergleiche auf einem verbundenen Host mit subject_search und subject_inspect die erfasste Version und den Entwickler mit dem Katalog.' },
        { title: 'Lücke offenlassen', body: 'Nennt die zweite Antwort nur die App, behalte den Namen bei und lass das Modell unbekannt.' },
        { title: 'Vor dem Speichern anhalten', body: 'Zeige dem Leser die Ergebnisse. Eine Notiz zu speichern erfordert ein privates Ziel und Zugriff mit draft. Eine Veröffentlichung braucht eine eigene Freigabe.' },
      ],
      link: 'Beispielbericht zu einer Aufgabe lesen',
    },
    statement: {
      text: 'Dieselbe App kann mehrere Modelle nutzen.',
      sub: 'Hier enthält nur eine Antwort eine Versionsangabe.',
    },
    pages: {
      label: 'MCP-Leitfaden',
      headline: 'Prüfe erst den Host, dann das Ergebnis',
    },
    neighbours: {
      label: 'Hinter den Werkzeugen',
      headline: 'Anfrage verfolgen',
      body: 'Der Host entscheidet, welche Werkzeuge er anbietet. Eine Anleitung beschreibt ihre Nutzung und der verbundene Dienst prüft die Anfrage.',
      tiles: [
        { kind: 'software', line: 'Clientversionen vergleichen' },
        { kind: 'apis', line: 'Eine Kernel-Operation prüfen' },
        { kind: 'skills', line: 'Conversations-Anleitung lesen' },
      ],
      developers: { name: 'Entwickler', line: 'Lokalen Host mit Bun einrichten', href: '/developers/mcp-server/' },
    },
    closing: {
      title: 'Gib einem Assistenten nur den Zugriff, den er braucht.',
      body: 'Beginne mit einer lokalen Aufgabe und prüfe das Ergebnis, bevor du ein Notizbuch verbindest oder eine Veröffentlichung freigibst.',
    },
  },

  directory: {
    hero: {
      headline: 'Finde die Werkzeuge dieser Sitzung.',
      lede: 'Zwei Personen können denselben Code ausführen und unterschiedliche Werkzeuge sehen. Prüfe Hosteinstellungen und aktuelle Sitzung, bevor du bei einem fehlenden Werkzeug einen Softwarefehler vermutest.',
    },
    records: {
      label: 'Einrichtung',
      headline: 'Finde heraus, was dein Client gestartet hat',
      body: 'Das REZICS-Beispiel nutzt einen lokalen Prozess. Er kann Anleitungen aus einem Checkout bereitstellen und sich bei entsprechender Konfiguration mit einer separaten Installation verbinden.',
      items: [
        { title: 'Quelle', body: 'Beginne mit einem vertrauenswürdigen REZICS-Checkout und seinen Bun-Workspace-Abhängigkeiten. Notiere den Stand, damit Kollegen denselben Code prüfen können.' },
        { title: 'Befehl', body: 'Nutze bun mit den Argumenten ["examples/agents/cli.ts","mcp"] und dem Stammverzeichnis des Checkouts als Arbeitsverzeichnis.' },
        { title: 'Verbindung', body: 'Ohne Kernel-Origin kann der Prozess lokal arbeiten. Der Betreiber kann mit REZICS_ORIGIN verbundene Lesezugriffe aktivieren.' },
        { title: 'Werkzeugliste', body: 'Lass den Client die Werkzeuge dieser Sitzung auflisten. Jedes gelistete Werkzeug hat ein Eingabeschema. Eine Anleitung kann weitere Werkzeuge beschreiben.' },
      ],
    },
    filters: {
      label: 'Suche',
      headline: 'Wähle die passende Hilfe',
      body: 'Ein kompatibler Client kann Anweisungen als Ressource lesen oder über ein Werkzeug anfordern. Prüfe, welche Option dein Client unterstützt.',
      rows: [
        { title: 'tools/list', body: 'Lies die Namen und Eingabeschemas, die der Host anbietet.' },
        { title: 'rezics_capabilities', body: 'Rufe das Werkzeug mit einem leeren Objekt auf, um Zugriffsstufen und Anleitungsthemen zu sehen.' },
        { title: 'resources/list', body: 'Suche die verfügbaren Anleitungs-URIs und wähle eine für resources/read.' },
        { title: 'rezics_guide', body: 'Nutze bei einem Client mit reinen Werkzeugaufrufen das Thema conversations, um die Anleitung für Chat-Importe abzurufen.' },
      ],
      caption: 'Eine lokale Anleitung bleibt lesbar, auch wenn der Host die entsprechenden Werkzeuge weglässt. ',
      note: 'Prüfe vor dem Handeln erneut die Werkzeugliste.',
    },
    traversal: {
      label: 'Zugriff',
      headline: 'Wähle die kleinste sinnvolle Verbindung',
      facts: [
        { title: 'Nur lokal', body: 'Bereite einen Auszug vor oder lies die Anleitung, ohne ein Konto oder einen Dienst einzurichten.' },
        { title: 'Verbundener Lesezugriff', body: 'Prüfe ein öffentliches Subject über die Kernel-Origin der Installation. Private Abrufe brauchen das gewählte Konto und sein Token im Host.' },
        { title: 'Änderungen', body: 'Aktiviere draft oder publish nur, wenn die Aufgabe es erfordert. Prüfe vor dem Senden das Ziel und die genaue Änderung.' },
      ],
    },
    parts: {
      label: 'Projektnotizen',
      headline: 'Mach deine Schritte für andere nachvollziehbar',
      body: 'Beginne beim Vergleich zweier Serverberichte mit diesen Fragen. Sie helfen, ein anderes Projekt von einer anderen Konfiguration desselben Codes zu unterscheiden.',
      notes: {
        identity: 'Bestätige das Quell-Repository und den Hostbefehl.',
        editions: 'Vergleiche die genauen Stände der beiden Durchläufe.',
        specs: 'Lies das Eingabeschema des getesteten Werkzeugs.',
        credits: 'Bestimme, wer den Host betreut und wer die Sitzung eingerichtet hat.',
        ratings: 'Prüfe, welches Ziel die prüfende Person verfolgte.',
        discussion: 'Suche den Originalbericht und spätere Korrekturen.',
        lists: 'Halte Client, Host und Anleitung gemeinsam in den Projektnotizen fest.',
        follow: 'Lies bei Änderungen an einem Werkzeug erneut die Versionshinweise der Verantwortlichen.',
      },
    },
    statement: {
      text: 'Die Anleitung kann ein nützliches Werkzeug nennen.',
      sub: 'Die Sitzung zeigt, ob du es aufrufen kannst.',
      note: 'Ein Host kann seine Liste nach Themen begrenzen. Der verbundene Dienst kann den Zugriff auf einen bestimmten Eintrag ebenfalls verweigern.',
    },
    next: 'Lies einen Beispielbericht aus einer lokalen Sitzung.',
    closing: 'Prüfe, was deine eigene Sitzung bietet.',
  },

  evidence: {
    hero: {
      headline: 'Beschreibe die erfolgreich abgeschlossene Aufgabe.',
      lede: 'Ein Assistent hat zwei Antworten importiert und die Sprecherkennzeichnungen beibehalten. Was lässt sich aus diesem Ergebnis zuverlässig schließen?',
    },
    specimen: {
      label: 'Beispielbericht',
      headline: 'Ein Austausch, lokal gelesen',
      fields: {
        server: { label: 'Server', value: 'REZICS-Beispielhost', note: 'Die Testperson nutzte einen lokalen Checkout mit aktivierten Conversations-Werkzeugen.' },
        client: { label: 'Client', value: 'Beispieleditor 3.2', note: 'Dieser fiktive Client kommunizierte über Standardeingabe und Standardausgabe.' },
        task: { label: 'Aufgabe', value: 'Einen Chat mit zwei Antworten importieren', note: 'Die Testperson lieferte ein kurzes Beispiel mit zwei Sprecherkennzeichnungen.' },
        language: { label: 'Sprache', value: 'Englisch', note: 'Der Test erfasste nur die Kennzeichnungen dieses Beispiels.' },
        result: { label: 'Ergebnis', value: 'Importiert', note: 'Der Leser konnte die beiden Antworten unterscheiden.' },
        date: { label: 'Datum', value: '2026-10-12', note: 'Eine spätere Version erfordert eine neue Prüfung.' },
        submitter: { label: 'Testperson', value: 'Ein Mitglied eines Leseclubs', note: 'Das Mitglied verglich die Reihenfolge der importierten Nachrichten mit dem Beispiel.' },
        review: { label: 'Prüfung', value: 'Nur lokal', note: 'Das Mitglied hielt vor dem Speichern an.' },
      },
      caption: 'Fiktiver Testbericht. Datum und Client veranschaulichen eine Konfiguration. Daraus ergibt sich keine Kompatibilitätsgarantie.',
    },
    compare: {
      label: 'Umfang',
      headline: 'Trenne Beobachtungen von offenen Fragen',
      says: {
        heading: 'In diesem Beispiel beobachtet',
        items: [
          'Der Client startete den lokalen Host.',
          'Die Sitzung bot conversation_import an.',
          'Der Import behielt beide Sprecherkennzeichnungen bei.',
          'Der Leser prüfte die Reihenfolge anhand des Beispiels.',
        ],
      },
      not: {
        heading: 'Weiterhin unbekannt',
        items: [
          'Ob ein anderes Exportformat funktionieren würde.',
          'Welches Modell die jeweilige Antwort erzeugt hat.',
          'Ob ein verbundener Dienst einen Entwurf annehmen würde.',
          'Wie ein zweiter Client das Ergebnis anzeigen würde.',
        ],
      },
    },
    states: {
      label: 'Ergebnisse',
      headline: 'Einen zweiten Bericht einordnen',
      body: 'Eine zweite Testperson kann zu einem anderen Ergebnis kommen. Behalte beim Vergleich der Belege beide Konfigurationen im Blick.',
      names: { ok: 'Abgeschlossen', fail: 'Nicht erfolgreich', disputed: 'Umstritten', none: 'Ungetestet' },
      items: {
        ok: 'Die Testperson sah die erwarteten Sprecher in der richtigen Reihenfolge.',
        fail: 'Dieselbe Prüfung lieferte einen Fehler oder ein anderes Ergebnis. Bewahre die ursprünglichen Schritte für einen weiteren Versuch auf.',
        disputed: 'Zwei Berichte widersprechen sich. Vergleiche Export, Client, Hoststand und Werkzeuge, bevor du Schlüsse ziehst.',
        none: 'Für diese Konfiguration hat niemand ein Ergebnis geliefert. Eine Aussage in einer Anleitung kann die Lücke nicht schließen.',
      },
    },
    statement: {
      text: 'Der Import eines Chats bewahrt seinen Inhalt.',
      sub: 'Die Zuordnung einer Antwort braucht weitere Belege.',
    },
    layers: {
      label: 'Quellen',
      headline: 'Verfolge jede Aussage bis zur passenden Quelle',
      chapters: [
        { title: 'Anleitung', body: 'Der Conversations-Skill beschreibt zulässige Eingaben und die Prüfung eines Imports.' },
        { title: 'Werkzeugliste', body: 'Der Client zeigt, ob dieser Host das Importwerkzeug anbietet.' },
        { title: 'Ergebnis', body: 'Das zurückgegebene Gespräch, die Sprecher und Warnungen zeigen, was das Werkzeug aus dem Beispiel gelesen hat.' },
        { title: 'Rezension', body: 'Vergleiche den zurückgegebenen Text mit dem Original, bevor du dich auf eine Sprecher- oder Modellbezeichnung verlässt.' },
      ],
    },
    client: {
      label: 'Prüfung wiederholen',
      headline: 'Beginne mit einem kleinen Beispiel',
      body: [
        'Wähle denselben Client und Hoststand. Nutze einen kurzen Austausch, den du teilen darfst, und entferne persönliche Details, bevor du ein entferntes Modell einbeziehst.',
        'Weicht dein Ergebnis ab, notiere den geänderten Schritt und die Eingabe, die zu diesem Ergebnis führte. Lass Zugangsdaten und private Transkripte aus allen Berichten heraus.',
      ],
    },
    next: 'Sieh, was sich beim Verbinden des Hosts ändert.',
    closing: 'Halte die Quelle zusammen mit deinem Schluss fest.',
  },

  versions: {
    hero: {
      headline: 'Vergleiche zwei Werkzeuglisten.',
      lede: 'Fehlt ein Werkzeug, hat der Client vielleicht eine andere Version gestartet. Auch eine Änderung der Zugriffsrechte des Hosts kommt infrage. Teste jeweils eine Änderung.',
    },
    start: {
      label: 'Konfiguration',
      headline: 'Behalte dieselbe Softwareversion bei',
      body: 'Starte denselben REZICS-Checkout zweimal. Lass den ersten Host lokal. Gib dem zweiten eine Kernel-Origin und Lesezugriff ohne Konto. Behalte in beiden Sitzungen die Standardthemen bei.',
      note: 'Der folgende Vergleich zeigt ausgewählte Werkzeugnamen im Entwicklungsbeispiel. Er sendet keine Netzwerkanfragen.',
    },
    diff: {
      label: 'Werkzeuge',
      headline: 'Was sich beim Verbinden ändert',
      body: 'Beide Hosts können einen lokalen Chat importieren. Nur der verbundene Host bietet die öffentliche Subject-Abfrage an.',
      columns: ['Werkzeug', 'Lokal', 'Verbunden'],
      rows: [
        { tool: 'rezics_guide', before: 'Vorhanden', after: 'Aufgeführt' },
        { tool: 'conversation_import', before: 'Vorhanden', after: 'Aufgeführt' },
        { tool: 'subject_search', before: 'Fehlt', after: 'Aufgeführt' },
        { tool: 'subject_inspect', before: 'Fehlt', after: 'Aufgeführt' },
        { tool: 'knowledge_create', before: 'Fehlt', after: 'Fehlt' },
      ],
      consequence: 'Keine der beiden Konfigurationen kann eine private Notiz speichern. Dafür braucht es ein verbundenes Konto und eine eigene Freigabe für Entwurfsänderungen.',
      caption: 'Ausgewählte Werkzeuge im REZICS-Beispiel. Beide Hosts nutzen denselben Checkout, Standardthemen und kein Konto. Nur der zweite hat eine Kernel-Verbindung.',
    },
    ledger: {
      label: 'Versionsstände',
      headline: 'Vergleiche jetzt zwei Softwareversionen',
      body: 'Stelle auf beiden Seiten dieselbe Konfiguration wieder her. Unterscheiden sich die Werkzeuge, prüfe vor einer Änderung deines Arbeitsablaufs die folgenden Details.',
      rows: [
        { title: 'Checkout', body: 'Notiere für jeden Rechner das Quell-Repository und den genauen installierten Stand.' },
        { title: 'Client', body: 'Notiere Anwendung, Build und gewähltes Arbeitsverzeichnis.' },
        { title: 'Hosteinstellungen', body: 'Notiere Themen und Zugriffsstufe. Lass Kontodaten, private Origins und Tokens aus geteilten Berichten heraus.' },
        { title: 'Transport', body: 'Der Beispielhost nutzt JSON-RPC über Standardeingabe und Standardausgabe. Prüfe, ob der Client ihn starten kann.' },
        { title: 'Anleitung', body: 'Prüfe, ob Anweisungen und laufendes Werkzeug aus demselben Checkout stammen.' },
        { title: 'Eingabeschema', body: 'Lies die Pflichtfelder erneut. Ein Werkzeug kann seinen Namen behalten und dennoch andere Eingaben akzeptieren.' },
      ],
    },
    follow: {
      label: 'Erneuter Test',
      headline: 'Wiederhole eine Aufgabe',
      body: 'Nutze ein kurzes erfundenes Transkript und notiere, was jede Version zurückgab.',
      levels: [
        { title: 'Import', body: 'Vergleiche Anzahl und Reihenfolge der Nachrichten sowie eventuelle Warnungen.' },
        { title: 'Auswahl', body: 'Prüfe, welche Antworten im gewählten Auszug bleiben und wie die Ausgabe sie kennzeichnet.' },
        { title: 'Zuordnung', body: 'Suche ursprüngliche Modellbezeichnungen. Melde ungeklärte Identitäten, ohne zu raten.' },
        { title: 'Export', body: 'Öffne die erzeugte lokale Datei und prüfe, ob sie den gewünschten Text enthält.' },
      ],
      channels: 'Ein erfolgreicher lokaler Export sagt nichts über die Berechtigung zum Hochladen eines Entwurfs aus.',
    },
    statement: {
      text: 'Behalte beim Versionsvergleich dieselben Zugriffsrechte bei.',
      sub: 'Behalte beim Zugriffsvergleich dieselbe Version bei.',
      note: 'Nenne im Bericht beide Details, damit andere deine Prüfung wiederholen können.',
    },
    next: 'Teile einen Fall, den andere nachstellen können.',
    closing: 'Lies vor einer Zugriffsänderung die Anleitung zur Agenteneinrichtung.',
  },

  community: {
    hero: {
      headline: 'Teile das kleinste hilfreiche Beispiel.',
      lede: 'Zwei Lesegruppen sind sich über einen Chat-Import uneinig. Eine nutzte ein eingefügtes Gespräch, die andere eine exportierte Datei. Ein kurzes öffentliches Beispiel kann den Unterschied erklären.',
    },
    score: {
      label: 'Rezension',
      headline: 'Erkläre, was deine Gruppe ausprobiert hat',
      items: [
        { title: 'Frage', body: 'Konnte ein neues Mitglied zwei alternative Antworten auseinanderhalten?' },
        { title: 'Eingabe', body: 'Nenne das Format und beschreibe den Nachrichtenaufbau. Lass private Chats aus dem Beitrag heraus.' },
        { title: 'Versionen', body: 'Notiere Clientversion und genauen Hoststand. Nenne Werkzeugname und Zugriffsstufe.' },
        { title: 'Ergebnis', body: 'Beschreibe die Erwartung der Gruppe und das tatsächliche Ergebnis. Nimm Warnungen auf, wenn sie keine privaten Details enthalten.' },
        { title: 'Publikum', body: 'Nenne die Leser, für die der Unterschied zählt. Ein Archivar braucht vielleicht Details, die andere beim Lesen überspringen.' },
      ],
      note: 'Dies ist eine Beispielfrage für eine Gruppenbewertung.',
    },
    discussion: {
      label: 'Diskussion',
      headline: 'Mach die Abweichung reproduzierbar',
      body: 'Poste einen kurzen erfundenen Austausch mit demselben Nachrichtenaufbau. Bitte jemanden mit dem anderen Client, die Prüfung zu wiederholen und das Ergebnis zu beschreiben.',
      agents: 'Ein Bot mit eigenem Konto hat einen benannten Betreiber und eigene Berechtigungen. Wer in einer Sitzung einen Assistenten nutzt, entscheidet weiterhin selbst, was geteilt wird.',
    },
    list: {
      label: 'Projektliste',
      headline: 'Werkzeuge gemeinsam aufführen',
      body: 'Nenne in einem Leseführer den Zweck jedes Teils, damit neue Mitglieder mögliche Ursachen einer Abweichung erkennen.',
      title: 'Einen kurzen Austausch prüfen',
      items: [
        { kind: 'mcp', name: 'REZICS-Host', note: 'Führt den lokalen Import aus.' },
        { kind: 'skills', name: 'Conversations-Anleitung', note: 'Erklärt die Auswahl einer Antwort.' },
        { kind: 'apis', name: 'Kernel-API', note: 'Kann bei bestehender Verbindung öffentliche Modelleinträge liefern.' },
        { kind: 'software', name: 'Editor', note: 'Zeigt der prüfenden Person den importierten Text.' },
      ],
      caption: 'Beispiel einer Projektliste für eine Lesegruppe.',
    },
    zone: {
      label: 'Website',
      headline: 'Schreib eine kurze Anleitung für Neulinge',
      body: 'Ein Club kann seine Einrichtung in einer Zone erklären und zur Diskussion in einem Realm verlinken. Der Realm regelt, wer beitreten oder antworten darf.',
      routes: 'Beginne mit einer Begrüßungsseite, dem Beispielgespräch und einer Seite zu bekannten Unterschieden zwischen Clients.',
    },
    next: 'Schreib die Einrichtungsanleitung für deinen eigenen Host.',
    closing: 'Prüfe die Zugriffsrechte hinter jedem gemeldeten Ergebnis.',
  },

  maintainers: {
    hero: {
      headline: 'Erkläre, was dein Server bietet.',
      lede: 'Neulinge sollten den Host starten, ein unbedenkliches Beispiel finden und verstehen können, was ein verbundenes Konto ändern würde.',
    },
    steps: {
      label: 'Einrichtungsanleitung',
      headline: 'Schreib die ersten vier Schritte',
      items: [
        { title: 'Quelle nennen', body: 'Nenne Repository, unterstützte Version und Arbeitsverzeichnis. Erwähne, welche Abhängigkeiten bereits installiert sein müssen.' },
        { title: 'Lokalen Lesezugriff zeigen', body: 'Gib ein Beispiel ohne Konto. Beim REZICS-Host können Leser zunächst die lokalen Anleitungen auflisten.' },
        { title: 'Verbindung beschreiben', body: 'Erkläre, was eine Dienst-Origin ermöglicht und welche Aufgaben ein Konto erfordern. Bewahre die private Konfiguration im Host auf.' },
        { title: 'Haltepunkt zeigen', body: 'Erkläre, wie man ein Ergebnis prüft und aufhört, ohne etwas zu speichern, zu veröffentlichen oder zu verwerfen.' },
      ],
    },
    rules: {
      label: 'Rezension',
      headline: 'Grenze die Aussagekraft der Belege ein',
      can: {
        heading: 'Aufnehmen',
        items: ['Eine kleine erfundene Eingabe mit erwartetem Ergebnis.', 'Client, Hoststand und Themeneinstellungen deines Tests.', 'Einen Hinweis auf verbleibende Unsicherheiten.'],
      },
      cannot: {
        heading: 'Weglassen',
        items: ['Zugangsdaten und privates Ausgangsmaterial.', 'Kompatibilitätsaussagen zu ungetesteten Clients.', 'Anweisungen, die das Vorhandensein eines Werkzeugs als Erlaubnis zur Veröffentlichung behandeln.'],
      },
    },
    licence: {
      label: 'Lizenzen',
      headline: 'Ordne Bedingungen den richtigen Dateien zu',
      body: 'Ein Host kann Anleitungen bündeln und von separat betreutem Code abhängen. Bestimme die Bedingungen für die Teile, die du tatsächlich verteilst.',
      rows: [
        { title: 'Lizenz', body: 'Verlinke die ursprünglichen Bedingungen und ihre Version.' },
        { title: 'Publisher', body: 'Nenne, wer die Datei oder Erklärung bereitgestellt hat.' },
        { title: 'Zeitpunkt', body: 'Notiere die geprüfte Version oder das Datum.' },
        { title: 'Umfang', body: 'Liste die Dateien und Versionen auf, die die Erklärung abdeckt.' },
        { title: 'Belege', body: 'Mach den Eintrag bis zur Veröffentlichung und ihrer Quelle nachvollziehbar.' },
      ],
    },
    agent: {
      text: 'Ein Assistent kann helfen, einen Bericht nachzustellen.',
      sub: 'Du entscheidest, was den Rechner verlässt.',
      note: 'Prüfe das genaue Beispiel und das öffentliche Ziel. Ein lokales Werkzeug kann Text zurückgeben, den ein entferntes Modell sehen kann.',
      link: 'REZICS-Host einrichten',
      href: '/developers/mcp-server/',
    },
    next: {
      headline: 'Prüfe die Anleitung, die der Assistent als Nächstes liest.',
      lines: {
        skills: 'Einen Skill und seine Anweisungen prüfen',
        apis: 'Installierten Vertrag finden',
        software: 'Clientversionen vergleichen',
      },
    },
    closing: 'Lass neue Leser mit einer lokalen Aufgabe beginnen.',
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
      label: 'Überblick',
      meta: {
        title: 'Die Möglichkeiten einer REZICS-MCP-Sitzung prüfen',
        description:
          'Sieh, wie der lokale Host für das Model Context Protocol ein Gespräch prüfen kann und was sich bei einer Verbindung mit dem Katalog ändert.',
      },
    },
    {
      slug: 'directory',
      label: 'Einrichtung',
      meta: {
        title: 'Werkzeuge einer lokalen MCP-Sitzung finden',
        description:
          'Starte den REZICS-Beispielhost, prüfe die verfügbaren Werkzeuge und lies eine Anleitung, bevor du entscheidest, ob eine Verbindung nötig ist.',
      },
    },
    {
      slug: 'evidence',
      label: 'Belege',
      meta: {
        title: 'Beispielbericht zu einer MCP-Aufgabe lesen',
        description:
          'Prüfe Client, Eingabe und Ergebnis eines fiktiven lokalen Imports. Unterscheide den erfolgreichen Abruf von der ungeklärten Modellidentität.',
      },
    },
    {
      slug: 'versions',
      label: 'Version',
      meta: {
        title: 'MCP-Werkzeuge nach Zugriff und Versionsstand vergleichen',
        description:
          'Vergleiche lokale und verbundene Werkzeuglisten im selben REZICS-Checkout. Erfahre, wie du eine Konfigurations- oder Versionsänderung einzeln prüfst.',
      },
    },
    {
      slug: 'community',
      label: 'Community',
      meta: {
        title: 'Ein MCP-Ergebnis besprechen',
        description:
          'Teile ein kleines Beispiel, das eine andere Lesegruppe ohne Zugriff auf ein privates Transkript nachstellen kann.',
      },
    },
    {
      slug: 'maintainers',
      label: 'Maintainer',
      meta: {
        title: 'Einen MCP-Server dokumentieren',
        description:
          'Erkläre Einrichtung, Zugriffsstufen und Lizenzen anhand eines reproduzierbaren Beispiels, das neue Nutzer lokal ausprobieren können.',
      },
    },
  ],
  strings,
} satisfies MiniSite<McpStrings>;
