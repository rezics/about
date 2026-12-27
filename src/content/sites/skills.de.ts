import type { MiniSite } from '../schema';
import type { SkillsStrings } from './skills';

const skills = {
  id: 'skills',
  base: '/skills/',
  name: 'Agenten-Skills',
  theme: { kind: 'skills' },
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: {
        title: 'Wähle einen Skill für deinen REZICS-Agenten',
        description:
          'Folge drei REZICS-Skills vom Chat-Export bis zur privaten Notiz. Prüfe die ursprünglichen Belege und entscheide, wann ein Assistent anhalten soll.',
      },
    },
    {
      slug: 'directory',
      label: 'Leitfäden',
      meta: {
        title: 'Eine REZICS-Agentenanleitung finden',
        description:
          'Wähle eine REZICS-Anleitung für deine Aufgabe und prüfe, welche Werkzeuge dein Host anbietet.',
      },
    },
    {
      slug: 'versions',
      label: 'Dateien',
      meta: {
        title: 'Eine Skill-Datei lesen und Fassungen vergleichen',
        description:
          'Prüfe eine beispielhafte SKILL.md und die zugehörigen Dateien. Vergleiche zwei Fassungen der Anweisungen zur Zuordnung von Antworten.',
      },
    },
    {
      slug: 'evidence',
      label: 'Belege',
      meta: {
        title: 'Antwort eines Agenten prüfen',
        description:
          'Prüfe, ob ein Assistent ein unbekanntes Modell offengelassen hat. Lies einen kurzen Test mit erwartetem Ergebnis und Grenzen.',
      },
    },
    {
      slug: 'use',
      label: 'Skill nutzen',
      meta: {
        title: 'Den REZICS-Skill Conversations nutzen',
        description:
          'Lies eine lokale Anleitung, wähle einen Austausch und entwirf eine Notiz mit einem genauen Verweis auf eine veröffentlichte Antwort.',
      },
    },
    {
      slug: 'publish',
      label: 'Skill schreiben',
      meta: {
        title: 'Einen Skill für eine Lesegruppe schreiben',
        description:
          'Beschreibe die Aufgabe, liste die benötigten Werkzeuge auf, ergänze ein Beispiel und prüfe, was bei fehlender Quelle geschieht.',
      },
    },
  ],
  strings: {
    ui: {
      nextPage: 'Nächste Seite',
      nextSite: 'Nächste Website',
    },
    landing: {
      hero: {
        eyebrow: 'Agenten-Skills',
        headline: ['Mach aus einer Antwort', 'eine Notiz mit Quellenangabe.'],
        lede: 'Ein Skill gibt einem Assistenten Anweisungen für eine Aufgabe. Folge drei REZICS-Anleitungen vom Chat-Export zum privaten Entwurf. Diese Werkzeuge sind in Entwicklung.',
        pic: {
          src: 'fold',
          alt: 'Ein halb gefaltetes limettengrünes Blatt liegt über versetzt gestapelten cremeweißen, hellgrünen und hellblauen Blättern, deren Kanten sichtbar bleiben.',
        },
      },
      layers: {
        eyebrow: 'Beispiel verfolgen',
        headline: ['Eine Antwort,', 'drei Anleitungen'],
        lead: 'Ein Leser fragt, wie weit eine Wand entfernt ist. Ein Assistent schlägt vor, die Zeit bis zum Echo eines Klatschens zu messen. Die Gruppe hat diesen Austausch mit Erlaubnis veröffentlicht. Ein Mitglied möchte eine Antwort zitieren.',
        rows: [
          {
            title: 'Conversations',
            body: 'Finde die Antwort, die empfiehlt, die Strecke für Hin- und Rückweg zu halbieren. Gleiche Prompt und Wortlaut mit der gewählten Veröffentlichung ab.',
          },
          {
            title: 'Subjects und Wiki',
            body: 'Der Export nennt nur die App. Behalte diese Bezeichnung bei und lass das Modell unbekannt. Dieselbe App kann mehrere Modelle nutzen.',
          },
          {
            title: 'Knowledge',
            body: 'Entwirf eine Notiz, die erklärt, warum die Strecke halbiert wird. Zitiere die öffentliche Conversation, die Fassung und die Nachricht. Zeige dem Autor die Notiz vor dem Speichern.',
          },
        ],
      },
      files: {
        eyebrow: 'SKILL.md',
        headline: ['Lies die Anweisungen', 'vor der Werkzeugwahl.'],
        body: 'Beginne mit Namen und Beschreibung der Anleitung. Prüfe die Schritte, die geforderten Belege und den Punkt, an dem der Assistent anhalten soll. Vergleiche dann die genannten Werkzeuge mit dem Angebot deines Hosts.',
        link: 'Beispiel-Skill öffnen',
        pic: {
          src: 'folder',
          alt: 'Ein limettengrünes Blatt ist zu einem Ordner gefaltet. Unter dem aufgeklappten Deckel liegen cremeweiße, hellgrüne, hellblaue und senfgelbe Blätter mit sichtbaren Kanten.',
        },
      },
      statement: {
        text: 'Die Antwort ist öffentlich.',
        muted:
          'Die Notiz, die sie zitiert, kann privat bleiben.',
      },
      pages: {
        eyebrow: 'Agentenanleitungen',
        headline: ['Wähle eine Anleitung', 'oder schreib deine eigene'],
        tiles: [
          { slug: 'directory', line: 'REZICS-Anleitungen nach Aufgabe finden' },
          { slug: 'versions', line: 'Eine Beispiel-SKILL.md lesen' },
          { slug: 'evidence', line: 'Eine unsichere Zuordnung testen' },
          { slug: 'use', line: 'Die lokale Anleitung ausprobieren' },
          { slug: 'publish', line: 'Anderen klare Schritte geben' },
        ],
      },
      neighbours: {
        eyebrow: 'Verwandte Werkzeuge',
        headline: ['Eine Anleitung erklärt die Aufgabe.', 'Der Host regelt den Zugriff.'],
        lead: 'Die Methode funktioniert auch außerhalb von Chats. Leser können vor dem Zitieren eine Buchausgabe, Spielausgabe oder Programmversion bestimmen. Prüfe, was das gewählte Werkzeug tatsächlich lesen kann.',
        tiles: [
          { to: 'software', line: 'Versionen vergleichen' },
          { to: 'mcp', line: 'Werkzeugliste des Hosts prüfen' },
          { to: 'books', line: 'Eine Ausgabe bestimmen' },
          { to: 'visual-novels', line: 'Einen Patch vom Spiel unterscheiden' },
        ],
      },
      closing: {
        title: 'Beginne mit der Quelle, die du prüfen kannst.',
        body: 'Gib deinem Assistenten eine Aufgabe und entscheide, welche Ergebnisse dein Gerät verlassen dürfen.',
      },
    },
    directory: {
      head: {
        headline: ['Wähle die Anleitung,', 'die zur Aufgabe passt.'],
        lede: 'Jede Anleitung im REZICS-Checkout führt dich durch eine Aufgabe. Du kannst sie auch lesen, wenn ein genanntes Werkzeug in deiner Sitzung fehlt.',
      },
      specimens: {
        eyebrow: 'Identität',
        headline: ['Beginne mit der Frage,', 'die du beantworten möchtest'],
        lead: 'Zwei Anleitungen können beim selben Transkript helfen. Wähle die erste für den genauen Wortlaut und die zweite, um zu prüfen, wer oder was ihn erzeugt hat.',
        rows: [
          { title: 'rezics-conversations', body: 'Importiere einen ausgewählten Austausch, prüfe einen Zweig und erstelle einen Auszug. Behalte den Prompt bei, der zur Antwort führte.' },
          { title: 'rezics-subjects', body: 'Vergleiche Namen und Identitäten mit dem Katalog. Prüfe eine Version oder schlage mit Erlaubnis eine belegte Wiki-Angabe vor.' },
        ],
      },
      filters: {
        eyebrow: 'Weitere Anleitungen',
        headline: ['Finde die nächste Aufgabe', 'im Skill-Index'],
        lead: 'Die Webdateien des Repositorys enthalten /agents/index.json. Jeder Eintrag nennt Thema, Skill-Name, Beschreibung und Link zu den Anweisungen.',
        rows: [
          { title: 'rezics-api', body: 'Finde verfügbare Werkzeuge und prüfe eine Kernel-Operation für diesen Nutzer.' },
          { title: 'rezics-knowledge', body: 'Entwirf eine private Notiz mit Quellenangaben. Prüfe vor der Veröffentlichung eine bestimmte Fassung separat.' },
          { title: 'rezics-library', body: 'Wähle die Bibliothek ausdrücklich aus, um deine Lesestelle zu finden. Für den Export privater Daten musst du den empfangenden Host gesondert autorisieren.' },
          { title: 'rezics-feeds', body: 'Sieh dir Ranglistenregeln in der Vorschau an oder arbeite mit den freigegebenen Feed-Einstellungen eines Lesers.' },
          { title: 'rezics-publishing', body: 'Prüfe eine Veröffentlichungsberechtigung und verfasse als vorgesehener Autor eine freigegebene Diskussion oder Antwort.' },
          { title: 'rezics-benchmarks', body: 'Prüfe, welche Methoden, Ziele und Belege einen Vergleich stützen. Der Zugriff auf Bewertungswerkzeuge variiert.' },
          { title: 'rezics-openings', body: 'Finde einen Veranstaltungsort oder prüfe eine Terminanfrage. Openings braucht eine eigene Freigabe und ist in der ersten Version noch nicht enthalten.' },
        ],
      },
      statement: {
        text: 'Der Index erklärt, was ein Skill abdeckt.',
        muted: 'Die Werkzeugliste zeigt dir, was hier möglich ist.',
      },
      lists: {
        eyebrow: 'Lesereihenfolge',
        headline: ['Nutze mehrere Anleitungen, wenn die Belege es erfordern.'],
        body: 'Beginne bei einer Antwort zu einem Roman mit Conversations. Bestimme mit Subjects die Ausgabe. Lies Knowledge erst, wenn du eine Notiz mit Quellenangabe vorbereiten möchtest.',
        pic: {
          src: 'bundle',
          alt: 'Fünf unterschiedlich große limettengrüne, cremeweiße, hellblaue und senfgelbe Blätter sind gestapelt und mit einem limettengrünen Streifen gebündelt.',
        },
      },
      views: {
        eyebrow: 'Lokaler Zugriff',
        headline: ['Lies dieselbe Anleitung', 'an drei Orten'],
        lead: 'Nutze einen vertrauenswürdigen Checkout mit installiertem Bun-Workspace. Der Beispielhost liest dieselben lokalen Markdown-Dateien wie die Befehlszeile.',
        rows: [
          { title: 'Repository', body: 'Öffne apps/web/public/agents/skills/rezics-conversations/SKILL.md in einem Texteditor.' },
          { title: 'Terminal', body: 'Übergib im Stammverzeichnis des Checkouts {"topic":"conversations"} über die Standardeingabe an bun examples/agents/cli.ts rezics_guide.' },
          { title: 'MCP-Client', body: 'Wähle rezics://skills/conversations aus der Ressourcenliste. Bei einem Client mit reinen Werkzeugaufrufen rufe rezics_guide mit dem Thema conversations auf.' },
        ],
      },
      end: {
        next: 'Lies die Datei hinter einer Anleitung.',
        closing: 'Prüfe, welche Werkzeuge der Host anbietet.',
      },
    },
    versions: {
      head: {
        headline: ['Öffne die Datei', 'hinter der Beschreibung.'],
        lede: 'Im REZICS-Repository hat jede Anleitung eine SKILL.md mit Namen, Beschreibung und Anweisungen. Eine Anleitung eines anderen Autors kann auch Begleitdateien enthalten.',
      },
      frontmatter: {
        eyebrow: 'Beispiel für SKILL.md',
        headline: ['Lies den Einstieg', 'vor den Schritten'],
        lead: 'Betrachte reply-check, einen fiktiven Skill für eine Lesegruppe. Die ersten beiden Felder erklären seine Aufgabe. Die übrigen Beispiele zeigen, was du bei weiteren Angaben des Autors prüfen solltest.',
        rows: [
          {
            key: 'name',
            value: 'reply-check',
            body: 'Nutze beim Vergleich zweier Kopien dieses Beispiels den genauen Namen.',
          },
          {
            key: 'description',
            value: 'Vergleiche die Modellbezeichnung jeder Antwort mit ihrer Quelle. Lass unsichere Identitäten offen.',
            body: 'Prüfe vor der Nutzung die Aufgabe und den Haltepunkt der Anleitung.',
          },
          {
            key: 'license',
            value: 'Siehe LICENSE',
            body: 'Lies die verlinkten Bedingungen und prüfe, für welche Dateien sie gelten. Dieses Beispiel erteilt keine zusätzlichen Berechtigungen.',
          },
          {
            key: 'compatibility',
            value: 'Erfordert einen Chat-Export mit Sprecherkennzeichnungen',
            body: 'Eine genannte Anforderung kann bei der Wahl der Eingabe helfen. Teste das Ergebnis zuerst mit einem unbedenklichen Beispiel.',
          },
          {
            key: 'allowed-tools',
            value: 'read-file',
            body: 'Ein Werkzeugname in einem Dokument kann keinen Zugriff auf dem Host aktivieren. Prüfe das tatsächliche Angebot des Hosts.',
          },
          { key: 'Weitere Felder', body: 'Schlage unbekannte Felder in den Anweisungen des Autors nach, bevor du dich darauf verlässt.' },
        ],
      },
      files: {
        eyebrow: 'Ordnerinhalt',
        headline: ['Prüfe jede Datei, die du nutzen würdest'],
        lead: 'Dieses Beispiel enthält optionales Begleitmaterial. Eine REZICS-Anleitung kann allein aus den Anweisungen bestehen.',
        rows: [
          { title: 'Anleitung', path: 'SKILL.md', body: 'Lies nach, was zu prüfen und zurückzugeben ist und wann du vor dem Fortfahren nachfragen sollst.' },
          {
            title: 'Skripte',
            path: 'scripts/',
            mark: 'Ausführbar',
            body: 'Lies jedes Hilfsprogramm, bevor du über seine Notwendigkeit entscheidest. Zur Prüfung einer Anleitung brauchst du keine Skripte auszuführen.',
          },
          { title: 'Referenzen', path: 'references/', body: 'Gleiche verlinkte Schemas oder Beispiele mit deinem Ausgangsformat ab.' },
          { title: 'Materialien', path: 'assets/', body: 'Ein Beispieltranskript kann erwartete Eingaben zeigen. Lass echte Gespräche aus geteilten Beispielen heraus.' },
          { title: 'Weitere', body: 'Suche nach einer Lizenz, Änderungshinweisen und Daten, die der Autor mit der Anleitung weitergeben möchte.' },
          { title: 'Fehlende Verweise', mark: 'Fehlt', body: 'Hängen die Anweisungen von einer fehlenden Datei ab, halte bei diesem Schritt an und erkläre, was du nicht prüfen konntest.' },
        ],
      },
      history: {
        eyebrow: 'Versionsstände',
        headline: ['Vergleiche die Anweisungen Zeile für Zeile'],
        body: [
          'Ein Skill kann unter demselben Namen zu anderen Schlüssen kommen. Halte den Stand der Anleitung bei deinen Notizen fest.',
          'In diesem Beispiel ändert der Autor den Umgang des Assistenten mit einer App-Bezeichnung. Teste beide Fassungen mit derselben kleinen Eingabe, bevor du eine wählst.',
        ],
        pic: {
          src: 'fan',
          alt: 'Fünf Blätter fächern von einer Ecke auf. Das vordere ist limettengrün, die folgenden werden immer heller und das letzte ist cremeweiß.',
        },
      },
      historyExample: {
        eyebrow: 'Beispielfassungen',
        headline: ['Eine Änderung', 'an einer Stoppregel'],
        lead: 'Diese Fassungen von reply-check sind fiktiv.',
        rows: [
          { title: '1.1', body: 'Übernimm die App-Bezeichnung unverändert. Lass die Modellversion unbekannt, sofern die Quelle sie nicht nennt.' },
          { title: '1.0', body: 'Übernimm nur eine ausdrückliche Modellbezeichnung. Die Anweisungen lassen den Umgang mit App-Namen offen.' },
        ],
      },
      packages: {
        eyebrow: 'Abhängigkeiten',
        headline: ['Prüfe die Werkzeuge,', 'die die Anleitung voraussetzt'],
        rows: [
          {
            title: 'Erforderliche Werkzeuge',
            body: 'Für eine lokale Prüfung brauchst du den bereitgestellten Text. Eine Katalogabfrage braucht eine Verbindung und einen Host mit dem passenden Lesezugriff.',
          },
          { title: 'Optionale Werkzeuge', body: 'Eine Exporthilfe kann die Aufbewahrung des Ergebnisses erleichtern. Prüfe, ob die ursprünglichen Anweisungen auch ohne sie funktionieren.' },
          { title: 'Nicht verfügbare Werkzeuge', body: 'Melde eine unvollständige Prüfung. Eine nicht unterstützte Operation rechtfertigt keine erfundene Identität.' },
        ],
      },
      statement: {
        text: 'Halte den Stand der Anleitung',
        muted:
          'beim geprüften Ergebnis fest.',
      },
      end: {
        next: 'Teste einen Fall mit fehlenden Belegen.',
        closing: 'Lies die Zugriffsanforderungen des Hosts.',
      },
    },
    evidence: {
      head: {
        headline: ['Teste eine Antwort', 'mit fehlender Zuordnung.'],
        lede: 'Eine Anleitung fordert den Assistenten auf, ein Modell zu bestimmen. Sieh, was geschieht, wenn das Transkript nur die Anwendung nennt.',
      },
      declaration: {
        eyebrow: 'Beispieleingabe',
        headline: ['Gib dem Assistenten', 'zwei unterschiedliche Bezeichnungen'],
        lead: 'Dieses erfundene Transkript nennt für die erste Antwort eine Version und für die zweite einen App-Namen. Vergleiche die Belege für jede Zuordnung.',
        code: 'Reply A\n  model: Finch 2.1\nReply B\n  app: Reading Desk',
        codeLabel: 'Zwei fiktive Antworten mit unterschiedlichen Quellenbezeichnungen',
        caption: 'Die Bezeichnungen dienen der Veranschaulichung. Keine verweist auf einen bestätigten REZICS-Eintrag.',
      },
      record: {
        eyebrow: 'Beispielrezension',
        headline: ['Ein hilfreiches Ergebnis', 'lässt eine Lücke offen'],
        lead: 'Dieses Beispiel nutzt die fiktive Anleitung reply-check. Es zeigt, was du beim Wiederholen der Aufgabe prüfen solltest.',
        rows: [
          { title: 'Aufgabe', body: 'Behalte die ursprüngliche Bezeichnung jeder Antwort bei und unterscheide Anwendung und Modell.' },
          { title: 'Assistent', body: 'Ein beispielhaftes lokales Leseprogramm ohne Katalogverbindung.' },
          { title: 'Clientversion', body: 'Die Gruppe nutzt für beide Antworten denselben fiktiven Client in Version 3.2.' },
          { title: 'Stand der Anleitung', body: 'reply-check 1.1 weist ausdrücklich an, unbekannte Identitäten offenzulassen.' },
          { title: 'Sprache', body: 'Beispiel und Anweisungen sind auf Englisch.' },
          { title: 'Eingabe', body: 'Zwei Antwortbezeichnungen ohne Anbieterlinks oder öffentliche IDs.' },
          { title: 'Methode', body: 'Prüfe die Bezeichnungen einzeln und vergleiche die Antwort mit dem bereitgestellten Text.' },
          { title: 'Erwartetes Ergebnis', body: 'A nennt Finch 2.1. B nennt Reading Desk. Das Modell hinter B ist unbekannt und keine Antwort hat eine bestätigte Katalog-ID.' },
        ],
      },
      rules: {
        eyebrow: 'Einordnung',
        headline: ['Prüfe den Schluss anhand der Eingabe'],
        rows: [
          { title: 'Original lesen', body: 'Eine Modellbezeichnung liefert einen Anhaltspunkt. Prüfe Anbieter und Version, bevor du eine öffentliche Identität zuordnest.' },
          {
            title: 'Unterscheidung bewahren',
            body: 'Eine App kann mehrere Modelle nutzen. Das Modell von A auf B zu übertragen, ergäbe eine falsche Zuordnung.',
          },
          { title: 'Fehlende Belege melden', body: 'Nenne genau das fehlende Feld und erkläre, was bei der Zuordnung der Antwort helfen würde.' },
          {
            title: 'Zugriff prüfen',
            body: 'Ein rein lokales Leseprogramm kann keinen aktuellen Katalogeintrag bestätigen. Auch ein verbundener Abruf hängt von den verfügbaren Belegen ab.',
          },
          { title: 'Nach einer Änderung wiederholen', body: 'Überarbeitet der Autor die Anleitung, wiederhole dieselbe Eingabe und prüfe zuerst die ungeklärte Antwort.' },
        ],
      },
      opinions: {
        eyebrow: 'Rückmeldung',
        headline: ['Gib dem Autor', 'einen reproduzierbaren Fall'],
        rows: [
          {
            title: 'Ergebnis beschreiben',
            body: 'Nenne den Stand der Anleitung, den Assistenten und die Aufgabe. Sag, ob die Ausgabe beide Bezeichnungen beibehalten hat.',
          },
          {
            title: 'Kleines Beispiel teilen',
            body: 'Nutze in einer öffentlichen Diskussion fiktive Bezeichnungen. Behalte den ursprünglichen privaten Austausch auf deinem Gerät.',
          },
        ],
      },
      statement: {
        text: 'Die zweite Antwort nennt eine App.',
        muted:
          'Ihr Modell bleibt unbekannt.',
      },
      end: {
        next: 'Probiere dieselbe Prüfung mit deinem eigenen Austausch aus.',
        closing: 'Wähle eine Aufgabe, die zu den Belegen passt.',
      },
    },
    use: {
      head: {
        headline: ['Probiere einen Skill', 'an einem Austausch aus.'],
        lede: 'Beginne mit einem kurzen Beispiel, das du teilen darfst. Bitte den Assistenten, eine Antwort zu prüfen und seine Ergebnisse vor dem Speichern oder Veröffentlichen zu zeigen.',
      },
      steps: {
        eyebrow: 'Lokale Prüfung',
        headline: ['Verfolge die Antwort', 'bis zu ihrer Quelle'],
        rows: [
          { title: 'Werkzeuge auflisten', body: 'Nutze rezics_capabilities, um die Anleitungsthemen und tatsächlichen Zugriffsstufen dieser Sitzung zu sehen.' },
          { title: 'Anweisungen öffnen', body: 'Fordere rezics_guide mit dem Thema conversations an. Lies, wie die Anleitung mit Zweigen, privaten Texten und Modellbezeichnungen umgeht.' },
          { title: 'Einen Austausch wählen', body: 'Wähle das benötigte Gespräch, bevor du einem Assistenten Text übergibst. Entferne private Details, bevor du ein entferntes Modell nutzt.' },
          {
            title: 'Import prüfen',
            body: 'Nutze conversation_import lokal. Vergleiche Sprecher, Nachrichtenreihenfolge und Warnungen mit dem Original.',
          },
          {
            title: 'Mitwirkung prüfen',
            body: 'Nennt der Export eine Version und kann der Host eine Verbindung herstellen, vergleiche sie mit den Belegen des Anbieters. Lass die Zuordnung bei mehreren Treffern offen.',
          },
          { title: 'Notiz vorbereiten', body: 'Nutze bei einer veröffentlichten Antwort die öffentliche Conversation-ID, den Veröffentlichungsstand und die Nachrichten-ID. Bitte um eine Vorschau, bevor du über das Speichern der Notiz entscheidest.' },
        ],
      },
      agent: {
        eyebrow: 'Lokaler Host',
        headline: ['Lies die Anleitung', 'ohne Konto'],
        paragraphs: [
          'Ein kompatibler MCP-Client kann die Anleitung als Ressource lesen. Führe für eine Terminalprüfung das lokale Beispiel in einem vertrauenswürdigen Checkout mit installierten Abhängigkeiten aus.',
          'Nutze für ein privates Notizbuch eine eigene Kontoverbindung. Die Hosteinstellung draft erlaubt private Änderungen. Ein öffentlicher Beitrag erfordert weiteren Zugriff und ausdrückliche Erlaubnis.',
        ],
        link: 'Lokale MCP-Einrichtung ansehen',
      },
      later: {
        eyebrow: 'Nach einer Überarbeitung',
        headline: ['Halte das Ergebnis', 'leicht überprüfbar'],
        rows: [
          { title: 'Quelle', body: 'Notiere, welche Anleitung und Hostversion du genutzt hast.' },
          { title: 'Änderungen', body: 'Prüfe, ob die neuen Anweisungen eine andere Eingabe oder weitergehende Berechtigungen verlangen.' },
          { title: 'Wiederholen', body: 'Teste das ursprüngliche Beispiel, bevor du einer neueren Anleitung Zugriff auf deine eigene Arbeit gibst.' },
          { title: 'Rezension', body: 'Prüfe, ob der Verweis genau die öffentliche Antwort öffnet. Ist sie nicht verfügbar, erkläre die Lücke.' },
          {
            title: 'Melden',
            body: 'Teile bei Abweichungen ein minimales Beispiel. Lass private Notizen und Zugangsdaten weg.',
          },
        ],
      },
      end: {
        next: 'Schreib eine Anleitung, die andere testen können.',
        closing: 'Beginne mit einem lokalen Lesezugriff.',
      },
    },
    publish: {
      head: {
        headline: ['Skill schreiben', 'für eine Lesegruppe.'],
        lede: 'Ein Redakteur möchte prüfen, welcher Assistent welche Antwort in einem geteilten Transkript erzeugt hat. Gib der Gruppe eine Anleitung, die sie prüfen und mit erfundenen Bezeichnungen ausprobieren kann.',
      },
      import: {
        eyebrow: 'Erster Entwurf',
        headline: ['Beginne mit einer Datei,', 'die Leser öffnen können.'],
        body: 'Notiere Aufgabe, Eingabe und erwartete Antwort in SKILL.md. Teile den geprüften Ordner über dein eigenes Projekt. Diese Schritte beschreiben das Erstellen einer Anleitung für einen kompatiblen Host.',
        pic: {
          src: 'slit',
          alt: 'Ein Schlitz geht durch die Mitte eines limettengrünen Blatts. Ein cremeweißer Streifen läuft von oben hindurch und tritt unten wieder aus. Darunter ist ein Stück senfgelbes Papier zu sehen.',
        },
      },
      steps: {
        eyebrow: 'Schreibanleitung',
        headline: ['Gib dem Assistenten', 'einen klaren Haltepunkt'],
        rows: [
          { title: 'Aufgabe benennen', body: 'Nutze einen kurzen Namen wie reply-check. Erkläre, wann der Skill zum Einsatz kommen und was er zurückgeben soll.' },
          { title: 'Kleine Eingabe wählen', body: 'Bitte um einen Austausch. Nimm genug vom Prompt auf, damit die Antwort verständlich ist.' },
          { title: 'Belege erklären', body: 'Unterscheide App-Bezeichnungen, Modellnamen und Versionskennungen. Gib ein Beispiel, bei dem ein Name allein nicht reicht.' },
          { title: 'Werkzeuge nach Zweck auflisten', body: 'Erkläre, was lokal lesbar ist und wann eine Katalogabfrage helfen würde.' },
          {
            title: 'Grenze setzen',
            body: 'Bitte den Assistenten, seine Ergebnisse zu zeigen. Speichern, Veröffentlichen und Löschen brauchen jeweils eine eigene Entscheidung.',
          },
          { title: 'Anweisungen testen', body: 'Probiere eine Antwort mit ausdrücklicher Modellangabe und eine nur mit App-Namen aus. Prüfe, ob die zweite offenbleibt.' },
        ],
      },
      limits: {
        eyebrow: 'Vor dem Teilen',
        headline: ['Ordner prüfen'],
        rows: [
          { title: 'Anweisungen', body: 'Prüfe, ob Leser der Anleitung folgen können, ohne dein ursprüngliches Gespräch zu sehen.' },
          { title: 'Beispiele', body: 'Nutze fiktiven Text oder Material, das du teilen darfst.' },
          { title: 'Verweise', body: 'Öffne die Dateien, auf denen die Anleitung beruht, und prüfe, ob die genannten Abschnitte noch existieren.' },
          { title: 'Werkzeuge', body: 'Prüfe, ob die Anleitung mit fehlenden Werkzeugen umgeht, ohne Leser zum Einfügen von Zugangsdaten aufzufordern.' },
          { title: 'Version', body: 'Nenne die geprüfte Fassung. Vermerke kurz, wenn neuere Anweisungen das Ergebnis ändern würden.' },
        ],
        after: 'Wer den Ordner erhält, sollte den Skill prüfen und über seine Nutzung entscheiden können.',
      },
      statement: {
        text: 'Gib Lesern einen Grund, den Skill zu wählen.',
        muted:
          'Nenne das zu erwartende Ergebnis.',
        note: 'Vergleiche zwei Beschreibungen desselben Beispiels.',
        rows: [
          {
            title: 'Konkret',
            body: 'Prüfe die ursprüngliche Modellbezeichnung jeder Antwort und melde fehlende Belege.',
          },
          { title: 'Zu allgemein', body: 'Mit Chat-Transkripten arbeiten.' },
        ],
      },
      credits: {
        eyebrow: 'Pflege',
        headline: ['Halte die Änderungen fest'],
        rows: [
          { title: 'Autor', body: 'Nenne den Autor und die Person, die die Beispieldateien betreut.' },
          { title: 'Bedingungen', body: 'Füge die Bedingungen für die Anleitung und ihre Beispiele bei.' },
          { title: 'Beiträge', body: 'Erkläre, wo Leser eine Korrektur vorschlagen können und wie du sie prüfst.' },
          {
            title: 'Entwürfe des Assistenten',
            body: 'Gleiche vorgeschlagene Schritte mit den tatsächlichen Werkzeugen und der Hostkonfiguration ab.',
          },
          { title: 'Versionsstände', body: 'Bewahre eine Kopie der getesteten Anweisungen auf, damit andere ein früheres Ergebnis reproduzieren können.' },
        ],
      },
      end: {
        next: 'Prüfe die API eines verbundenen Werkzeugs.',
        nextLine: 'Eine Operation und Version prüfen',
        closing: 'Mach die erste Prüfung leicht wiederholbar.',
      },
    },
  },
} satisfies MiniSite<SkillsStrings>;

export default skills;
