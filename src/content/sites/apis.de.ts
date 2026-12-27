import type { MiniSite } from '../schema';
import type { ApisStrings } from './apis';

export default {
  id: 'apis',
  base: '/apis/',
  name: 'APIs',
  theme: { kind: 'apis' },
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: {
        title: 'API-Version vor dem Upgrade prüfen',
        description:
          'Sieh, wie sich eine geänderte Authentifizierung auf eine Fahrplan-App auswirkt. Verfolge dann eine echte Operation im REZICS Kernel.',
      },
    },
    {
      slug: 'directory',
      label: 'Suche',
      meta: {
        title: 'Eine API-Operation finden',
        description:
          'Prüfe den installierten REZICS-Vertrag für subject.get. Sieh nach, wer die Anfrage stellt, welche Version gilt und wo sie dokumentiert ist.',
      },
    },
    {
      slug: 'versions',
      label: 'Versionen',
      meta: {
        title: 'API-Versionen und Belege zur Veröffentlichung vergleichen',
        description:
          'Ein fiktiver Fahrplandienst ändert seine Zugangsbedingungen. Finde heraus, welche Version eine Bahnhofsanzeige noch nutzen kann.',
      },
    },
    {
      slug: 'specs',
      label: 'Spezifikationen',
      meta: {
        title: 'API-Anforderungen und Messwerte verstehen',
        description:
          'Prüfe Methode, Pfad, Zugriff und Antworten einer Operation. Erfahre, was eine Zeitmessung über eine einzelne Installation aussagt.',
      },
    },
    {
      slug: 'connections',
      label: 'Verknüpfungen',
      meta: {
        title: 'Eine API vom Client bis zum Dienst verfolgen',
        description:
          'Verfolge eine Subject-Abfrage über eine Agentenanleitung, den lokalen MCP-Host und einen typisierten Client bis zum Kernel.',
      },
    },
    {
      slug: 'community',
      label: 'Community',
      meta: {
        title: 'Eine API-Integration dokumentieren',
        description:
          'Besprich eine bestimmte Version, bewerte die Dokumentation und liste die Abhängigkeiten einer Bahnhofsanzeige auf.',
      },
    },
    {
      slug: 'publishing',
      label: 'Korrekturen',
      meta: {
        title: 'Ein API-Beispiel mit Belegen korrigieren',
        description:
          'Bestimme die betroffene Version und zitiere die Spezifikation, die die Änderung stützt. Halte Beobachtungen zur Laufzeit separat fest.',
      },
    },
  ],
  strings: {
    example: 'Beispiel · ',
    next: { label: 'Weiter', aria: 'Weitere API-Anleitungen' },
    closingBody: 'REZICS ist in Entwicklung. Die erste öffentliche Version konzentriert sich auf Bücher und gehostete Romane. Eine allgemeine Partner-API ist zurückgestellt.',
    pictures: {
      hero: 'Auf warmweißem Papier liegen mehrere hellblaue Blätter übereinander. An den Rändern sind Reihen runder Löcher. Darunter kommt ein dunkelblaues Blatt zum Vorschein.',
      request: 'Fünf hellblaue Papierstücke stehen wie Tore in einer Reihe. Ein dunkelgraublaues Band läuft durch die Einschnitte in jedem Blatt.',
      versions: 'Sechs hellblaue Kartonblätter sind fächerförmig und versetzt angeordnet, von hell bis dunkel. Die runden Löcher oben sind aufeinander ausgerichtet.',
      specs: 'Drei hellblaue Papierbögen liegen übereinander. In jeder Ecke befindet sich ein leerer quadratischer Prägedruck. Darunter ist dunkelgraublaues Papier zu sehen.',
      connections: 'In der Mitte eines hellblauen Blatts liegt eine Reihe runder Löcher. Ockerfarbene, hellgrüne und dunkelgrüne Papierstreifen führen von den Rändern zu je einem Loch.',
    },
    home: {
      hero: {
        headline: 'Prüfe, welche Version deine App aufruft.',
        lede: 'Eine Bahnhofsanzeige kann Abfahrten ohne Schlüssel abrufen. Die nächste API-Version verlangt einen. Verfolge dieses fiktive Upgrade und sieh dann, wie du die Entwicklungs-API von REZICS prüfst.',
      },
      pages: {
        eyebrow: 'Integrationsleitfaden',
        headline: 'Verfolge eine Anfrage vom Code bis zum Beleg',
        rows: {
          directory: 'Eine Operation im installierten Vertrag finden',
          versions: 'Versionen vergleichen',
          specs: 'Zugangsbedingungen lesen',
          connections: 'Eine Subject-Abfrage verfolgen',
          community: 'Dem Team ein Ergebnis erklären',
          publishing: 'Ein veraltetes Beispiel korrigieren',
        },
      },
      directory: {
        eyebrow: 'REZICS Kernel',
        headline: 'Eine Operation ohne Ausführung nachschlagen',
        lead: 'Beginne in einer konfigurierten Installation mit dem OpenAPI-Index für den aktuellen Nutzer. Suche subject.get und prüfe die Definition. Auch bei einer aufgeführten Operation prüft der Dienst den Zugriff beim Aufruf.',
        link: 'Eine Subject-Operation finden',
      },
      statement: {
        lead: 'Version zwei versorgt den Bahnhof weiterhin.',
        rest: 'Version drei braucht einen Schlüssel, den die Anzeige nicht hat.',
      },
      parts: {
        eyebrow: 'Versionsprüfung',
        headline: 'Was du vor dem Wechsel prüfen solltest',
        lead: 'In unserem Fahrplanbeispiel muss das Bahnhofsteam entscheiden, ob eine vorhandene Anzeige weiterhin Abfahrten abrufen kann. Eine kleine Änderung in der Dokumentation des Anbieters betrifft das ganze Projekt.',
        notes: {
          identity: 'Prüfe, ob die neue Dokumentation denselben Anbieter und Fahrplandienst beschreibt.',
          editions: 'Stelle den bestehenden v2-Aufruf dem geplanten v3-Aufruf gegenüber. Notiere, welche Version die Anzeige heute nutzt.',
          specs: 'Vergleiche die Authentifizierung für die Abfahrtsabfrage. Die neue Version verlangt einen API-Schlüssel.',
          credits: 'Der Verkehrsverbund veröffentlicht die Spezifikation. Ein eigenes Team betreut die Anzeigesoftware.',
          ratings: 'Eine Bewertung der Dokumentation sagt nichts darüber aus, ob der alte Client funktioniert.',
          discussion: 'Nenne die genaue Version, wenn du andere Bahnhöfe nach ihrem Umstieg fragst.',
          follow: 'Prüfe vor der Entscheidung für v2, ob der Anbieter ein Abschaltdatum angekündigt hat.',
          lists: 'Führe Anzeige, Clientbibliothek und API-Version zusammen auf, damit deine Nachfolge die Prüfung wiederholen kann.',
        },
      },
      connections: {
        eyebrow: 'Verknüpfungen',
        headline: 'Eine echte Anfrage verfolgen',
        lead: 'Ein Assistent kann anhand einer Anleitung ein Werkzeug auswählen. Der lokale REZICS-Host stellt es bereit, ein Client sendet die Anfrage und der Kernel entscheidet, was der Leser sehen darf.',
        link: 'Abfrage verfolgen',
      },
      closing: 'Wähle die kleinste Integration, die dein Projekt braucht.',
    },
    directory: {
      hero: {
        headline: 'Schlage eine einzelne Operation nach.',
        lede: 'Du hast die REZICS-ID einer Ausgabe und suchst den passenden Katalogeintrag. Beginne mit dem Vertrag deiner Installation. Er kann vom Beispiel im Repository abweichen.',
      },
      facets: {
        eyebrow: 'Suche',
        headline: 'subject.get finden',
        lead: 'Diese Lesezugriffe verwenden die vom Betreiber angegebene Kernel-Origin. Eine allgemeine Partner-API ist für die erste öffentliche Version nicht vorgesehen.',
        rows: [
          { title: 'Beim Nutzer beginnen', body: 'Nutze für die Suche und den späteren Abruf dasselbe Konto. Andere im Team haben möglicherweise andere Rechte.' },
          { title: 'Index lesen', body: 'GET /v1/openapi.json?view=index listet die für diesen Nutzer in dieser Installation sichtbaren Operationen auf.' },
          { title: 'ID wählen', body: 'Suche subject.get. Prüfe neben der Operations-ID auch Pfad und Methode.' },
          { title: 'Definition abrufen', body: 'GET /v1/openapi.json?operationId=subject.get beschränkt den Vertrag auf diese eine Operation.' },
          { title: 'Aktion prüfen', body: 'Für den Subject-Abruf ist subject:read angegeben. Der Dienst prüft auch den Zugriff auf das Ziel.' },
          { title: 'Eingabe bestimmen', body: 'GET /v1/subjects/{id} erwartet eine Subject-UUID. Ersetze den Platzhalter samt Klammern durch die ID der gewählten Ausgabe.' },
          { title: 'Antworten prüfen', body: 'Prüfe den Aufbau der Erfolgsantwort und die möglichen Fehler. Deine Anwendung muss damit umgehen können, wenn eine Ausgabe nicht verfügbar ist.' },
          { title: 'Kontext festhalten', body: 'Notiere zu deinen Ergebnissen Version und Datum der Installation. Lass Zugangsdaten und private Informationen aus geteilten Notizen heraus.' },
        ],
      },
      complete: {
        lead: 'Bei einer leeren Pfadliste gibt es zwei Möglichkeiten.',
        rest: 'Die Operation ist unbekannt oder für diesen Nutzer nicht verfügbar.',
        note: 'Prüfe die Schreibweise und den installierten Stand. Ersetze die Operation nicht allein wegen eines ähnlichen Namens durch eine andere.',
      },
      identity: {
        eyebrow: 'Agentenwerkzeuge',
        headline: 'Lass einen Assistenten dieselbe Definition prüfen',
        lead: 'Ist ein REZICS-Host verbunden, lass dir zuerst die verfügbaren Werkzeuge anzeigen. Die folgenden Schritte lesen nur den Vertrag.',
        rows: [
          { title: 'rezics_capabilities', body: 'Suche in dieser Sitzung nach Werkzeugen zur API-Erkundung. Eine Anleitung kann Werkzeuge beschreiben, die der Host deaktiviert hat.' },
          { title: 'rezics_operations', body: 'Suche mit der Methode GET nach den Wörtern subject und get. Nutze bei weiteren Ergebnissen den nächsten Offset.' },
          { title: 'rezics_operation', body: 'Übergib die genaue Operations-ID. Prüfe Aktion, Sichtbarkeit, Antwortcodes und verfügbare Abschnitte.' },
          { title: 'section', body: 'Fordere für Details den Abschnitt responses an. Grenze umfangreiche Ergebnisse mit den zurückgegebenen Schlüsseln ein.' },
        ],
      },
      views: {
        eyebrow: 'Entscheidung',
        headline: 'Halte die vier Antworten zusammen fest',
        lead: 'Schreib vor dem Abruf der Ausgabe auf, was der Vertrag angibt. Nutze den konfigurierten Client erst, wenn alle vier Angaben passen.',
        tiles: [
          { name: 'Operation', line: 'subject.get' },
          { name: 'Methode', line: 'GET' },
          { name: 'Pfad', line: '/v1/subjects/{id}' },
          { name: 'Aktion', line: 'subject:read' },
        ],
        caption: 'Felder aus dem REZICS-Entwicklungsvertrag. Die aktuelle Installation bestimmt, was verfügbar ist.',
      },
      closing: 'Wähle nach der Vertragsprüfung einen Client.',
    },
    versions: {
      hero: {
        headline: 'Ein Fahrplan-Upgrade ändert die Leserechte.',
        lede: 'Unser fiktiver Bahnhof zeigt Abfahrten über Version zwei einer Fahrplan-API an. Das Team erwägt eine neue Version mit anderen Zugangsbedingungen.',
      },
      closed: {
        lead: 'Die alte Anzeige informiert weiterhin die Fahrgäste.',
        rest: 'Für das Upgrade braucht das Team einen Plan für die neue Anforderung.',
      },
      sequence: {
        eyebrow: 'Versionsverlauf',
        headline: 'Vier Versionen eines Fahrplandienstes',
        lead: 'Lies neben den Versionshinweisen auch die Mitteilungen des Anbieters. Die Anzeige sendet anonyme Anfragen. Nur eine hier verfügbare Version akzeptiert sie noch.',
        tiles: [
          { name: 'v1', rel: 'Zurückgezogen', line: 'Am 18. Juni endete der anonyme Lesezugriff.' },
          { name: 'v2', rel: 'Verfügbar', line: 'Die Hinweise vom 12. August erlauben anonyme Lesezugriffe.' },
          { name: 'v3', rel: 'Verfügbar', line: 'Die Spezifikation vom 1. Oktober verlangt einen Schlüssel.' },
          { name: 'v4', rel: 'Angekündigt', line: 'Eine Mitteilung vom 19. Oktober schlägt dieselbe Regel vor.' },
        ],
        caption: 'Dienst, Versionen, Daten und Zugriffsregeln sind fiktiv.',
      },
      events: {
        eyebrow: 'Belege',
        headline: 'Ordne jedes Datum dem richtigen Ereignis zu',
        lead: 'Das Team findet eine Ankündigung für v4 und fragt sich, ob v2 abgeschaltet wurde. Suche für jedes Ereignis eigene Belege.',
        rows: [
          { title: 'Ankündigung', body: 'Eine Mitteilung beschreibt die geplanten Änderungen für v4.' },
          { title: 'Zeitplan', body: 'Ein Zieldatum zeigt dem Team, wann es wieder nachsehen sollte. Es belegt keine Veröffentlichung.' },
          { title: 'Verfügbarkeit', body: 'Laut Freigabemitteilung zu v3 steht die Operation Clients offen, die die neue Anforderung erfüllen.' },
          { title: 'Verzögerung', body: 'Verschiebt der Anbieter den Termin für v4, bewahre beide Mitteilungen auf. So lässt sich die Änderung später nachvollziehen.' },
          { title: 'Einstellung', body: 'Die Mitteilung zu v1 beendet den Dienst ausdrücklich. Suche nach einer entsprechenden Mitteilung, bevor du für v2 denselben Schluss ziehst.' },
        ],
      },
      follow: {
        eyebrow: 'Entscheidung',
        headline: 'Plane den nächsten Schritt für den Bahnhof',
        lead: 'Die Anzeige kann bei v2 bleiben, während das Team Alternativen prüft. In diesem Beispiel hat der Anbieter kein Enddatum für diese Version genannt.',
        rows: [
          { title: 'Benötigte Felder prüfen', body: 'Prüfe, ob der neue Dienst weiterhin Gleisnummer und planmäßige Abfahrt liefert.' },
          { title: 'Bedingungen des Anbieters lesen', body: 'Prüfe, welche Clients der Anbieter akzeptiert und wofür die Daten vorgesehen sind.' },
          { title: 'Clientbibliothek prüfen', body: 'Suche eine Version, die die geplante API-Version unterstützt. Notiere beide Versionsnummern.' },
          { title: 'Den ganzen Ablauf testen', body: 'Prüfe erst die Antwort und dann die Anzeige. Auch nach einer erfolgreichen Anfrage kann eine Abfahrt am falschen Gleis stehen.' },
        ],
        footnote: 'Halte das Testdatum mit deiner Entscheidung fest. Prüfe vor dem Wechsel erneut die Mitteilungen des Anbieters.',
      },
      closing: 'Verfolge, welche Version dein eigener Client nutzt.',
    },
    specs: {
      hero: {
        headline: 'Lies nach, was ein Aufruf erfordert.',
        lede: 'Bei einer Fahrplan-API können der Abruf heutiger Abfahrten und eine Fahrplanänderung unterschiedliche Rechte erfordern. Prüfe vor dem Vergleich von Berichten die genaue Operation und Version.',
      },
      facts: {
        eyebrow: 'Spezifikation',
        headline: 'Lies das Dokument des Anbieters genau',
        lead: 'In diesem fiktiven Beispiel wechselte die Abfahrtsabfrage vom anonymen Zugriff in v2 zur Pflicht eines API-Schlüssels in v3.',
        rows: [
          { title: 'Operation', body: 'Bestätige Methode und Pfad. Eine funktionierende Haltestellensuche sagt wenig darüber aus, ob die Anzeige Abfahrten abrufen kann.' },
          { title: 'Zugriff', body: 'Prüfe die Anforderung für diese Operation und Version. Ziehe aus der öffentlichen Website keine allgemeinen Schlüsse über den Dienst.' },
          { title: 'Antwort', body: 'Suche das Feld für die Gleisnummer und die Regel für fehlende Werte. Entscheide, was die Tafel bei unbekanntem Gleis anzeigen soll.' },
          { title: 'Quelle', body: 'Gib für jede Aussage Version, Veröffentlichungsdatum und Abschnitt des Dokuments an. Ein späterer Test beschreibt nur die getestete Konfiguration.' },
        ],
      },
      measure: {
        lead: 'Der Anbieter beschreibt, was zu erwarten ist.',
        rest: 'Eine Messung erfasst, was geschehen ist.',
      },
      fields: {
        eyebrow: 'Messung',
        headline: 'So wird eine Zeitmessung aussagekräftig',
        lead: 'Angenommen, ein Bahnhof meldet einen Median von 180 Millisekunden. Ermittle zuerst die Methode, bevor du den Wert mit einem zweiten Bahnhof vergleichst.',
        rows: [
          { title: 'Kennzahl', body: 'Zeit vom Absenden der Anfrage bis zum Eingang der vollständigen Antwort.' },
          { title: 'Methode', body: 'Der Bahnhof nahm den mittleren Wert aus 21 erfolgreichen Anfragen und meldete Fehler separat.' },
          { title: 'Bedingungen', body: 'Der Test nutzte einen Bahnhof, dessen Kabelverbindung und dieselbe v2-Anfrage bei gefülltem Cache.' },
          { title: 'Einheit', body: 'Notiere alle Werte in Millisekunden. Rechne Angaben in Sekunden vor dem Vergleich um.' },
          { title: 'Zeitpunkt', body: 'Halte Datum und Zeitfenster fest. Im Morgenverkehr kann die Last beim Anbieter anders ausfallen.' },
        ],
        footnote: 'Diese Zahlen veranschaulichen die Methode. Sie beschreiben weder einen echten Dienst noch die Leistung von REZICS.',
      },
      absent: {
        eyebrow: 'Fehlende Daten',
        headline: 'Mach unbekannte Werte sichtbar',
        lead: 'Fehlt die Gleisnummer, bleibt die Frage des Fahrgasts offen. An einem anderen Bahnhof kann es ein Gleis null geben. Prüfe, wie der Anbieter beide Fälle darstellt, bevor du einen Ersatzwert wählst.',
      },
      closing: 'Lies den genauen Vertrag, bevor du einen Client schreibst.',
    },
    connections: {
      hero: {
        headline: 'Verfolge eine Abfrage über vier Werkzeuge.',
        lede: 'Ein Leser fragt, an welcher Ausgabe ein Übersetzer mitgewirkt hat. Anleitung, Host, Client und Dienst tragen jeweils anders zur Antwort bei.',
      },
      relations: {
        eyebrow: 'REZICS-Beispiel',
        headline: 'Vom Assistenten zum Katalog',
        lead: 'Sieh dir eine verbundene Entwicklungsinstallation mit aktiviertem Subject-Lesezugriff an. Beginne mit einem öffentlichen Link zur Ausgabe.',
        rows: [
          { title: 'Skill', body: 'Die Subjects-Anleitung erklärt, wie du Werk und Ausgabe unterscheidest und eine Angabe zur Mitwirkung mit einer Quelle abgleichst.' },
          {
            title: 'MCP-Host',
            body: 'Der lokale Host bietet in dieser Sitzung eventuell subject_inspect an. Das Werkzeug erwartet die genaue Subject-ID und kann den Abruf auf eine Eigenschaft beschränken.',
          },
          {
            title: 'Typisierter Client',
            body: 'Der Host nutzt den konfigurierten Kernel-Client für die Anfrage. Ein Client-Update kann ändern, welche Felder der Assistent erhält.',
          },
          { title: 'Kernel', body: 'Der Dienst prüft den Zugriff, bevor er den Eintrag zurückgibt. Der Assistent sollte die Ausgabe nennen und die Angabe zur Mitwirkung belegen.' },
        ],
      },
      both: {
        lead: 'Ein Werkzeug kann einen Titel liefern,',
        rest: 'während die Mitwirkung noch ungeklärt ist.',
      },
      provider: {
        eyebrow: 'Zuordnung',
        headline: 'Melde die Lücke an der richtigen Stelle',
        lead: 'Fehlt die Operation, prüfe die Themen des Hosts und den Vertrag der Installation. Fehlt im Eintrag eine Mitwirkung, suche vor einem Vorschlag nach einer Verlagsquelle.',
        more: 'Halte Werkzeugversion und Bearbeitungsstand der Ausgabe getrennt fest. Software-Update und redaktionelle Korrektur können an verschiedenen Tagen erfolgen.',
      },
      neighbours: {
        eyebrow: 'Nächste Schritte',
        headline: 'Prüfe jeden Teil der Anfrage',
        lines: {
          mcp: 'Sitzungswerkzeuge prüfen',
          skills: 'Subjects-Anleitung lesen',
          software: 'Clientversionen vergleichen',
        },
        developers: { name: 'Entwickler', line: 'Kernel-Operation nachschlagen' },
      },
      closing: 'Beginne mit einem Abruf, den dein Projekt tatsächlich braucht.',
    },
    community: {
      hero: {
        headline: 'Schreib einen hilfreichen Integrationsbericht.',
        lede: 'Ein Team findet die Fahrplananleitung zu v3 vielleicht klar, während ein anderes beim Aktualisieren der Bahnhofsanzeige Schwierigkeiten hat. Achte auf die Frage hinter jeder Rezension.',
      },
      rating: {
        eyebrow: 'Beispielrezension',
        headline: 'Bewerte eine Anleitung nach ihrem Zweck',
        lead: 'Stell dir vor, ein Team bewertet die Verständlichkeit einer fiktiven Fahrplanspezifikation. Gib genug Kontext, damit das nächste Team die Übertragbarkeit einschätzen kann.',
        rows: [
          { title: 'Frage', body: 'Konnte eine neue Betreuungskraft die Anforderungen zum Abruf von Abfahrten finden?' },
          { title: 'Skala', body: 'Definiere vorab die Endpunkte der Skala. Eins könnte bedeuten, dass die Anforderung fehlte, fünf, dass das Beispiel sie vollständig erklärte.' },
          { title: 'Version', body: 'Nenne den Stand der v3-Anleitung. Ein neues Beispiel in einer späteren Fassung könnte die Antwort ändern.' },
          { title: 'Gruppe', body: 'Das Wartungsteam des Bahnhofs hat andere Bedürfnisse als das Team, das die Spezifikation veröffentlicht.' },
          { title: 'Anzahl', body: 'Drei Kollegen, die das Beispiel gemeinsam durchgearbeitet haben, bieten eine engere Perspektive als mehrere unabhängige Teams.' },
        ],
      },
      discussion: {
        lead: 'Beschreibe das Problem dort, wo es auftrat.',
        rest: 'Verknüpfe die Lösung mit der Version, die das Problem behob.',
      },
      lists: {
        eyebrow: 'Projektliste',
        headline: 'Erleichtere deiner Nachfolge den Einstieg',
        lead: 'Dieses Beispielprojekt listet die Teile einer Bahnhofsanzeige und den Assistenten zur Prüfung ihrer Dokumentation auf. Jeder Eintrag erklärt seine Funktion.',
        tiles: [
          { kind: 'apis', rel: 'API', name: 'Abfahrten v2', line: 'Zeiten und Gleisnummern' },
          { kind: 'apis', rel: 'API', name: 'Haltestellensuche', line: 'Bahnhofsnamen und Kennungen' },
          { kind: 'software', rel: 'Software', name: 'Anzeige-Client', line: 'Wandelt jede Antwort in eine Zeile um' },
          { kind: 'mcp', rel: 'MCP', name: 'Anleitung lesen', line: 'Liest die gewählte Spezifikation' },
          { kind: 'skills', rel: 'Skill', name: 'Versionsprüfung', line: 'Vergleicht zwei Versionen' },
        ],
        caption: 'Ein fiktives Bahnhofsprojekt. Es sind keine Live-Dienste verbunden.',
      },
      zone: {
        eyebrow: 'Community und Zone',
        headline: 'Trenne Diskussion und Anleitung',
        lead: 'In einem Realm kann das Team über das Upgrade diskutieren. Nach einer Einigung kann eine Zone einen kurzen Leseführer bieten. Für die erste öffentliche Version sind redaktionell erstellte Zone-Seiten vorgesehen.',
        link: 'Zones erkunden',
      },
      closing: 'Teile genug Details, damit andere deine Angaben prüfen können.',
    },
    publishing: {
      hero: {
        headline: 'Korrigiere eine Aussage zu einer Version.',
        lede: 'Eine Beispielanleitung zur Integration behauptet, jeder Bahnhof könne Abfahrten anonym abrufen. Für v2 stimmt das. Bei v3 führt derselbe Satz in die Irre.',
      },
      path: {
        eyebrow: 'Korrektur',
        headline: 'Grenze die Aussage vor dem Umschreiben ein',
        rows: [
          { title: 'Betroffenes Dokument finden', body: 'Notiere die genaue Version der Anleitung und den Absatz zu Abfahrten.' },
          { title: 'Dienst bestimmen', body: 'Vergleiche Anbieter, Operation und API-Version mit dem Beispiel in der Anleitung.' },
          { title: 'Quelle finden', body: 'Nutze die v3-Spezifikation des Anbieters und notiere den Abschnitt zum Zugriff.' },
          { title: 'Nur das Nötige ändern', body: 'Erkläre, dass v2 anonyme Abrufe erlaubt und v3 einen Schlüssel verlangt. Behalte das frühere Beispiel unter der richtigen Version bei.' },
          { title: 'Unsicherheit benennen', body: 'Dem Team liegt noch keine Freigabemitteilung für v4 vor. Trenne geplante Anforderungen von den aktuellen Anweisungen.' },
          { title: 'Ergebnis prüfen', body: 'Lies den korrigierten Absatz erneut und folge der Quelle. Betrachte ihn aus der Sicht eines neuen Teammitglieds.' },
        ],
      },
      proposal: {
        eyebrow: 'Prüfung mit Assistenz',
        headline: 'Stelle dem Assistenten eine klar begrenzte Frage',
        lead: 'Bitte zuerst um einen Entwurf. Katalogvorschläge in REZICS erfordern ein verfügbares Subject, eine geeignete Eigenschaft und die Berechtigung zur Mitarbeit. Dieses Beispiel betrifft eine fiktive Anleitung.',
        rows: [
          { title: 'Ziel', body: 'Nenne das genaue Dokument und den Bearbeitungsstand.' },
          { title: 'Änderung', body: 'Bitte um einen korrigierten Satz zur Abfahrtsabfrage.' },
          { title: 'Belege', body: 'Bitte um einen Verweis auf den genauen Abschnitt in der versionierten Anleitung des Anbieters.' },
          { title: 'Methode', body: 'Lass den Assistenten beide Versionen vergleichen und erklären, welche das Original behandelte.' },
          { title: 'Unsicherheit', body: 'Ist die Version unklar, lass die Frage offen und bitte um eine weitere Quelle.' },
          { title: 'Freigabe', body: 'Prüfe den endgültigen Text und das Ziel, bevor du einen öffentlichen Beitrag freigibst.' },
        ],
      },
      paid: {
        lead: 'Ein erfolgreicher Test kann eine Beobachtung stützen.',
        rest: 'Die veröffentlichten Bedingungen brauchen weiterhin eine eigene Quelle.',
      },
      provider: {
        eyebrow: 'Nachprüfung',
        headline: 'Wenn der Anbieter die Anleitung überarbeitet',
        lead: 'Notiere das Änderungsdatum. Eine spätere Klarstellung kann ein früheres Ergebnis erklären, ohne den Wortlaut des ursprünglichen Dokuments zu ändern.',
        more: 'Belasse den alten Verweis beim ursprünglichen Bericht und ergänze den neuen bei der Korrektur. Prüfe, ob beide dieselbe Operation betreffen.',
      },
      closing: 'Nutze eine Quelle, die andere erneut aufrufen können.',
    },
  },
} satisfies MiniSite<ApisStrings>;
