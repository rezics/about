import type { Item, Meta, MiniSite, PartId } from '../schema';
import type { Dim, VnRelease, VnStrings } from './visual-novels';

const meta = (title: string, description: string): Meta => ({ title, description });

const releases: VnRelease[] = [
  { id: 'r1', name: 'Japanisches Original 1.02', values: { language: 'ja', platform: 'pc', region: 'jp', coverage: 'full' }, translator: 'Keine', source: 'Keine', status: 'Offiziell' },
  { id: 'r2', name: 'Chinesische Konsolenausgabe', values: { language: 'zh', platform: 'console', region: 'tw', coverage: 'full' }, translator: 'Verlag', source: 'Japanisches Original', status: 'Offiziell' },
  { id: 'r3', name: 'Fan-Patch 1.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'partial' }, coverageNote: 'Gemeinsame Route und zwei Handlungsrouten', translator: 'Quay Circle', source: 'PC 1.02', status: 'Nicht offiziell' },
  { id: 'r4', name: 'Fan-Patch 2.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'full' }, translator: 'Quay Circle', source: 'PC 1.02', status: 'Nicht offiziell' },
  { id: 'r5', name: 'Englische Demo', values: { language: 'en', platform: 'pc', region: 'any', coverage: 'trial' }, translator: 'Verlag', source: 'Originalversion', status: 'Offiziell' },
  { id: 'r6', name: 'Mobilversion', values: { language: 'ja', platform: 'mobile', region: 'tw', coverage: 'full' }, titleLanguage: 'zh', translator: 'Keine', source: 'Keine', status: 'Offiziell' },
];

const strings = {
  /** Labels shared by several pages of this site. */
  shared: {
    demo: 'Beispieldaten',
    dims: { language: 'Sprache', platform: 'Plattform', region: 'Region', coverage: 'Umfang' } as Record<Dim, string>,
    columns: { name: 'Versionierung', translator: 'Übersetzer', source: 'Grundlage', status: 'Status' },
    options: {
      language: { zh: 'Traditionelles Chinesisch', ja: 'Japanisch', en: 'Englisch' },
      platform: { pc: 'PC', console: 'Konsole', mobile: 'Mobilgerät' },
      region: { jp: 'Japan', tw: 'Taiwan', any: 'Beliebig' },
      coverage: { full: 'Vollständig', partial: 'Teilweise', trial: 'Demo' },
    } as Record<Dim, Record<string, string>>,
    /** Followed by the name of the condition a release fails. */
    fails: 'Fehlt · ',
    titleOnly: 'Nur der Titel ist auf Chinesisch',
    match: 'Passend',
    closed: 'Noch nicht gelesen',
    nextPage: 'Nächste Seite',
    nextSite: 'Nächste Website',
    nextSiteLine: 'Vergleiche die Werkzeuge eines Servers.',
    /** The closing statement on every page of the site. */
    closing: 'Prüfe die Version hinter der Übersetzung.',
    releases,
  },

  images: {
    routes: 'Ein violetter Papierstreifen teilt sich auf warmweißem Papier. Ein blauer Zweig führt nach rechts.',
    window: 'Violette, blaue und rosafarbene Blätter liegen übereinander. Eine Öffnung führt durch jede Schicht.',
    thread: 'Zwei verschieden dunkle violette Blätter sind durch ein Loch verbunden. Sie stehen für eine Übersetzung und ihre Quelle.',
    fold: 'Ein violetter Papierstreifen entfaltet sich Abschnitt für Abschnitt. Das Ende bleibt gefaltet.',
    sites: 'Ein violettes Blatt ist zu zwei getrennten kleinen Formen gefaltet, die eine gemeinsame Basis haben.',
  },

  landing: {
    hero: {
      headline: 'Lies jede Route in deiner Sprache.',
      lede: 'Der erste Patch endet vor dem Schluss der Malerroute. Probiere die fiktiven Ausgaben von The Tide Ledger aus und finde eine, die weiter geht.',
    },
    match: {
      label: 'Spiel und Patch',
      headline: 'Eine Patchnummer gehört zum Patch.',
      body: 'Patch 2.0 von Quay Circle übersetzt alle Routen. Er braucht weiterhin Version 1.02 des ursprünglichen PC-Spiels. Prüfe vor der Wahl die Anforderungen des Patches.',
      queriesLabel: 'Vollständiger Text in traditionellem Chinesisch',
      /** A match: the release's name, then its translator and source. */
      answer: '{name} von {translator}, basierend auf {source}.',
      none: 'Die mobile Ausgabe trägt einen chinesischen Titel. Ihre Dialoge sind auf Japanisch.',
      caption: 'Beispielergebnisse für dieselbe Geschichte auf drei Plattformen.',
    },
    statement: { text: 'Der Name auf der Packung', more: 'kann der einzige Teil in deiner Sprache sein.' },
    parts: {
      label: 'Checkliste für Ausgaben',
      headline: 'Prüfe das Exemplar, das du lesen möchtest.',
      body: 'Der Katalog für Visual Novels ist in Entwicklung. Diese Hinweise helfen, Ausgaben zu unterscheiden.',
      notes: {
        identity: 'Prüfe das Originalwerk hinter dem übersetzten Titel.',
        editions: 'Gleiche Spielversion und Sprachpaket ab.',
        names: 'Vergleiche den Titel auf der Packung mit der Textsprache.',
        credits: 'Suche die Nennung des Teams in den Übersetzungshinweisen.',
        relations: 'Verfolge eine Portierung oder Adaption bis zu ihrer Vorlage.',
        facets: 'Halte Plattform, Sprache und Umfang zusammen fest.',
        progress: 'Ein lokales Lesetagebuch im Launcher gehört zu einer Installation.',
        wiki: 'Nenne für ein Figurendetail die Ausgabe und Route als Quelle.',
      } as Partial<Record<PartId, string>>,
    },
    pagesIndex: {
      label: 'Mehr entdecken',
      headline: 'Nach der Versionswahl.',
      rows: {
        releases: 'Versionen vergleichen',
        translations: 'Prüfen, welche Routen der Patch abdeckt',
        characters: 'Eine Sprecherangabe zuordnen',
        spoilers: 'Einen Hinweis ohne Spoiler schreiben',
        wiki: 'Die Entscheidung zitieren, die zu einer Zeile führte',
        zones: 'Leseführer zweier Clubs vergleichen',
      } as Record<string, string>,
    },
    neighbours: {
      label: 'Adaptionen',
      headline: 'Folge dem Maler über diese Route hinaus.',
      body: 'Dieselbe Figur nimmt im Druck und auf dem Bildschirm verschiedene Wege. Diese Beispiele folgen den Spuren, die beide verbinden.',
      items: [
        { kind: 'books', label: 'Einen Weg durch ein Spielbuch wählen' },
        { kind: 'anime', label: 'Die Aufnahme einer Szene verfolgen' },
        { kind: 'manga', label: 'Das ausgelassene Kapitel lesen' },
        { kind: 'games', label: 'Prüfen, welche Ausgabe die Erweiterung enthält' },
      ] as { kind: 'books' | 'anime' | 'manga' | 'games'; label: string }[],
    },
  },

  releases: {
    hero: {
      headline: 'Prüfe das Grundspiel.',
      lede: 'Ein Patch kann die ganze Geschichte übersetzen und trotzdem eine ältere Version erfordern. Dieses Beispiel vergleicht Spielausgaben und separate Pakete.',
    },
    matrix: {
      label: 'Beispielausgaben',
      headline: 'Finde die vollständige PC-Übersetzung.',
      body: 'Die erste Auswahl sucht vollständigen Text in traditionellem Chinesisch auf dem PC. Vergleiche beide Fan-Patches mit dem Original.',
      filtersLabel: 'Passende Version finden',
      any: 'Beliebig',
      count: '{n} von {total} Versionen passen',
      note: 'Fan-Patch 2.0 braucht PC-Version 1.02. Prüfe vor der Wahl des Patches dein Spiel.',
      caption: 'The Tide Ledger · Fiktive Ausgaben und Pakete',
    },
    languages: {
      text: 'Der Titel sagt das eine.',
      more: 'Die Dialoge können etwas anderes sagen.',
      body: 'Die mobile Ausgabe in diesem Beispiel trägt einen chinesischen Titel. Das Spiel selbst ist auf Japanisch und erscheint daher nicht unter den Ergebnissen für chinesischen Text.',
    },
    coverage: {
      label: 'Umfang der Geschichte',
      headline: 'Prüfe, wo die Übersetzung endet.',
      body: 'Ein Patch umfasst den Einstieg und zwei Routen. Ein anderer schließt das Ende der Malerroute ein.',
      items: [
        { title: 'Vollständig', body: 'Die Übersetzung umfasst alle Routen dieser Ausgabe.' },
        { title: 'Teilweise', body: 'Suche vor deiner ersten Entscheidung eine Liste der übersetzten Routen.' },
        { title: 'Demo', body: 'Die englische Leseprobe endet nach dem Prolog.' },
      ] as Item[],
    },
    status: {
      label: 'Quelle',
      headline: 'Lies die Versionshinweise.',
      body: 'Prüfe, wer ein Paket veröffentlicht hat und ob die gefundene Version noch verfügbar ist.',
      items: [
        { title: 'Verlagsausgabe', body: 'Prüfe, welche Sprachen der Publisher für diese Plattform nennt.' },
        { title: 'Fan-Patch', body: 'Suche die Kompatibilitätshinweise des Teams und die Ausgangsversion.' },
        { title: 'Zurückgezogene Version', body: 'Ein alter Verweis kann ein Paket beschreiben, das du nicht mehr bekommen kannst.' },
        { title: 'Eingestellte Ausgabe', body: 'Eine Ankündigung allein belegt keine spielbare Ausgabe.' },
      ] as Item[],
    },
    follow: {
      label: 'Separate Pakete',
      headline: 'Behalte die Plattform bei und erweitere die Sprachsuche.',
      body: 'Das Handbuch zeigt, wie du „Alle Sprachen anzeigen“ wählst und die Pakete einer Ausgabe öffnest. Eine separate Übersetzung kann in der Sprachliste des Grundspiels fehlen.',
    },
    finale: 'Vergleiche die beiden Patches von Quay Circle.',
  },

  translations: {
    hero: {
      headline: 'Im ersten Patch bleibt ein Ende auf Japanisch.',
      lede: 'Quay Circle überarbeitet eine Übersetzung von The Tide Ledger. Vergleiche den ersten und zweiten Patch des Teams, bevor du die Route des Malers beginnst.',
    },
    lineage: {
      label: 'Eine Übersetzerangabe',
      headline: 'Die Konsolenausgabe stammt vom Publisher.',
      body: 'Die Ausgabe des Publishers enthält chinesischen Text. Die PC-Übersetzung stammt von einem Fanteam. Dieselbe Sprache sagt wenig über den Wortlaut oder die benötigten Dateien aus.',
    },
    record: {
      label: 'Patchhinweise',
      headline: 'Lies über die Versionsnummer hinaus.',
      items: [
        { title: 'Team', body: 'Quay Circle übersetzte die PC-Ausgabe.' },
        { title: 'Grundspiel', body: 'Beide Patches nennen die japanische PC-Version 1.02.' },
        { title: 'Umfang', body: 'Patch 1.0 übersetzt die gemeinsame Route und zwei Figurenrouten.' },
        { title: 'Überarbeitung', body: 'Patch 2.0 ergänzt das Ende der Malerroute. Er nutzt weiterhin die frühere Spielversion.' },
      ] as Item[],
    },
    reviews: {
      text: 'Besprich die Übersetzung,',
      more: 'die du tatsächlich gelesen hast.',
      body: 'Ändert sich eine Formulierung in einem späteren Patch, nenne die Version, auf deren Wortlaut du dich beziehst.',
    },
    several: {
      label: 'Versionen',
      headline: 'Zwei Leser können sich an unterschiedliche Zeilen erinnern.',
      body: 'Vergleiche vor der Korrektur eines Zitats Sprachpaket und Grundspiel beider Exemplare. Vielleicht stammt der Satz aus der Konsolenübersetzung.',
    },
    teams: {
      label: 'Übersetzungsteams',
      headline: 'Mach deine Angaben für andere überprüfbar.',
      items: [
        { title: 'Mitwirkung', body: 'Nenne die Personen oder die Gruppe, die für diese Version verantwortlich sind.' },
        { title: 'Anforderungen', body: 'Nenne die getestete Plattform und Spielversion.' },
        { title: 'Umfang', body: 'Sag, welche Routen und Extras ihr übersetzt habt.' },
        { title: 'Berichtigung', body: 'Nenne die von einer Änderung betroffene Stelle und Version.' },
      ] as Item[],
    },
    finale: 'Folge einem übersetzten Namen zur Sprecherangabe.',
  },

  characters: {
    hero: {
      headline: 'Finde die Stimme hinter einem Spitznamen.',
      lede: 'Der Kapitän unterschreibt einen Brief mit einem Namen und hört am Kai auf einen anderen. Welche Figur nennt die Besetzungsliste?',
    },
    variants: {
      label: 'Auftritte',
      headline: 'Prüfe, wer in dieser Szene spricht.',
      body: 'Ein Name kann mehreren Personen gehören. Vergleiche die Auftritte, bevor du entscheidest, ob zwei Angaben dieselbe Rolle beschreiben.',
      items: [
        { title: 'Am Kai', body: 'Der Kapitän nimmt den Brief vom Maler entgegen.' },
        { title: 'In der Übersetzung', body: 'Die Besatzung nennt den Kapitän beim Spitznamen.' },
        { title: 'In der Portierung', body: 'In der Konsolenversion spricht ein neuer Sprecher dieselbe Szene.' },
      ] as Item[],
      caption: 'Ein Beispiel aus The Tide Ledger. Prüfe die Besetzungsliste für die Fassung, die du gehört hast.',
    },
    names: {
      label: 'Name',
      headline: 'Lass spätere Enthüllungen aus der Besetzungsliste heraus.',
      body: 'Ein Spitzname aus dem Einstieg kann bei der ersten Lektüre helfen. Ein erst in einem späteren Ende enthüllter Name braucht eine Warnung.',
      columns: { kind: 'Art des Namens', language: 'Sprache', where: 'Erscheint in', spoiler: 'Spoiler' },
      rows: [
        { kind: 'Eigentlicher Name', language: 'Japanisch', where: 'Eröffnungsszene', spoiler: 'Kein Spoiler' },
        { kind: 'Chinesische Übersetzung', language: 'Traditionelles Chinesisch', where: 'Konsolenausgabe', spoiler: 'Kein Spoiler' },
        { kind: 'Spitzname', language: 'Japanisch', where: 'Gemeinsame Route', spoiler: 'Kein Spoiler' },
      ],
      hidden: { kind: 'Wahrer Name', spoiler: 'Auf der zweiten Route enthüllt' },
      caption: 'Beispielnamen, geordnet nach dem Zeitpunkt, an dem Leser ihnen begegnen.',
    },
    credits: {
      label: 'Besetzung',
      headline: 'Folge der Rolle und der Ausgabe.',
      body: [
        'Vergleiche die Figur mit dem in der Besetzungsliste genannten Sprecher. Eine Portierung kann die Stimme wechseln oder einer zuvor stummen Szene eine Stimme geben.',
        'Eine Person kann auch Drehbücher schreiben, ein Buch illustrieren oder in einer anderen Adaption mitwirken. Prüfe die Rolle bei jedem Werk.',
      ],
    },
    query: {
      label: 'Eine Besetzungsprüfung',
      headline: 'Ordne die Szene der richtigen Figur zu.',
      body: 'Angenommen, die Besetzungsliste nennt einen Matrosen mit rotem Schal. Eine zweite Figur am Kai trägt dieselben Farben.',
      items: [
        { title: 'Passende Rolle', body: 'Der Matrose mit dem roten Schal überbringt in der Szene den Brief.' },
        { title: 'Andere Rolle', body: 'Ein Fahrgast im roten Mantel steht hinter dem Matrosen.' },
      ] as Item[],
      caption: 'Ein Bilddetail grenzt die Suche ein. Die genannte Rolle hilft bei der Zuordnung.',
    },
    finale: 'Lass die Leser den anderen Namen des Kapitäns selbst entdecken.',
  },

  spoilers: {
    hero: {
      headline: 'Gib einen Hinweis, der bei der Entscheidung endet.',
      lede: 'Wer die Route des Malers sucht, muss wissen, welchen Brief er behalten soll. Der Name darin kann warten.',
    },
    fold: {
      label: 'Spoiler',
      headline: 'Hebe die Erklärung für später auf.',
      body: 'Gib einen ersten Hinweis bei der Entscheidung. Setze die Erklärung in einen eigenen Abschnitt mit Route und deutlicher Warnung.',
    },
    route: {
      label: 'Ein Beispielleitfaden',
      headline: 'Ein erster Besuch am Kai.',
      here: 'Bis hier hast du gelesen',
      nodes: [
        { name: 'Prolog', fact: '' },
        { name: 'Gemeinsame Route', fact: 'Der Maler reicht dir einen Brief.' },
        { name: 'Auswahl', fact: '' },
        { name: 'Erste Route', fact: 'Du lässt den Umschlag versiegelt.' },
        { name: 'Erstes Ende', fact: '' },
        { name: 'Zweite Route', fact: 'Der Kapitän unterschreibt einen Brief.' },
        { name: 'Letztes Ende', fact: 'Der Maler kehrt zurück.' },
      ],
      /** Index of the reader's position in `nodes`. */
      at: 3,
      caption: 'Dieses Beispiel hält Details nach der ersten Route zurück.',
      rules: [
        { title: 'Einstieg', body: 'Stelle den Maler vor, ohne den Inhalt des Briefs zu verraten.' },
        { title: 'Entscheidung', body: 'Sag dem Leser, welche Option die Route öffnet.' },
        { title: 'Ende', body: 'Warne die Leser, bevor du erklärst, was folgt.' },
        { title: 'Weitere Routen', body: 'Behandle eine zweite Route separat. Wer einen Weg abschließt, kann die anderen noch entdecken.' },
      ] as Item[],
    },
    votes: {
      label: 'Beschreibungen',
      headline: 'Auch eine hilfreiche Bezeichnung kann eine Überraschung verraten.',
      body: 'Entscheide, ob ein Begriff bei der Wahl des Werks hilft und ob er zu früh etwas über die Handlung verraten würde.',
      columns: { tag: 'Bezeichnung', fit: 'Hilfreich', spoiler: 'Spoiler' },
      rows: [
        { tag: 'Schauplatz Hafen', fit: 'Ja', spoiler: 'Nein' },
        { tag: 'Mehrere Enden', fit: 'Ja', spoiler: 'Nein' },
      ],
      hidden: { fit: 'Ja', spoiler: 'Nach Route zwei enthüllen' },
      caption: 'Redaktionelle Entscheidungen für diesen fiktiven Leitfaden.',
    },
    filters: {
      label: 'Leserhinweise',
      headline: 'Beginne mit der allgemeinsten Beschreibung.',
      body: [
        '„Ein Rätsel am Meer mit mehreren Enden“ verrät neuen Lesern, welche Art Geschichte sie erwartet.',
        'Nenne die Namen hinter dem Rätsel in einem späteren Abschnitt für Leser, die diese Route beendet haben.',
      ],
    },
    apart: {
      text: 'Eine Warnung kann die Route nennen,',
      more: 'ohne den Ausgang zu verraten.',
      body: 'Jemand kann schon ein Ende gesehen haben und den Rest trotzdem ohne Hilfe entdecken wollen.',
    },
    readings: {
      label: 'Lesegruppen',
      headline: 'Einigt euch darauf, wo ihr aufhört.',
      body: 'Eine erste Lesegruppe kann bei der gemeinsamen Route aufhören. Eine zweite bespricht vielleicht jedes Ende. Nennt den Umfang zu Beginn jeder Diskussion.',
    },
    finale: 'Zitiere eine Zeile, ohne sie in die Überschrift zu setzen.',
  },

  wiki: {
    hero: {
      headline: 'Zeig Lesern den Weg zurück zu einer Zeile.',
      lede: 'Die Antwort des Malers hängt von einer früheren Entscheidung ab. Nenne Ausgabe und Route, damit andere die Szene prüfen können.',
    },
    steps: {
      label: 'Quellennotizen',
      headline: 'Beginne mit dem Exemplar, das du gelesen hast.',
      items: [
        { title: 'Ausgabe bestimmen', body: 'Nenne Plattform, Grundspielversion und Sprache.' },
        { title: 'Patch nennen', body: 'Ergänze Übersetzungsteam und Version, wenn der Text aus einem separaten Paket stammt.' },
        { title: 'Route beschreiben', body: 'Nenne die frühere Entscheidung, die die Antwort verändert.' },
        { title: 'Szene finden', body: 'Nutze Tag, Ort und Sprecher, um die Zeile zu finden.' },
        { title: 'Aussage prüfen', body: 'Vergleiche die Stelle mit dem vorhandenen Zitat, bevor du eine Korrektur vorschlägst.' },
      ] as Item[],
    },
    locator: {
      label: 'Ein Quellenverweis',
      headline: 'Der Brief am Kai.',
      body: 'Wer dieselbe Ausgabe hat, kann mit diesen Hinweisen den Austausch finden.',
      fields: [
        { label: 'Spiel', value: 'PC 1.02', code: true },
        { label: 'Übersetzung', value: 'Quay Circle 2.0', code: true },
        { label: 'Szene', value: 'Tag drei am Kai', code: false },
        { label: 'Entscheidung', value: 'Den Brief versiegelt lassen', code: false },
      ],
      caption: 'Ein Beispiel aus The Tide Ledger. Eine andere Entscheidung kann zu einer anderen Antwort führen.',
    },
    local: {
      text: 'Die Zeile ist ein Beleg.',
      more: 'Ihre Bedeutung kann umstritten sein.',
      body: [
        'Gib an, was der Maler in dieser Fassung gesagt hat.',
        'Erkläre in einer Diskussion, wie du die Antwort verstehst.',
        'Ändert eine andere Übersetzung den Sinn, nenne ihre Quelle separat.',
      ],
    },
    zone: {
      label: 'Wiki',
      headline: 'Schlage eine Korrektur vor, die andere prüfen können.',
      body: [
        'Prüfe die vorhandenen Quellen unter „Details“. Nennt der Eintrag den falschen Übersetzer, vergleiche die Versionshinweise mit dem aufgeführten Namen.',
        'Zitiere im Vorschlag die passende Ausgabe. Verfolge den Fortschritt unter „Verlauf“.',
      ],
    },
    finale: 'Vergleiche, wie zwei Communitys dieselbe Szene erklären.',
  },

  zones: {
    hero: {
      headline: 'Zwei Clubs, zwei Einstiege in dieselbe Geschichte.',
      lede: 'Eine Gruppe liest das japanische Original. Eine andere beginnt mit einer chinesischen Übersetzung. Jeder Leitfaden kann die Visual Novel in seiner eigenen Sprache vorstellen.',
    },
    mirror: {
      label: 'Zwei Leitfäden',
      headline: 'Ihr gemeinsamer Eintrag.',
      body: 'Die Gruppen beziehen sich auf dasselbe Werk und wählen jeweils, welche Ausgabe sie zuerst vorstellen.',
      columns: { field: '', zh: 'Chinesischer Leitfaden', ja: 'Japanischer Leitfaden' },
      rows: [
        { field: 'Ausgabe', zh: 'Konsolenübersetzung', ja: 'PC-Original' },
        { field: 'Erste Station', zh: 'Die Anmerkungen des Übersetzers', ja: 'Die Besetzungsliste' },
        { field: 'Lesereihenfolge', zh: 'Zuerst der Maler', ja: 'Zuerst der Kapitän' },
      ],
      /** The row both sites share, set across both columns. */
      shared: { field: 'Werk', value: 'The Tide Ledger' },
      caption: 'Ein Beispiel für zwei Lesegruppen, die dasselbe Werk vorstellen.',
    },
    zone: {
      label: 'Zone',
      headline: 'Erleichtere neuen Lesern den Einstieg.',
      items: [
        { title: 'Einführung', body: 'Nenne die Geschichte und die Zielgruppe des Leitfadens.' },
        { title: 'Versionen', body: 'Führe die von jeder Gruppe genutzte Ausgabe auf.' },
        { title: 'Routenhinweise', body: 'Warne Leser, bevor du spätere Entscheidungen besprichst.' },
        { title: 'Quellen', body: 'Verlinke die Angaben zu Mitwirkenden und die Versionshinweise hinter deiner Empfehlung.' },
        { title: 'Nächster Schritt', body: 'Verweise, soweit der Zugriff es erlaubt, auf die Clubdiskussion.' },
      ] as Item[],
    },
    space: {
      label: 'Anlaufstellen',
      headline: 'Wähle den passenden Ort für die Frage.',
      items: [
        { title: 'Zone', body: 'Lies eine redaktionelle Einführung in ein Thema.' },
        { title: 'Realm', body: 'Besprich die Route mit Mitgliedern einer Gruppe.' },
        { title: 'Wiki', body: 'Prüfe die Quellen für eine Mitwirkung.' },
        { title: 'Bibliothek', body: 'Halte für dich fest, welche Ausgaben dir wichtig sind.' },
      ] as Item[],
    },
    community: {
      label: 'Eine Lesegruppe',
      headline: 'Teile, was dem nächsten Leser hilft.',
      items: [
        { title: 'Diskussion', body: 'Sag, welche Routen die Gruppe beendet hat.' },
        { title: 'Rezension', body: 'Nenne bei einem Urteil über die Übersetzung den zugrunde liegenden Patch.' },
        { title: 'Lesereihenfolge', body: 'Erkläre, warum die Route des Malers zuerst kommt.' },
        { title: 'Persönliche Notizen', body: 'Lass deine eigene Checkliste der Enden aus dem öffentlichen Leitfaden heraus.' },
      ] as Item[],
    },
    script: {
      text: 'Ein Ort kann',
      more: 'mehrere Namen haben.',
      body: 'Bewahre die Schreibweise jeder Ausgabe. Wer den japanischen Text prüft, braucht vielleicht einen anderen Hinweis als jemand, der die Übersetzung liest.',
    },
    creators: {
      label: 'Für Mitwirkende',
      headline: 'Verknüpfe den Leitfaden mit einer Mitwirkung.',
      body: 'Nenne das Team und die genauen Patchhinweise, die du genutzt hast. Eine andere Gruppe kann den Verweis auch prüfen, wenn sie eine andere Ausgabe empfiehlt.',
    },
    finale: 'Prüfe Versionen und Kompatibilität in einem anderen Gebiet.',
  },
};

export default {
  id: 'visual-novels',
  base: '/visual-novels/',
  name: 'Visual Novels',
  theme: { kind: 'visual-novels' },
  next: 'mcp',
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: meta(
        'Eine Übersetzung für deine Visual Novel finden',
        'Vergleiche Sprache, Plattform und Umfang der Ausgaben und Patches einer fiktiven Visual Novel.',
      ),
    },
    {
      slug: 'releases',
      label: 'Veröffentlichungen',
      meta: meta(
        'Die für einen Sprachpatch benötigte Version prüfen',
        'Unterscheide einen übersetzten Titel, eine Demo und einen vollständigen Patch für eine bestimmte Spielversion.',
      ),
    },
    {
      slug: 'translations',
      label: 'Übersetzungen',
      meta: meta(
        'Umfang zweier Patches vergleichen',
        'Prüfe Übersetzer, Grundspiel und enthaltene Routen jeder Fassung einer Übersetzung.',
      ),
    },
    {
      slug: 'characters',
      label: 'Figuren',
      meta: meta(
        'Eine Figurenangabe über Sprachgrenzen hinweg prüfen',
        'Verfolge anhand von Szene und Ausgabe einen übersetzten Namen oder eine Sprecherangabe, ohne eine andere Route zu verraten.',
      ),
    },
    {
      slug: 'spoilers',
      label: 'Spoiler',
      meta: meta(
        'Eine Routenanleitung schreiben, ohne das Ende zu verraten',
        'Wähle, was du neuen Lesern erzählst und wo du vor Spoilern zu einer anderen Route warnst.',
      ),
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: meta(
        'Eine Szene aus einer Visual Novel zitieren',
        'Nenne Ausgabe, Patch, Route und Entscheidung, damit Leser eine Dialogzeile in ihrem eigenen Exemplar prüfen können.',
      ),
    },
    {
      slug: 'zones',
      label: 'Communitys',
      meta: meta(
        'Leseführer zweier Communitys vergleichen',
        'Sieh, wie Gruppen in verschiedenen Sprachen dieselbe Visual Novel unterschiedlichen Zielgruppen erklären können.',
      ),
    },
  ],
  strings,
} satisfies MiniSite<VnStrings>;
