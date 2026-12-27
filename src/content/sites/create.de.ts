import type { MiniSite } from '../schema';
import type { CreateStrings } from './create';

const strings: CreateStrings = {
  contentsLabel: 'Auf dieser Seite',
  hero: {
    headline: 'Schreib das nächste Kapitel.',
    lede: 'Beginne im Studio ein privates Buch. Schreib ein Ende oder lass die Leser entscheiden, was geschieht, wenn der letzte Zug einfährt.',
    imageAlt: 'Ein dunkler Einband hält gefaltete Seiten mit farbigen Rändern zusammen.',
  },
  writing: {
    label: 'Erster Entwurf',
    headline: 'Beginne mit der Szene, die du vor dir siehst.',
    lead: 'Ein Bahnhofsvorsteher hört einen Pfiff, lange nachdem der letzte Zug abgefahren ist. Du kannst diese Szene schreiben, bevor du den Titel des ersten Kapitels kennst.',
    facts: [
      { title: 'Ein privates Buch beginnen', body: 'Wähle im Studio „Neues Buch“. Gib einen Arbeitstitel und einen Einstieg ein und prüfe die Lizenz.' },
      { title: 'Szene speichern', body: 'Wähle „Neues Kapitel“ und schreib ein paar Zeilen. „Entwurf speichern“ legt diese Fassung unter „Kapitelentwürfe“ ab.' },
      { title: 'Szene wiederfinden', body: 'Suche in deinen gespeicherten Entwürfen nach „Pfiff“. Die Suche umfasst auch Kapitel, die noch nicht in der Gliederung stehen.' },
      { title: 'Zu einer früheren Zeile zurückkehren', body: 'Vergleiche die Textstellen im „Versionsverlauf“. Kopiere den früheren Text zur Überarbeitung in deinen Arbeitsentwurf.' },
      { title: 'Vor dem Einordnen lesen', body: 'Sieh dir das Kapitel in der Vorschau an. Die gespeicherte Szene bleibt privat, während du entscheidest, wohin sie gehört.' },
    ],
  },
  world: {
    label: 'Spielbücher',
    headline: 'Lass die Leser das Tor öffnen.',
    lead: 'Ein Spielbuch kann sich eine Entscheidung merken und später eine Textstelle ändern. Probiere es in diesem kurzen Beispiel aus.',
    facts: [
      { title: 'Das Tor aufschließen', body: 'Ein Mädchen betritt den Bahnsteig. „Du hast dein Versprechen gehalten“, sagt sie.' },
      { title: 'Die Glocke läuten', body: 'Der Schaffner antwortet mit zwei kurzen Pfiffen. Ein Fenster schiebt sich auf.' },
      { title: 'Stillhalten', body: 'Der Zug gleitet davon. Zwischen den Schienen liegt ein Umschlag mit deinem Namen.' },
      { title: 'Entscheidung schreiben', body: 'Füge in die Szene eine „Entscheidung beim Lesen“ ein. Jede Option kann hier weiterführen oder zu einem anderen Kapitel springen.' },
      { title: 'Auswahl merken', body: 'Lass das Spielbuch die gewählte Option speichern. Bring später mit einer bedingten Textstelle das Mädchen, den Pfiff oder den Umschlag zurück.' },
      { title: 'Beide Wege spielen', body: 'Wähle „Entwurf spielen“. Spule zum Tor zurück und probiere vor dem Speichern einen anderen Weg aus.' },
    ],
  },
  chapters: {
    label: 'Gliederung',
    headline: 'Gib der Szene einen Platz.',
    lead: 'Du hast den Entwurf „Pfiff“ genannt. Fürs Inhaltsverzeichnis gefällt dir „The Passenger“ besser. Behalte beide Titel.',
    facts: [
      { title: 'Gespeicherte Fassung hinzufügen', body: 'Prüfe Text und Lizenz. Gib dem Kapitel seinen öffentlichen Titel und füge es am Ende der privaten Gliederung ein.' },
      { title: 'Reihenfolge ändern', body: 'Öffne „Gliederung bearbeiten“ und setze die Szene hinter die Stelle, an der der Bahnhofsvorsteher abschließt.' },
      { title: 'Überarbeitung ausprobieren', body: 'Schreib die letzte Zeile neu und speichere sie. Die Gliederung verwendet weiterhin deine frühere Fassung.' },
      { title: 'Ersatz wählen', body: 'Prüfe die Änderung der Gliederung, vergleiche beide Textstellen und bestätige deine Wahl.' },
      { title: 'Route testen', body: 'Folge bei einer interaktiven Geschichte jeder Entscheidung und prüfe, ob alle Ziele in der Gliederung stehen.' },
    ],
  },
  editions: {
    label: 'Veröffentlichung',
    specimen: {
      label: 'Beispiel eines Fortsetzungsromans vor der Veröffentlichung',
      items: [
        { title: 'Private Gliederung', value: '13', unit: 'Kapitel', note: 'Ein neues Ende und eine Korrektur in Kapitel vier.' },
        { title: 'Lesefassung', value: '12', unit: 'Kapitel', note: 'Das ursprüngliche vierte Kapitel steht noch an seinem Platz.' },
      ],
      caption: 'Wenn du Kapitel dreizehn einzeln veröffentlichst, bleibt die Korrektur in Kapitel vier privat.',
    },
    headline: 'Veröffentliche nur das neue Ende.',
    lead: 'Deine Leser warten auf Kapitel dreizehn. Über eine Änderung in Kapitel vier denkst du noch nach. Entscheide, wie viel vom Buch du veröffentlichst.',
    facts: [
      { title: 'Ein Kapitel hinzufügen', body: 'Wähle „Ein Kapitel zur Veröffentlichung prüfen“. Wähle das neue Kapitel und lies genau diesen gespeicherten Text noch einmal.' },
      { title: 'Position prüfen', body: 'Bestätige die Platzierung samt Teilüberschriften und angefügten Sprachfassungen.' },
      { title: 'Ergebnis prüfen', body: 'Öffne im veröffentlichten Stand „Lesen“. Folge dem Kapitellink, um zu sehen, was Leser öffnen können.' },
      { title: 'Ein Kapitel korrigieren', body: 'Sobald Kapitel vier fertig ist, ersetze die öffentliche Fassung. Prüfe vor der Bestätigung die aktuelle Version.' },
      { title: 'Verschieben oder umbenennen', body: 'Ersetze das Inhaltsverzeichnis, um ein Kapitel zu verschieben oder seinen veröffentlichten Titel zu ändern.' },
      { title: 'Das ganze Buch ersetzen', body: 'Wähle alle Kapitel, die Leser erhalten sollen. Prüfe vor der Veröffentlichung Auslassungen und Änderungen.' },
    ],
    note: 'Veröffentliche beim ersten Mal zuerst den Einstieg. Du kannst die Einführung teilen, während alle Kapitel noch privat sind.',
  },
  copyright: {
    statement: 'Ein Kapitel kann als Essay beginnen.',
    sub: 'In einem Buch eröffnet es die Geschichte. In einem anderen steht es nach dem Ende.',
  },
  rights: {
    label: 'Mitwirkende',
    headline: 'Hole einen weiteren Autor ins Buch.',
    lead: 'Ein Freund hat einen Beitrag über die Eisenbahn geschrieben, die dich zu deiner Geschichte inspiriert hat. Du möchtest ihn als Nachwort aufnehmen.',
    facts: [
      { title: 'Text wählen', body: 'Wähle die genaue gespeicherte Fassung des Beitrags. Der ursprüngliche Autor bleibt beim Essay genannt.' },
      { title: 'Nutzung vereinbaren', body: 'Bei einem privaten Beitrag erlaubt der Autor die Verwendung dieser Fassung in diesem Buch.' },
      { title: 'Essay einordnen', body: 'Gib ihm in der Gliederung einen Titel und setze ihn hinter das letzte Kapitel.' },
      { title: 'Korrektur erwägen', body: 'Überarbeitet der Autor den Beitrag, entscheide, ob du die neuere Fassung für das Buch wählst.' },
      { title: 'Wenn der Zugriff endet', body: 'Widerruft der Autor die Erlaubnis, können Leser den Zugriff auf den Essay auch in einer früheren Ausgabe verlieren.' },
      { title: 'Weiterschreiben', body: 'Deine eigenen Kapitel bleiben unabhängig von der Erlaubnis, das Nachwort zu verwenden.' },
    ],
  },
  sell: {
    label: 'Übersetzung',
    headline: 'Erhalte die Entscheidungen in einer anderen Sprache.',
    lead: 'Auch ein anderes Wort für „Tor“ sollte zum selben Mädchen führen. Prüfe neben dem Wortlaut auch den Weg.',
    facts: [
      { title: 'Quelle wählen', body: 'Öffne im Kapitelentwurf für die neue Sprache „Übersetzen“ und wähle Ausgangskapitel und Ausgangssprache.' },
      { title: 'Lücken füllen', body: 'Ergänze die mit „Übersetzung fehlt“ markierten Zeilen. Prüfe Löschungen vor dem Übernehmen der Änderungen.' },
      { title: 'Entscheidungen abgleichen', body: 'Prüfe für jede übersetzte Option, ob Regeln und Ziel stimmen.' },
      { title: 'Wiederholungen unterscheiden', body: 'Tragen zwei Kapitel denselben Titel, vergleiche ihre Positionen in der Gliederung.' },
      { title: 'Entwurf anfügen', body: 'Speichere die Übersetzung. Öffne im ursprünglichen Kapitel „Sprachen des Kapiteltexts“, um diese Fassung anzufügen.' },
      { title: 'Beide Wege lesen', body: 'Spiele die Szene in beiden Sprachen. Prüfe vor der Veröffentlichung jeden angefügten Text.' },
    ],
  },
  account: {
    label: 'Abschlussprüfung',
    headline: 'Geh ein letztes Mal durch das Buch.',
    lead: 'Prüfe die Route, die du anbieten möchtest. Eine spielbare Fassung und eine reine Lesefassung können aus demselben Manuskript entstehen.',
    rows: [
      { label: 'Einstieg', detail: 'Prüfe den veröffentlichten Titel, die Einführung und optionale Kataloglinks.', kind: 'paid' },
      { label: 'Kapitel', detail: 'Nimm alle Kapitel auf, die über Entscheidungen erreichbar sind.', kind: 'deduct' },
      { label: 'Startpunkt', detail: 'Wähle bei mehrfach vorkommenden Kapiteln genau die Stelle, an der das Spiel beginnt.', kind: 'deduct' },
      { label: 'Erste Entscheidung', detail: 'Prüfe, ob neue Spieler ohne Punkte oder Hinweise eine Wahl treffen können.', kind: 'deduct' },
      { label: 'Sprachen', detail: 'Prüfe die angefügten Fassungen und geänderte Ziele.', kind: 'net' },
      { label: 'Veröffentlichung', detail: 'Lies die vorgeschlagenen Änderungen und bestätige die geprüfte Auswahl.', kind: 'share' },
      { label: 'Reader', detail: 'Öffne „Inhalt“ und prüfe den Weg durch die Geschichte. Leser können die Kapitel auch frei durchstöbern.', kind: 'share' },
    ],
    deduct: 'Spielbuch vor Veröffentlichung prüfen',
    caption: 'Wird die Veröffentlichung unterbrochen, lass die Prüfung offen und wiederhole denselben Vorgang. Prüfe vor weiteren Änderungen den „Veröffentlichungsverlauf“.',
  },
  family: { closing: 'Entscheide, was deine Leser erreicht.' },
};

export default {
  id: 'create',
  base: '/engine/create/',
  name: 'Studio',
  theme: { module: 'create' },
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: {
        title: 'Im Studio schreiben und veröffentlichen',
        description: 'Probiere eine Entscheidung in einem Spielbuch aus, verfolge ein Kapitel vom Entwurf bis zur Veröffentlichung und sieh, wie du ein neues Ende veröffentlichst, während eine frühere Korrektur privat bleibt.',
      },
    },
  ],
  strings,
} satisfies MiniSite<CreateStrings>;
