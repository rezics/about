import type { MiniSite } from '../schema';
import type { TrustStrings } from './trust';

const strings: TrustStrings = {
  contentsLabel: 'Auf dieser Seite',
  hero: {
    headline: ['Woher der', 'Name stammt.'],
    lede: 'Geh zurück zur gedruckten Seite. Prüfe die Angabe und hinterlege die Quelle für alle, die nach dir kommen.',
    example: 'Dein Taschenbuch nennt zwei Übersetzer. Der Katalog nennt einen. Finde heraus, was die Belege stützen, und schlage eine Korrektur vor.',
  },
  marks: {
    label: 'Quellen',
    headline: 'Beginne mit dem Titelblatt.',
    lead: 'Eine Person hat den Roman übersetzt, eine andere das Zusatzkapitel. Prüfe, wer an welchem Text gearbeitet hat, um beide zu nennen.',
    facts: [
      { title: 'Ausgabe bestimmen', body: 'Prüfe ISBN, Sprache, Verlag und Druck. Eine spätere Ausgabe kann ein Kapitel ergänzen.' },
      { title: 'Angabe lesen', body: 'Suche unter „Details“ den Übersetzer und wähle „Warum dieser Wert?“, um die Verweise zu prüfen.' },
      { title: 'Abdeckung prüfen', body: 'Öffne unter „Quellen“ die „Abdeckung“. Suche die Belege für genau diese Mitwirkung.' },
      { title: 'Original lesen', body: 'Eine Verlagsseite kann den Übersetzer des Romans nennen und den Ausklang unerwähnt lassen.' },
      { title: 'Kapitel ansehen', body: 'Prüfe die gedruckte Angabe neben „The Passenger“. Vielleicht steht dort ein Pseudonym.' },
      { title: 'Zweifel zulassen', body: 'Tragen zwei Personen denselben Namen, prüfe ihre anderen Mitwirkungen, bevor du eine mit diesem Kapitel verknüpfst.' },
    ],
  },
  imports: {
    label: 'Wiki',
    headline: 'Nenne den zweiten Übersetzer.',
    lead: 'Ordne den Beleg dem Eintrag zu, den er beschreibt. Eine Aussage zum Ausklang gehört zu diesem Kapitel in der passenden Ausgabe.',
    facts: [
      { title: 'Eintrag finden', body: 'Kehre vom Buch zum Kapitel zurück. Suche einen passenden Eintrag, bevor du einen fehlenden hinzufügst.' },
      { title: 'Änderung vorschlagen', body: 'Melde dich an und wähle neben der Angabe „Korrektur vorschlagen“. Vergleiche die aktuelle Nennung mit deinem Exemplar.' },
      { title: 'Gelesenes belegen', body: 'Gib Ausgabe und Seite an. Bewahre neben der zugeordneten Person die gedruckte Schreibweise ihres Namens.' },
      { title: 'Vorschlag prüfen', body: 'Prüfe, ob die Änderung die Übersetzerangabe für das übrige Buch unberührt lässt.' },
      { title: 'Entscheidung verfolgen', body: 'Sende den Vorschlag ab und bewahre die Bestätigung auf. Öffne die Änderung erneut unter „Vorschlagsstatus“ oder „Verlauf“.' },
      { title: 'Fehler korrigieren', body: 'Hast du den falschen Druck zitiert, suche auf der Bestätigung nach „Beitrag zurückziehen“.' },
    ],
  },
  humans: {
    label: 'Moderation',
    trail: {
      label: 'Beispiel einer Spoilermeldung durch einen Leser',
      stages: ['Reader', 'Moderator', 'Autor'],
    },
    headline: 'Eine umstrittene Mitwirkung und ein Regelverstoß erfordern unterschiedliche Reaktionen.',
    lead: 'Nutze das Wiki für sachliche Korrekturen. Verrät jemand in einer spoilerfreien Diskussion das Ende, melde die betreffende Antwort zur Prüfung.',
    facts: [
      { title: 'Antwort wählen', body: 'Öffne „Melden“. Wähle, falls angeboten, die passende Communityregel und erkläre, wo der Spoiler steht.' },
      { title: 'Wortlaut prüfen', body: 'Der Moderator gleicht die Antwort mit der Regel ab und entscheidet, ob er eingreift.' },
      { title: 'Entscheidung lesen', body: 'Prüfe im Posteingang den Grund und mögliche Fristen. Ist ein Einspruch möglich, erkläre, was erneut geprüft werden sollte.' },
      { title: 'Meldung wieder öffnen', body: 'Wer die Meldung eingereicht hat, kann unter „Meine Meldungen“ die Bestätigung prüfen, auch wenn die Antwort nicht mehr verfügbar ist.' },
      { title: 'Einspruch wieder öffnen', body: 'Der Autor kann die Entscheidung erneut öffnen, um das Ergebnis zu prüfen. Den Einspruch bearbeitet die Gruppe, die für die ursprüngliche Maßnahme verantwortlich war.' },
    ],
  },
  numbers: {
    label: 'Belege',
    headline: 'Zähle die Quellen hinter der Aussage.',
    lead: 'Ein langes Literaturverzeichnis kann auf einem einzigen Beleg beruhen. Verfolge dieses Beispiel bis zur gedruckten Angabe.',
    figures: [
      { value: '1', unit: 'Roman', body: 'Die Geschichte erscheint als Fortsetzungsroman und später im Druck.' },
      { value: '2', unit: 'Ausgaben', body: 'Nur das Taschenbuch enthält die zusätzliche Szene.' },
      { value: '2', unit: 'Übersetzer', body: 'Einer übersetzte den Fortsetzungsroman, der andere den Ausklang.' },
      { value: '3', unit: 'Artikel', body: 'Alle wiederholen die Verlagsankündigung zum Fortsetzungsroman.' },
      { value: '1', unit: 'Ankündigung', body: 'Alle drei Artikel stützen sich für die erste Nennung auf dieselbe Quelle.' },
      { value: '1', unit: 'gedruckte Angabe', body: 'Der Ausklang selbst nennt auf Seite 217 den zweiten Übersetzer.' },
    ],
    note: 'Die Artikel helfen, die erste Übersetzung zurückzuverfolgen. Öffne für die zweite das Taschenbuch.',
  },
  views: {
    label: 'Verschiedene Ansichten',
    headline: 'Zwei Clubs können dieselben Belege unterschiedlich deuten.',
    lead: '„Global“ ist die gemeinsame Auswahl der Wiki-Angaben. Ein Realm kann eine eigene redaktionelle Ansicht wählen. Prüfe vor einem Änderungsvorschlag, welche Ansicht du liest.',
    facts: [
      { title: 'Der gemeinsame Eintrag', body: 'Der Katalog verknüpft beide Ausgaben mit demselben Roman.' },
      { title: 'Ein Club', body: 'Eine Diskussionsgruppe kann für den Namen des Übersetzers die gemeinsame Auswahl übernehmen.' },
      { title: 'Ein anderer Club', body: 'Ein Übersetzerkreis bevorzugt vielleicht eine andere belegte Schreibweise.' },
      { title: 'Ein angenommener Vorschlag', body: 'Ein Redakteur kann Belege annehmen, bevor er einen anderen Wert zur Anzeige auswählt.' },
      { title: 'Ein fehlendes Feld', body: 'Eine Gruppe kann ein Feld in ihrer Ansicht ausblenden. In einer anderen Ansicht bleibt es vielleicht sichtbar.' },
      { title: 'Eine neue Frage', body: 'Diskutiere, wie die zweite Übersetzung das Ende verändert. In einer Rezension kannst du deine eigene Lesart erklären.' },
    ],
  },
  privacy: {
    label: 'Private Notizen',
    headline: 'Teile den Fund deiner Wahl.',
    facts: [
      { title: 'Memo schreiben', body: 'Speichere unter „Notizen“ einen privaten Gedanken und verlinke das Buch. Das Memo bleibt auch mit dem Link privat.' },
      { title: 'Argument entwickeln', body: 'Wähle ein nicht geteiltes Notizbuch. Füge nur die benötigte Stelle aus dem Memo in eine neue Notiz ein.' },
      { title: 'Belege vergleichen', body: 'Wähle unter „Recherche“ veröffentlichte Textstellen. Markiere jede als stützend, widersprechend oder nicht eindeutig.' },
      { title: 'Verweis behalten', body: 'Zitiere eine gespeicherte Fassung, wenn der genaue Wortlaut zählt. Ein dynamischer Link folgt späteren Änderungen.' },
      { title: 'Fassung veröffentlichen', body: 'Prüfe die gewählte Notiz und ihre Links. Deine anderen privaten Entwürfe bleiben von der Veröffentlichung ausgenommen.' },
      { title: 'Ergebnis lesen', body: 'Öffne die veröffentlichte Notiz als Leser. Wer einem Verweis folgt, braucht weiterhin Zugriff auf die Quelle.' },
    ],
  },
  family: { closing: 'Schlage im Wiki eine Korrektur vor.' },
};

export default {
  id: 'trust',
  base: '/engine/trust/',
  name: 'Quellen und Prüfung',
  theme: { module: 'trust' },
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: {
        title: 'Quellen und Prüfung in REZICS',
        description: 'Prüfe die Belege für eine Mitwirkung, reiche eine Wiki-Korrektur ein und verfolge ihre Prüfung. Erfahre, wann du einen Beitrag meldest und wie du ausgewählte Notizen teilst.',
      },
    },
  ],
  strings,
} satisfies MiniSite<TrustStrings>;
