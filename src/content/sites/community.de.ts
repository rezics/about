import type { MiniSite } from '../schema';
import type { CommunityStrings } from './community';

const strings: CommunityStrings = {
  contentsLabel: 'Auf dieser Seite',
  hero: {
    headline: ['Andere lesen', 'mit.'],
    lede: 'Sprich über eine Seite, die du liebst. Lerne Menschen kennen, mit denen du dein nächstes Buch lesen möchtest.',
    example: 'Dein Club hält den letzten Zug für leer. Ein Leser sieht einen Fahrgast. Bringt beide Ausgaben ins Gespräch.',
  },
  person: {
    label: 'Antworten',
    headline: 'Antworte auf die Zeile, die dich umgestimmt hat.',
    lead: 'Mitten in der Diskussion erwähnt jemand ein Detail, das dir entgangen ist. Halte fest, wo du den Austausch wiederfindest.',
    facts: [
      { title: 'Vorherigen Beitrag lesen', body: 'Öffne den Beitrag, auf den die Antwort sich bezieht. Vielleicht geht es darin um den Fortsetzungsroman, während du das Taschenbuch hast.' },
      { title: 'Antwort auswählen', body: 'Wähle, wem du antworten möchtest, und prüfe, ob du antworten darfst.' },
      { title: 'Textstelle zitieren', body: 'Markiere eine Zeile und wähle „In Antwort zitieren“. Das Zitat verweist auf die Fassung, die du gelesen hast.' },
      { title: 'Seitenzahl angeben', body: 'Nenne neben der Seite deine Ausgabe, damit andere den Text prüfen können.' },
      { title: 'Stelle merken', body: 'Markiere unter „Beitragsdetails“, wo du aufgehört hast. „Weiterlesen“ bringt dich zu diesem Beitrag zurück.' },
    ],
  },
  lead: {
    label: 'Diskussion',
    headline: 'Wähle, wo du fragst.',
    lead: 'Ein Realm ist eine Community mit eigenen Mitgliedern und Regeln. Du kannst auch im allgemeinen Forum „Global“ eine Diskussion beginnen. Probiere unten beide Ziele aus.',
    specimen: {
      toggleLabel: 'Wähle einen Ort für diese Beispieldiskussion',
      toggle: ['Global', 'Night Train Club'],
      you: 'Frag Leser aus ganz REZICS. Öffne „Diskussionen“, um den Gesprächsfaden im allgemeinen Forum zu finden.',
      realm: 'Frag den Club in seinem Realm. Dort gelten die Clubregeln und manche Leser müssen vielleicht zuerst beitreten.',
      follow: 'Diskussion folgen',
      post: '„Wer steigt auf Seite 217 aus dem Zug?“',
      caption: 'Nur ein Beispiel. Wenn du hier ein Forum wählst, bleibt die Frage unveröffentlicht.',
    },
    facts: [
      { title: 'Beim Buch beginnen', body: 'Öffne „Diskussion“ und prüfe das Ziel. Eine Buchseite kann Diskussionen aus mehreren Communitys zeigen.' },
      { title: 'Beide Ausgaben verlinken', body: 'Füge die passenden Einträge als Subjects zum ersten Beitrag hinzu. So gelangen Leser von verschiedenen Orten aus zum selben Gespräch.' },
      { title: 'Ende schützen', body: 'Markiere Spoiler vor der Veröffentlichung. Verrate die Überraschung nicht im Titel.' },
      { title: 'Entwurf behalten', body: 'Wenn du im Taschenbuch nachsehen musst, speichere deinen Entwurf und prüfe bei deiner Rückkehr die Clubregeln.' },
    ],
    note: 'Ein Link in einer Antwort gibt Lesern Kontext. Um zu ändern, welche Einträge zur Diskussion führen, bearbeite, sofern möglich, die verknüpften Subjects im ersten Beitrag.',
  },
  realm: {
    label: 'Realms',
    headline: 'Finde Menschen, die so lesen wie du.',
    lead: 'Ein Club liest jede Woche ein Kapitel. Ein anderer vergleicht nach der Lektüre Übersetzungen. Jeder kann eigene Spoilerregeln festlegen.',
    facts: [
      { title: 'Erst umsehen', body: 'Öffne im Realms-Verzeichnis die Seite „Über uns“ der Gruppe und lies ihre jüngsten Diskussionen.' },
      { title: 'Beitreten', body: 'Prüfe, ob die Gruppe offen ist. Steht eine Anfrage aus, prüfe vor einem neuen Versuch deine Mitgliedschaft.' },
      { title: 'Roman suchen', body: 'Hat der Club ein Lexikon, öffne „Werke“ und wähle das Buch, um passende Diskussionen zu finden.' },
      { title: 'Frage stellen', body: 'Beginne eine Diskussion im Realm. Wähle das Buch auch dann, wenn es im Clubregal fehlt.' },
      { title: 'Lesereihenfolge teilen', body: 'Nimm dasselbe Buch zweimal in eine Sammlung auf und lege für jedes Treffen eine eigene Stelle fest, bis zu der ihr lest.' },
      { title: 'Gruppe gründen', body: 'Erstelle einen Realm, wenn du Mitgliedschaft und Moderation brauchst. Eine einzelne Diskussion kannst du in „Global“ beginnen.' },
    ],
  },
  leave: {
    statement: 'Beim Austritt aus einem Club kannst du den Zugriff auf seine Diskussionen verlieren.',
    sub: 'Prüfe in der Bibliothek „Gefolgt“, wenn du auch keine Neuigkeiten mehr erhalten möchtest.',
  },
  ratings: {
    label: 'Rezensionen',
    headline: 'Eine Bewertung braucht eine Frage.',
    lead: [
      'Du hast den Roman geliebt, fandest die Dialoge aber schwer verständlich. Beantworte dazu zwei getrennte Fragen.',
      'In einer Rezension kannst du beide Bewertungen erläutern. Wähle „Global“ oder einen Realm, dem du angehörst. Du kannst eine Rezension auch eigenständig veröffentlichen.',
    ],
    figures: [
      { value: '8', unit: 'insgesamt', body: 'Deine Bewertung des Romans. Wenn du später eine andere Antwort änderst, bleibt diese erhalten.' },
      { value: '6', unit: 'für Dialoge', body: 'Deine Antwort auf eine eigene Frage des Clubs zur Sprache der Figuren.' },
      { value: '5', unit: 'gültige Stimmen', body: 'Die Mindestzahl für einen Durchschnittswert zu einem Werk bei einer bestimmten Frage in einer Gruppe.' },
    ],
    note: 'Diese Bewertungen sind Beispiele. Eine private Antwort auf eine gemeinsame Frage kann anonym mitzählen. „In Rezension anzeigen“ macht die gewählte Bewertung für die Leser der Rezension sichtbar.',
  },
  follow: {
    label: 'Folgen',
    headline: 'Wähle, was dich zurückbringt.',
    lead: 'Folge dem Autor für seine Beiträge, dem Roman für Diskussionen oder dem Club für seine Aktivitäten. Ändere deine Auswahl in der Bibliothek unter „Gefolgt“.',
    facts: [
      { title: 'Ein Autor', body: 'Prüfe den Benutzernamen, bevor du jemandem mit einem vertrauten Namen folgst.' },
      { title: 'Das Buch', body: 'Lies, was andere sagen, auch wenn du ihnen nicht einzeln folgst.' },
      { title: 'Der Club', body: 'Bleib über einen Realm auf dem Laufenden. Für interne Diskussionen brauchst du weiterhin Zugriff.' },
      { title: 'Ein Leseführer', body: 'Folge einer Sammlung, ohne deinen eigenen Lesefortschritt zu ändern.' },
      { title: 'Eine Website', body: 'Folge der Zone, um die Clubseiten in deiner Seitenleiste wiederzufinden.' },
      { title: 'Eine Antwort', body: 'Finde eine direkte Antwort im Posteingang und öffne genau diesen Beitrag in der Diskussion.' },
    ],
  },
  feed: {
    label: 'Feeds',
    headline: 'Schaffe Platz für die Autoren, denen du folgst.',
    lead: 'Behalte neben deinen üblichen Entdeckungen einen Feed mit Autorenneuigkeiten. Hefte einen Favoriten an die Seitenleiste oder setze ihn als ersten Tab auf die Startseite.',
    facts: [
      { title: 'Quellen prüfen', body: 'Wähle in den Feeds „Autoren“. „Quellen“ listet die Autoren auf. „Aktivität“ zeigt ihre Veröffentlichungen.' },
      { title: 'Startseite neu ordnen', body: 'Setze unter „Startseiten-Tabs bearbeiten“ einen Feed für deinen nächsten Besuch an die erste Stelle.' },
      { title: 'Der Reihe nach lesen', body: 'Wähle unter „Autorenneuigkeiten“ die Option „Älteste zuerst“ und markiere, wo du in einer Reihe aufgehört hast.' },
      { title: 'Änderung ausprobieren', body: 'Mit „Feed anpassen“ kannst du ein Thema in einem eigenen Tab halten. Probiere die Änderung eine Sitzung lang aus, bevor du sie speicherst.' },
    ],
  },
  recognition: {
    label: 'Posteingang',
    headline: 'Der Club hat ein weiteres Exemplar gefunden.',
    lead: 'Eine Antwort bringt dich zur Textstelle zurück. Markiere die Nachricht danach als gelesen. Für die erste Version sind Benachrichtigungen in der App zu Antworten, Erwähnungen und Moderationsentscheidungen geplant.',
  },
  family: { closing: 'Gib deiner Lesegruppe ein Zuhause.' },
};

export default {
  id: 'community',
  base: '/engine/community/',
  name: 'Communitys',
  theme: { module: 'community' },
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: {
        title: 'Communitys in REZICS',
        description: 'Wähle ein Forum, tritt einem Realm bei, vergleiche Bewertungen oder gründe eine Lesegruppe. Folge Autoren und Büchern und entscheide, welche Neuigkeiten auf der Startseite erscheinen.',
      },
    },
  ],
  strings,
} satisfies MiniSite<CommunityStrings>;
