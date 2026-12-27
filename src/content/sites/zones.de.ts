import type { MiniSite } from '../schema';
import type { ZonesStrings } from './zones';

export default {
  id: 'zones',
  base: '/engine/zones/',
  name: 'Zones',
  theme: { module: 'zones' },
  pages: [
    {
      slug: '',
      label: 'Übersicht',
      meta: {
        title: 'Zones für Leser und Clubs',
        description: 'Besuche die Website einer Lesegruppe, finde das Kapitel dieser Woche oder erstelle deinen eigenen Leseführer. Erfahre, was eine Zone teilen kann und welche Diskussionen eine Mitgliedschaft erfordern.',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: 'So funktioniert es',
      headline: 'Erleichtere neuen Lesern den Einstieg.',
      lede: 'Eine Zone ist eine Website für ein Thema oder eine Gruppe. Gib deinem Club eine Startseite, eine Lesereihenfolge und einen Ort, an dem du den Beitritt erklärst.',
      alt: 'Eine Tür führt in ein gefaltetes Papierhaus mit einem farbigen Blatt in jedem Zimmer.',
    },
    routes: {
      label: 'The Night Train Club',
      headline: 'Ein neues Mitglied steigt am Freitag ein.',
      lead: 'Die meisten im Club haben zwölf Kapitel gelesen. Ein neuer Leser will aufholen, ohne das Ende zu erfahren. Schick ihm die Seite für diese Woche.',
      caption: 'Beispielseiten in der Zone eines fiktiven Leseclubs',
      entries: [
        { title: 'Willkommen', path: '/' },
        { title: 'Lesereihenfolge', path: '/reading' },
        { title: 'Diesen Freitag', path: '/reading/friday', depth: 1 },
        { title: 'Welche Ausgabe du mitbringen solltest', path: '/editions' },
        { title: 'Nach dem letzten Kapitel', path: '/ending', note: 'Spoiler' },
        { title: 'So trittst du bei', path: '/join' },
        { title: 'Clubarchiv', path: '/archive' },
      ],
      note: 'Diese Pfade gehören zur Clubwebsite. „Link kopieren“ gibt Besuchern die vollständige Adresse der gespeicherten Seite.',
    },
    templates: {
      label: 'Zone erstellen',
      headline: 'Beginne mit zwei Seiten.',
      lead: 'Eine Begrüßung und ein Leseführer reichen für das erste Treffen. Die erste öffentliche Version konzentriert sich auf selbst verfasste Seiten.',
      steps: [
        { title: 'Website benennen', body: 'Wähle in „Meine Zones“ die Option „Zone erstellen“. Beginne mit „Einfache Seite“ für Überschriften und Text.' },
        { title: 'Besucher begrüßen', body: 'Erkläre, was die Gruppe liest, wie oft ihr euch trefft und wo der Einstieg ist.' },
        { title: 'Leseführer hinzufügen', body: 'Nenne auf einer zweiten Seite den Kapiteltitel und die Stelle, bis zu der ihr lest. Füge die Seite zur Navigation hinzu.' },
        { title: 'Ergebnis lesen', body: 'Speichere die Website. Folge in der gespeicherten Vorschau demselben Weg wie ein neues Mitglied.' },
      ],
      note: 'Speichere eine neue Seite vollständig, bevor du ihren Link verschickst.',
    },
    themes: {
      label: 'Sichtbarkeit',
      headline: 'Wähle, wer die Website besuchen darf.',
      lead: 'Eine Änderung des Publikums einer Zone gilt für alle ihre Seiten. Prüfe deine Wahl vor der Veröffentlichung.',
      items: [
        { title: 'Privat', body: 'Halte die Website privat, während du eine Änderung entwirfst, die du zuerst prüfen möchtest.' },
        { title: 'Nicht gelistet', body: 'Wer einen funktionierenden Link hat, kann die Website besuchen. Lass private Details zum Treffen aus dem Text heraus.' },
        { title: 'Öffentlich', body: 'Teile den Leseführer mit einem breiten Publikum. Prüfe das veröffentlichte Ergebnis als Gast.' },
      ],
    },
    wiki: {
      label: 'Lesereihenfolge',
      headline: 'Ein Buch, zwei Freitage.',
      lead: 'Erstelle unter „Listen“ eine Sammlung mit einem Zeitplan, dem Leser folgen können. Ein Link aus der Zone kann zu diesem öffentlichen Leitfaden führen.',
      items: [
        { title: 'Erstes Treffen', body: 'Füge den Roman hinzu und lege Kapitel zwölf als Leseziel fest. Frag, wer noch auf dem Bahnsteig warten könnte.' },
        { title: 'Zweites Treffen', body: 'Füge dasselbe Buch erneut hinzu. Lege den Ausklang als Leseziel fest und gib diesem Treffen eine eigene Frage.' },
        { title: 'Woche für Woche', body: 'Sieh dir die Liste aus Besuchersicht an. Teile einen Link zum Eintrag dieser Woche, damit Leser bei der richtigen Frage landen.' },
        { title: 'Raum für eine Überraschung', body: 'Leser können eine geplante Frage einblenden, wenn sie bereit sind. Alle mit Zugriff auf den Eintrag können sie lesen.' },
      ],
    },
    shared: {
      label: 'Der Club',
      headline: 'Führt die Diskussion in einem Realm.',
      lead: 'Die Zone erklärt, wie man mitmacht. Der Realm ist die Community mit Mitgliedern, Regeln und Diskussionen. Ein Link im Leitfaden kann zu einer Diskussion führen.',
      more: 'Ein öffentlicher Leitfaden kann auf eine interne Diskussion verweisen. Zum Öffnen brauchen Leser weiterhin Zugriff auf den Realm.',
      alt: 'Zwei gefaltete Papiergebilde stehen mit Abstand auf demselben hellblauen Streifen.',
    },
    log: {
      label: 'Spätere Änderungen',
      headline: 'Das Treffen verschiebt sich auf Samstag.',
      lead: 'Ist die Zone öffentlich oder nicht gelistet, werden gespeicherte Änderungen sofort sichtbar. Stelle die Website vor einer größeren Überarbeitung wieder auf „Privat“.',
      caption: 'Was die Clubleitung nach der Änderung prüft',
      entries: [
        { title: 'Die Website', body: 'Aktualisiere die Begrüßungsseite und die Hinweise für diese Woche.' },
        { title: 'Der Zeitplan', body: 'Ändere das Datum im Sammlungseintrag. Links zu diesem Eintrag führen zum aktualisierten Stand.' },
        { title: 'Das Gespräch', body: 'Informiere die Gruppe im Realm. Wer nur der Zone folgt, übersieht vielleicht eine zugangsbeschränkte Antwort.' },
      ],
      items: [
        { title: 'Eine einzelne Seite teilen', body: 'Öffne die gespeicherte Seite und wähle „Link kopieren“.' },
        { title: 'Auf dem Laufenden bleiben', body: 'Folge der Zone. Nach der Anmeldung findest du die Zones, denen du folgst, in der Seitenleiste.' },
        { title: 'Eine Live-Liste anzeigen', body: 'Eingebettete Sammlungen, gespeicherte Suchen und dynamische Katalogergebnisse erfordern eigenen Zugriff über die erste öffentliche Version hinaus.' },
      ],
    },
    closing: 'Erstelle einen Leitfaden für das nächste neue Mitglied.',
  },
} satisfies MiniSite<ZonesStrings>;
