import type { MiniSite } from '../schema';
import type { SoftwareStrings } from './software';

const site = {
  id: 'software',
  base: '/software/',
  name: 'Software',
  theme: { kind: 'software' },
  next: 'visual-novels',
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: {
        title: 'Softwareversionen vergleichen',
        description:
          'Prüfe eine Version für deine Geräte, lies die Belege zu einer Funktion und unterscheide eine Anwendung vom Exemplar auf deinem Computer.',
      },
    },
    {
      slug: 'catalogue',
      label: 'Ausgaben',
      meta: {
        title: 'Die richtige Softwareversion wählen',
        description:
          'Vergleiche Versionshinweise, Daten und Plattformen für fünf fiktive Versionen eines Editors. Erfahre, welche Angaben zur Anwendung gehören.',
      },
    },
    {
      slug: 'compatibility',
      label: 'Kompatibilität',
      meta: {
        title: 'Kompatibilität auf deinem Gerät prüfen',
        description:
          'Sieh an einem Beispiel, warum ein erfolgreicher Betatest die stabile Version ungeprüft lassen kann.',
      },
    },
    {
      slug: 'reviews',
      label: 'Bewertungen',
      meta: {
        title: 'Eine Rezension mit Angabe der Softwareversion schreiben',
        description:
          'Beschreibe eine Veröffentlichungsaufgabe, die getestete Version, ihre Umgebung und den Teil, den andere nachvollziehen können.',
      },
    },
    {
      slug: 'updates',
      label: 'Änderungen',
      meta: {
        title: 'Vor dem Update die Versionshinweise lesen',
        description:
          'Verfolge die Änderungen zwischen einem installierten Editor und dem geplanten Upgrade. Prüfe vor dem Wechsel, ob ein Plugin fehlt.',
      },
    },
    {
      slug: 'publishing',
      label: 'Pakete',
      meta: {
        title: 'Ein Paketupdate planen',
        description:
          'Prüfe Abhängigkeiten und Lizenzbelege, sichere die Auswahl in einem Projektstand und vergleiche die nächste Version.',
      },
    },
    {
      slug: 'connections',
      label: 'Verbindungen',
      meta: {
        title: 'Softwareabhängigkeiten verfolgen',
        description:
          'Verfolge ein Übersetzungspaket bis zur benötigten Version und unterscheide mitgelieferte Inhalte, erforderliche Software und optionale Werkzeuge.',
      },
    },
  ],
  strings: {
    common: { nextPage: 'Nächste Seite', nextSite: 'Nächste Website', sample: 'Proofroom ist fiktiv. Wähle jedes System aus, um dieselben drei Versionen zu vergleichen. Die Daten zeigen, wann eine Testperson ein Beispielkapitel geöffnet hat.', go: 'Versionen vergleichen' },
    pictures: {
      hero: { name: 'hero', alt: 'Dunkeltürkise Blätter liegen versetzt wie ein Fächer übereinander. Das oberste ist hellblau.' },
      versions: { name: 'versions', alt: 'Drei dunkel-türkise Papierumschläge liegen nebeneinander, jeweils mit einem graublauen Streifen gebunden.' },
      holes: { name: 'holes', alt: 'In ein dunkel-türkises Blatt sind gleichmäßige runde Löcher gestanzt. Einige Stellen sind geschlossen.' },
      slit: { name: 'slit', alt: 'Ein dunkel-türkises Blatt läuft durch einen Schlitz in graublauem Papier.' },
      tabs: { name: 'tabs', alt: 'Zwei Papierlaschen verbinden ein dunkel-türkises Blatt mit einem senfgelben und einem hellgrünen Blatt.' },
    },
    states: { compatible: 'Kompatibel', incompatible: 'Inkompatibel', unknown: 'Unbekannt', stale: 'Veraltet', unavailable: 'Nicht verfügbar' },
    channels: { stable: 'Stabile Version', beta: 'Beta-Version' },
    sample: {
      program: 'Proofroom',
      releases: [
        { version: '4.1', channel: 'beta', date: '2026-10-06', platforms: 'A · B · C', note: 'Ergänzt eine geteilte Ansicht für den Vergleich einer Übersetzung mit dem Original.' },
        { version: '4.0', channel: 'stable', date: '2026-08-25', platforms: 'A · B · C', note: 'Führt Projektarbeitsbereiche ein und unterstützt das alte Format für Anmerkungsplugins nicht mehr.' },
        { version: '3.2', channel: 'stable', date: '2026-03-17', platforms: 'A · B · C', note: 'Ergänzt eine mobile Ausgabe und verbessert die Suche in langen Kapiteln.' },
        { version: '3.1', channel: 'stable', date: '2025-11-04', platforms: 'A · B' },
        { version: '3.0', channel: 'stable', date: '2025-06-10', platforms: 'A · B' },
      ],
      environments: [
        { name: 'System A · 64 Bit', short: 'A 64' },
        { name: 'System A · 32 Bit', short: 'A 32' },
        { name: 'System B · 64 Bit', short: 'B 64' },
        { name: 'C-System · Mobil', short: 'C Mobil' },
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
        label: 'Software',
        headline: 'Wähle eine Version für dein Projekt.',
        lede: 'Dein Übersetzungsteam braucht einen stabilen Editor für die 64-Bit-Systeme A und B. Nur für eine der drei neuesten Versionen gibt es Testergebnisse für beide. Erkunde einen Softwarevergleich in Entwicklung.',
      },
      pages: {
        label: 'Versionsleitfaden',
        headline: 'Prüfe, was ein Upgrade ändern würde',
        lines: {
          catalogue: 'Anwendung oder bestimmte Version wählen',
          compatibility: 'Datierte Testergebnisse lesen',
          reviews: 'Eine getestete Aufgabe beschreiben',
          updates: 'Änderungen nach 3.2 prüfen',
          publishing: 'Abhängigkeitsplan prüfen',
          connections: 'Ein Paket bis zur benötigten Software verfolgen',
        },
      },
      compatibility: {
        label: 'Kompatibilität',
        headline: 'Ein Test klärt nur einen Teil der Frage',
        lead: 'Von diesen drei Versionen ist nur 3.2 stabil und auf beiden 64-Bit-Systemen erfolgreich getestet. Das Team kann sie weiter nutzen, während jemand 4.0 auf System B prüft. Das Anmerkungsplugin braucht noch einen eigenen Test.',
        link: 'Testprotokolle lesen',
      },
      statement: {
        text: 'Ein fehlendes Ergebnis lässt eine Frage offen.',
        sub: 'Um sie zu beantworten, braucht es einen weiteren Test.',
      },
      program: {
        label: 'Einträge vergleichen',
        headline: 'Belege nebeneinander prüfen',
        items: [
          { title: 'Mit zwei Einträgen beginnen', body: 'Gib unter „Vergleichen“ auf jeder Seite einen Namen, einen öffentlichen Eintragslink oder eine ID ein. Prüfe vor der Auswahl Herausgeber und Version.' },
          { title: 'Passende Ebene wählen', body: 'Vergleiche Anwendungen hinsichtlich Lizenzen und Diensten. Wähle für Versionsnummern, Komponenten und Versionshinweise konkrete Veröffentlichungen.' },
          { title: 'Anforderungen festlegen', body: 'Wähle für ein relevantes Feld „Werte vergleichen“ oder einen bestimmten benötigten Wert. Belasse andere Felder auf „Überspringen“.' },
          { title: 'Quelle lesen', body: 'Wähle „Quellen anzeigen“ und dann „Warum dieser Wert?“. Ein Shopangebot kann die Plattform nennen. Suche die Funktion in der Dokumentation der genauen Version.' },
          { title: 'Frage teilen', body: '„Link kopieren“ bewahrt Reihenfolge, Ansicht und Anforderungen. Bei jedem Besuch werden die aktuellen öffentlichen Einträge geprüft. Kollegen sehen daher vielleicht eine neuere Antwort.' },
          { title: 'Gelesenen Stand sichern', body: 'Exportiere den Text, um die geprüften Werte zu behalten. Ein Quellenlink in der Datei kann sich weiterhin ändern oder wegfallen.' },
        ],
      },
      neighbours: {
        label: 'Verbundene Werkzeuge',
        headline: 'Verfolge eine Abhängigkeit in beide Richtungen',
        lead: 'Beginne mit einer Erweiterung und prüfe das benötigte Programm. Beginne beim Programm, um zu sehen, welche Erweiterungen nach einem Upgrade ausfallen könnten.',
        link: 'Abhängigkeiten verfolgen',
        tiles: [
          { kind: 'games', line: 'Eine Mod einer Spielversion zuordnen' },
          { kind: 'mcp', line: 'Werkzeuge eines Assistenten prüfen' },
          { kind: 'skills', line: 'Aufgabenanleitung lesen' },
          { kind: 'apis', line: 'API-Versionen vergleichen' },
        ],
      },
      closing: 'Übertrage den Vergleich auf dein Projekt.',
    },

    catalogue: {
      hero: {
        headline: 'Wähle eine Version nach ihrem Inhalt.',
        lede: 'Ein Übersetzungsteam braucht sein Anmerkungsplugin und mobilen Zugriff. Eine Versionsnummer allein verrät nicht, ob beides verfügbar ist.',
      },
      releases: {
        label: 'Versionsverlauf',
        headline: 'Fünf Versionen eines Editors',
        lead: 'Der fiktive Editor Proofroom unterstützt Mobilgeräte ab 3.2. Version 4.0 hat einen neueren Arbeitsbereich, unterstützt aber das Pluginformat des Teams nicht mehr. Lies erst eine ganze Zeile, bevor du Angaben kombinierst.',
      },
      list: {
        caption: 'Proofroom ist fiktiv. Die Tabelle zeigt die in den jeweiligen Versionsankündigungen genannten Plattformen.',
        columns: ['Version', 'Kanal', 'Datum', 'Plattformen'],
        points: [
          { title: 'Kanal', body: 'Das Team braucht eine stabile Version. Die Beta 4.1 kann eine Funktion zeigen, die einem stabilen Build noch fehlt.' },
          { title: 'Version', body: 'Das Team nutzte 3.2. Lies die Änderungshinweise ab dieser Version bis heute, einschließlich weggefallener Unterstützung.' },
          { title: 'Plattform', body: 'System A steht in jeder Zeile. Prüfe Prozessorarchitektur und getestete Aufgabe, bevor du einen bestimmten Build wählst.' },
        ],
      },
      statement: {
        text: 'Der Herausgeber nennt eine Plattform.',
        sub: 'Das Team muss sein Plugin noch ausprobieren.',
      },
      identity: {
        label: 'Identität',
        headline: 'Finde heraus, welchen Eintrag du öffnen solltest',
        rows: [
          { title: 'Anwendung', body: 'Beginne bei Proofroom für Projektname, Entwickler und Lizenz. Ein ähnlicher Name in einem anderen Verzeichnis braucht eigene Belege.' },
          {
            title: 'Veröffentlichung',
            body: 'Öffne 3.2, um die erste mobile Ausgabe und ihre verfügbaren Dateien zu prüfen. Ein anderer Build kann andere Komponenten enthalten.',
          },
          { title: 'Eigenes Exemplar', body: 'Halte in der Bibliothek fest, welche Version du hast oder möchtest. Ein gespeicherter Eintrag verrät nichts über die heute installierten Dateien.' },
          { title: 'Installation', body: 'Bei unterstützter Software verwaltet der Launcher die Installation auf diesem Computer. Zwei Arbeitsordner können auf denselben Katalogeintrag verweisen.' },
        ],
      },
      browse: {
        label: 'Anforderungen',
        headline: 'Beide unter „Vergleichen“ prüfen',
        lead: 'Nutze die genauen Versionslinks für 3.2 und 4.0. Wähle „Anforderungen“ und dann die Felder, die die Arbeit des Teams beeinflussen könnten.',
        points: [
          { title: 'Komponenten vergleichen', body: 'Prüfe Komponentenlisten und Versionsbezeichnungen nebeneinander. Bei einem separat vertriebenen Plugin prüfe dessen eigene Anforderungen.' },
          { title: 'Beide Hinweise lesen', body: 'Wähle „Beide Einträge“ für gemeinsame Details und „Unterschiedliche Werte“ für Änderungen. Ein auf einer Seite sichtbares Feld kann im anderen Eintrag fehlen.' },
          { title: 'Entscheidung bestätigen', body: 'Lies die Versionshinweise zu jeder Aussage. Teste das Plugin separat, bevor du die Arbeit des Teams umstellst.' },
        ],
      },
      closing: 'Finde die Belege für die genaue Version.',
    },

    compatibility: {
      hero: {
        headline: 'Prüfe das System, das du tatsächlich nutzt.',
        lede: 'Eine Versionsseite nennt System A. Ein Kollege meldet einen erfolgreichen Start. Prüfe, ob er denselben Build auf demselben Prozessor getestet hat, bevor du dich darauf verlässt.',
      },
      anatomy: {
        label: 'Ein Test',
        headline: 'Beschreibe ein Ergebnis, das andere reproduzieren können',
        lead: 'In diesem Beispiel startet eine Testperson den fiktiven Editor Proofroom und öffnet ein Beispielkapitel auf System A. Alle folgenden Ergebnisse gelten nur für diese Aufgabe.',
        rows: [
          { title: 'Aufgabe', body: 'Öffne das bereitgestellte Kapitel und prüfe, ob der erste Absatz im Editor erscheint.' },
          { title: 'Methode', body: 'Beginne mit einem frischen Profil. Öffne dasselbe Dokument und notiere vor einem erneuten Versuch alle Warnungen.' },
          { title: 'Umgebung', body: 'Notiere Systemversion, Prozessor und relevante Einstellungen. Ein Erfolg mit 64 Bit lässt den 32-Bit-Build ungeprüft.' },
          { title: 'Datei', body: 'Notiere Version und Herkunft des Installationsprogramms. Eine mitgelieferte Prüfsumme ermöglicht anderen den Abgleich der verwendeten Daten.' },
          { title: 'Datum', body: 'Ein Betriebssystemupdate kann das Ergebnis ändern. Nenne neben dem Veröffentlichungsdatum das Testdatum.' },
          { title: 'Grenze', body: 'Die Testperson öffnete das Anmerkungsplugin nie. Teste es separat, bevor du versprichst, dass es funktioniert.' },
        ],
      },
      states: {
        label: 'Testprotokoll',
        headline: 'Achte auf Lücken in der Tabelle',
        lead: 'Beginne mit der Zeile für System B. Für die neueste Version liegt ein erfolgreiches Ergebnis vor. Für die stabile Version daneben fehlt in diesem Beispiel ein Ergebnis.',
        body: {
          compatible: 'Der Editor öffnete das Beispielkapitel in dieser Umgebung am angegebenen Datum.',
          incompatible: 'Die Testperson konnte einen Fehler mit dieser Version und Konfiguration reproduzieren.',
          unknown: 'Für diese Kombination gibt es im Beispiel kein Ergebnis.',
          stale: 'Das System hat sich nach diesem Test geändert. Prüfe es erneut, bevor du dich auf das alte Ergebnis verlässt.',
          unavailable: 'Das Beispiel bietet keinen Build für diese Kombination.',
        },
        caption: 'Proofroom ist fiktiv. Die Daten beziehen sich auf Tests des Beispielkapitels und geben keine Veröffentlichungstermine an.',
        corner: 'Umgebung',
      },
      conditions: {
        label: 'Versionswahl',
        headline: 'Prüfe alle Anforderungen an derselben Version',
        lead: 'Das Team möchte eine stabile Version ab 4.0 mit erfolgreichem Test auf System B mit 64 Bit.',
        example: 'Zwei Kandidaten erreichen die letzte Prüfung.',
        candidates: [
          { title: '4.1 Beta', body: 'Das Kapitel öffnete sich auf System B. Diese Version ist noch eine Beta.' },
          { title: '4.0 stabile Version', body: 'Die Version ist stabil. Ein erfolgreicher Test auf System A beantwortet die Frage für System B nicht.' },
        ],
        result: 'Keiner der Kandidaten erfüllt alle drei Anforderungen. Teste 4.0 auf System B oder bleibe bei 3.2, wenn das Team das Upgrade verschieben kann.',
      },
      statement: {
        text: 'Eine Lücke kann deine Wahl ändern,',
        sub: 'ohne einen Softwarefehler zu belegen.',
        note: 'Bewahre die Belege für die Entscheidung auf. Testet das Team später 4.0, vergleiche das Ergebnis mit den ursprünglichen Anforderungen.',
      },
      closing: 'Vergleiche Versionsangaben und folge ihren Quellen.',
    },

    reviews: {
      hero: {
        headline: 'Besprich die Version, die du genutzt hast.',
        lede: 'Wer für eine lange Übersetzung einen Editor wählt, muss wissen, welche Version dein Manuskript geöffnet hat und ob deine Anmerkungen erhalten blieben.',
      },
      rules: {
        label: 'Ziel',
        headline: 'Platziere die Rezension dort, wo sie hilft',
        facts: [
          { title: 'Die Anwendung', body: 'Besprich den Editor als Ganzes, wenn du das Projekt seit Jahren verfolgst. Nenne die Versionen, die du tatsächlich ausprobiert hast.' },
          { title: 'Eine Version', body: 'Wähle 3.2, wenn du über die mobile Ausgabe berichtest. Eine Bewertung dieser Version kann auch nach Erscheinen von 4.0 noch helfen.' },
          { title: 'Ein Publikum', body: 'Ein Club bewertet ein Werkzeug vielleicht nach den Bedürfnissen seiner Übersetzer. Prüfe Frage und Publikum, bevor du das Ergebnis mit einer breiteren Bewertung vergleichst.' },
        ],
      },
      anatomy: {
        label: 'Beispiel',
        headline: 'Eine hilfreiche Rezension für andere Übersetzer',
        lead: 'Stell dir vor, jemand testet den fiktiven Editor Proofroom mit einem Übungskapitel.',
        points: [
          { title: 'Einrichtung', body: '„Ich habe Proofroom 3.2 auf einem Rechner mit System A und 64 Bit gestartet. Das alte Anmerkungsplugin war aktiviert.“' },
          { title: 'Aufgabe', body: '„Ich habe zwei Absätze kommentiert, das Kapitel geschlossen und wieder geöffnet. Beide Kommentare standen noch an den richtigen Zeilen.“' },
          { title: 'Urteil', body: '„Für unsere Prüfung am Desktop reichte das. Die mobile Ausgabe würde ich vor einer Zugfahrt trotzdem erst ausprobieren.“' },
        ],
      },
      statement: {
        text: 'Das Ergebnis betrifft zwei Kommentare am Desktop.',
        sub: 'Die Frage zur mobilen Nutzung bleibt offen.',
      },
      picks: {
        label: 'Eine Rezension lesen',
        headline: 'Entscheide, ob sie für deine Arbeit gilt',
        rows: [
          { title: 'Welche Ausgabe', body: 'Achte auf die genaue Version, den Kanal und die Plattform.' },
          { title: 'Welche Aufgabe', body: 'Ein erfolgreicher Start verrät nichts über das Speichern von Anmerkungen.' },
          { title: 'Welcher Vergleich', body: 'Eine Rezension von 4.0 beschreibt vielleicht eine Änderung gegenüber 3.2. Prüfe, welchen Teil die Person zweimal getestet hat.' },
          { title: 'Welche Frage', body: 'Eine Bewertung der Bedienbarkeit und eine Zeitmessung beantworten unterschiedliche Fragen.' },
          { title: 'Welche Leser', body: 'Achte, soweit verfügbar, auf die Gruppe und die Anzahl der Bewertungen. Ein verborgener Durchschnitt bedeutet nicht, dass niemand abgestimmt hat.' },
        ],
      },
      closing: 'Wähle eine Version, bevor du die Rezensionen abwägst.',
    },

    updates: {
      hero: {
        headline: 'Lies ab deiner installierten Version weiter.',
        lede: 'Eine neue Version kann im selben Update eine Funktion hinzufügen und eine andere entfernen. Verfolge, was mit dem Anmerkungsplugin deines Teams geschieht.',
      },
      levels: {
        label: 'Upgradeplan',
        headline: '3.2 mit 4.0 vergleichen',
        lead: 'Übe am fiktiven Editor Proofroom. Das Team möchte Projektarbeitsbereiche, ist aber auf ein für 3.2 entwickeltes Plugin angewiesen.',
        rows: [
          { title: 'Installation bestimmen', body: 'Prüfe die in der Anwendung angezeigte Version. Die Shopseite beschreibt vielleicht schon die nächste.' },
          { title: 'Änderung finden', body: 'Lies die Hinweise zu 4.0 zum Pluginformat. Ein neuer Arbeitsbereich klingt nützlich, bis du erfährst, was die Version entfernt.' },
          { title: 'Abhängigkeit prüfen', body: 'Suche die Versionshinweise des Plugins. Finde eine Version, die das neue Format unterstützt und vorhandene Kommentare bewahrt.' },
          { title: 'Test wählen', body: 'Öffne eine Kopie eines Beispielkapitels mit der geplanten Kombination. Prüfe vor dem Umzug des Projekts die Kommentare und ihre Positionen.' },
        ],
      },
      targets: {
        label: 'Belege',
        headline: 'Halte diese Daten auseinander',
        rows: [
          { title: 'Ankündigung', body: 'Ein geplantes Update zeigt dem Team, wann es mit der Prüfung beginnen sollte.' },
          { title: 'Veröffentlichung', body: 'Der Herausgeber nennt die ausgelieferten Inhalte je Plattform.' },
          { title: 'Test', body: 'Ein Teammitglied kann bestätigen, dass ein bestimmtes Plugin auf dem getesteten Rechner geladen wurde.' },
          { title: 'Installation', body: 'Jedes Teammitglied entscheidet selbst, wann es wechselt. Zwei Personen können mit unterschiedlichen Versionen arbeiten.' },
        ],
      },
      changelog: {
        label: 'Änderungsprotokoll',
        headline: 'Lies den Versionsverlauf des Editors',
        lead: 'Beginne bei 3.2 und lies nach oben. Die Hinweise zu 4.0 erklären, warum das Team das Plugin separat prüfen muss.',
        more: 'Die Beta ergänzt die geteilte Ansicht. Eine Rückkehr des Pluginformats wird hier nicht erwähnt.',
        caption: 'Beispielhafte Versionshinweise für den fiktiven Editor Proofroom.',
        start: 'Installierte Version',
      },
      statement: {
        text: 'Die geteilte Ansicht kann warten.',
        sub: 'Das Team muss seine Anmerkungen behalten.',
      },
      closing: 'Prüfe die nächste Version anhand derselben Anforderungen.',
    },

    publishing: {
      hero: {
        headline: 'Plane ein Paketupdate.',
        lede: 'Ein Übersetzungsteam möchte sein Anmerkungsplugin ersetzen. Ein Abhängigkeitsplan kann schon vor Änderungen an einer Installation zeigen, welche Editorversion das neue Paket braucht.',
      },
      record: {
        label: 'Beispielpaket',
        headline: 'Prüfe den vorgeschlagenen Ersatz',
        lead: 'Angenommen, Proofroom 4.0 verlangt ein neues Pluginformat. Ein Entwickler bietet einen Ersatz namens Margins an. Lies die Anforderungen zusammen mit den Dateiangaben des Herausgebers.',
        caption: 'Software, Paket, Dateien und Bedingungen in diesem Beispiel sind fiktiv.',
        fields: [
          { title: 'Paket', body: 'Margins' },
          { title: 'Veröffentlichung', body: '2.1' },
          { title: 'Zweck', body: 'Absatzkommentare in einer Übersetzung ergänzen' },
          { title: 'Anforderung an den Host', body: 'Proofroom 4.0' },
          { title: 'Enthalten', body: 'Anmerkungsbereich und Beispielkapitel' },
          { title: 'Optional', body: 'Ein zweites Wörterbuch' },
          { title: 'Belege des Herausgebers', body: 'Versionshinweise und Dateiliste für 2.1' },
          { title: 'Fehlende Belege', body: 'Eine Prüfsumme für das Wörterbuch' },
          { title: 'Offene Frage', body: 'Kann das Plugin Notizen im alten Format wieder öffnen?' },
        ],
      },
      steps: {
        label: 'Abhängigkeitsplan',
        headline: 'Prüfe die Auswahl vor dem Download',
        steps: [
          { title: 'Paket öffnen', body: 'Sieh dir im Katalog die gewählte Version an. Unterscheide mitgelieferte Inhalte von dem, was du noch beschaffen musst.' },
          { title: 'Abhängigkeiten auflösen', body: 'Vergleiche im „Abhängigkeitsplan“ die verfügbaren Versionen mit deiner Software. Bestätige die installierten Versionen selbst.' },
          { title: 'Extras wählen', body: 'Wähle optionale Komponenten. Lege bei Bedarf eine genaue Version fest. Erlaube Alternativen nur, wenn du Ersatz in Betracht ziehen möchtest.' },
          {
            title: 'Erneut auflösen',
            body: 'Prüfe Konflikte, fehlende Abhängigkeiten und übersprungene Komponenten. „Versionsbindung speichern“ bewahrt die gewählten Paket- und Versions-IDs.',
          },
          { title: 'Projektstand sichern', body: 'Prüfe, sofern verfügbar, „Dateien und Lizenzen“. Lade einen Projektstand herunter, um Auswahl, Dateibelege und Lizenznachweise zusammen aufzubewahren.' },
        ],
        note: 'Die Planungsfunktion ist in Entwicklung. Sie lässt die Installation unverändert. Kostenpflichtiger Vertrieb ist für die erste öffentliche Version nicht vorgesehen.',
      },
      licence: {
        label: 'Dateien und Lizenzen',
        headline: 'Bewahre die Bedingungen bei jeder Komponente auf',
        lead: 'Ein Wörterbuch kann einen eigenen Herausgeber und eigene Bedingungen haben, auch wenn das Plugin darauf verlinkt.',
        points: [
          { title: 'Jede Lizenz lesen', body: 'Prüfe genaue Version, Geltungsbereich und Quelle. Notiere Lücken, bevor du über den Vertrieb des Projekts entscheidest.' },
          { title: 'Mitwirkende prüfen', body: 'Wähle bei einem Projekt mit aufgelösten Abhängigkeiten „Mitwirkende prüfen“. Gleiche jede Nennung mit der Originalquelle ab und übernimm nur geprüfte Angaben.' },
          { title: 'Dateien zusammenhalten', body: 'Speichere die Liste der Mitwirkenden beim zugehörigen Projektstand. Geänderte Bedingungen können auch bei identischen Dateien eine neue Prüfung erfordern.' },
        ],
      },
      lock: {
        label: 'Projektverlauf',
        headline: 'Vergleiche den nächsten Vorschlag',
        lead: 'Öffne das frühere Projekt beim selben Paket oder einer anderen Version davon im selben Katalogkontext.',
        points: [
          { title: 'Früheren Projektstand wählen', body: 'Nutze die ursprüngliche JSON-Datei. Sie bleibt auf deinem Gerät.' },
          { title: 'Lokale Versionen bestätigen', body: 'Der Projektstand hält den benötigten Versionsbereich der Laufzeitumgebung fest. Prüfe, was jetzt tatsächlich auf dem Computer installiert ist.' },
          { title: 'Neue Auswahl auflösen', body: 'Bei einem Konflikt zwischen neuer Laufzeitumgebung und Editor behalte den früheren Eintrag und entscheide, was du ändern möchtest.' },
          { title: 'Geänderte Dateien prüfen', body: 'Vergleiche verfügbare Prüfsummen. Gleiche Dateinamen und Größen allein belegen keine identischen Dateien.' },
        ],
      },
      statement: {
        text: 'Ein gespeicherter Plan hält eine Auswahl fest.',
        sub: 'Auf dem Rechner kann noch der Build von gestern laufen.',
        note: 'Teste das neue Plugin nach Prüfung des Vorschlags an einer Kapitelkopie, bevor du die Installation des Teams änderst.',
      },
      maintenance: {
        label: 'Pflege',
        headline: 'Hinterlasse hilfreiche Belege für das nächste Update',
        rows: [
          { title: 'Versionen', body: 'Veröffentliche getrennte Beschreibungen der Änderungen an Paket und Host.' },
          { title: 'Abhängigkeiten', body: 'Gib an, welche Komponenten zusammen ausgeliefert werden, welche erforderlich und welche optional sind.' },
          { title: 'Dateien', body: 'Nenne die genauen Dateien, ergänze nach Möglichkeit Prüfsummen und gib Spiegelserver an.' },
          { title: 'Mitwirkende', body: 'Halte bei jeder Lizenz Urheber, Version und Quelle fest. Kläre fehlende Angaben vor der Veröffentlichung der Mitwirkenden.' },
        ],
      },
      closing: 'Prüfe den vollständigen Paketplan.',
    },

    connections: {
      hero: {
        headline: 'Verfolge ein Übersetzungspaket bis zu seinem Host.',
        lede: 'Ein Paket mit der Nummer 3.1 kann Spielversion 1.0 erfordern. Finde zuerst die genaue Spielversion, um zu entscheiden, ob es passt.',
      },
      relations: {
        label: 'Anforderungen',
        headline: 'Beginne mit Plattform und Sprache',
        lead: 'Prüfe unter „Ausgaben“ des Spiels, ob eine Übersetzung enthalten ist. Falls keine erscheint, behalte die Plattform bei, zeige alle Sprachen an und prüfe die Pakete deiner Ausgabe.',
        rows: [
          { title: 'Erforderliche Software', body: 'Eine Übersetzung kann eine bestimmte Spielversion und ein Ladeprogramm brauchen. Folge den Paketanforderungen zu beiden.' },
          { title: 'Mitgelieferte Dateien', body: 'Enthält das Paket bereits eine Schriftart, ermittle vor der Weitergabe Urheber und Bedingungen.' },
          { title: 'Optionale Extras', body: 'Ein Wörterbuch kann beim Lesen helfen, ohne zum Spielstart nötig zu sein.' },
          { title: 'Konflikte', body: 'Zwei Patches können dieselbe Datei ersetzen. Prüfe die Belege für diese Kombination und Version.' },
          { title: 'Alternativen', body: 'Eine neuere Spielversion kann die Sprache bereits enthalten. Prüfe den Inhalt, bevor du eine separate Übersetzung hinzufügst.' },
        ],
      },
      kinds: {
        label: 'Über das Spiel hinaus',
        headline: 'Frag, was jedes Werkzeug beiträgt',
        rows: [
          {
            kind: 'games',
            line: 'Passendes Spiel finden',
            body: 'Prüfe Ausgabe, Plattform und enthaltene Sprachen. Ein Patch kann eine eigene Versionsnummer haben.',
          },
          {
            kind: 'mcp',
            line: 'Verfügbare Werkzeuge prüfen',
            body: 'Ein Assistent kann über einen Host einen Katalogeintrag prüfen, wenn der Host dieses Werkzeug bereitstellt.',
          },
          { kind: 'skills', line: 'Aufgabenanleitung lesen', body: 'Anweisungen können erklären, welche Version nachzuschlagen ist und wann du bei fehlenden Belegen anhalten solltest.' },
          { kind: 'apis', line: 'Vertrag prüfen', body: 'Ein Client und die aufgerufene API können unterschiedliche Versionsverläufe haben. Prüfe vor einem Wechsel beide.' },
        ],
      },
      people: {
        label: 'Mitwirkende',
        headline: 'Die Menschen hinter der Übersetzung finden',
        lead: 'Ein Übersetzer kann an mehreren Spielen und einem Roman arbeiten. Folge der Angabe und prüfe die Quelle, bevor du zwei Namen derselben Person zuordnest.',
      },
      statement: {
        text: 'Derselbe Übersetzer kann zwei Werke verbinden.',
        sub: 'Ein Patch gehört weiterhin zu einer bestimmten Version.',
      },
      closing: 'Beginne deine nächste Prüfung mit der genauen Ausgabe.',
    },
  },
} satisfies MiniSite<SoftwareStrings>;

export default site;
