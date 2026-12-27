import type { MiniSite } from '../schema';
import type { RoadmapStrings } from './roadmap';

export default {
  id: 'roadmap',
  base: '/roadmap/',
  name: 'Roadmap',
  pages: [
    {
      slug: '',
      label: 'Übersicht',
      meta: {
        title: 'Die REZICS-Roadmap',
        description: 'Bücher und gehostete Romane stehen im Mittelpunkt der ersten öffentlichen Version. Sieh, was Leser, Autoren und Lesegruppen erwarten können und welche Ideen noch geprüft werden.',
      },
    },
  ],
  strings: {
    hero: {
      headline: 'Bücher kommen zuerst.',
      lede: 'REZICS ist in Entwicklung. In der ersten öffentlichen Version sollst du Bücher finden, verfügbare Kapitel lesen und eigene veröffentlichen können.',
      alt: 'Ein langer Streifen anthrazitfarbenen Papiers rollt sich aus. Darauf folgen farbige Papiermarkierungen aufeinander.',
    },
    order: {
      label: 'Erste öffentliche Version',
      headline: 'Von der ersten Seite bis zum nächsten Besuch.',
      lead: 'Es soll sich lohnen, zu einem Buch zurückzukehren, ob es bei dir im Regal steht oder ein Autor es hier veröffentlicht.',
      steps: [
        { title: 'Deine Ausgabe finden', body: 'Beginne mit Titel oder ISBN. Vergleiche Sprache, Übersetzer und Kapitelreihenfolge mit deinem Exemplar.' },
        { title: 'Lesen oder spielen', body: 'Öffne verfügbare Texte im Reader. Folge in einem Spielbuch einer Entscheidung oder blättere in einem anderen Kapitel, ohne deine gespeicherte Route zu verändern.' },
        { title: 'Lesestelle merken', body: 'Erfasse ein geliehenes Taschenbuch in der Bibliothek. Öffne mit „Weiterlesen“ eine Lesesitzung erneut.' },
        { title: 'Notizen vergleichen', body: 'Halte einen privaten Gedanken fest, schlage eine Wiki-Korrektur vor oder besprich ein Ende mit einer Lesegruppe.' },
        { title: 'Kapitel veröffentlichen', body: 'Schreib im Studio, wähle die gespeicherte Fassung zur Veröffentlichung und prüfe das Ergebnis im Reader.' },
      ],
    },
    further: {
      label: 'Nach dem Start',
      headline: 'Manche Werkzeuge haben einen eigenen Zeitplan.',
      lead: 'Ein Leitfaden kann Funktionen beschreiben, die noch in Entwicklung sind. Folgendes liegt außerhalb der ersten öffentlichen Version.',
      items: [
        { title: 'Bibliothek übertragen', body: 'Der Import von Leseverläufen aus anderen Katalogen und der Export der eigenen Bibliothek sind für eine spätere Version geplant.' },
        { title: 'Weitere Suchmöglichkeiten', body: 'Erweiterte Filter und die Sortierung von Büchern nach den Bewertungen einer bestimmten Community folgen später.' },
        { title: 'Live-Listen in Zones', body: 'Ein Club kann mit selbst verfassten Seiten beginnen. Das Einbetten eines dynamischen Katalogs oder einer Sammlung erfordert eigenen Zugriff.' },
        { title: 'Private Nachrichten', body: 'Die erste Version konzentriert sich auf Diskussionen und Benachrichtigungen im Posteingang. Direktnachrichten bleiben gesperrt.' },
        { title: 'Käufe', body: 'In der Bibliothek kannst du ein vorhandenes Exemplar erfassen. Kasse, Bestellungen und Auszahlungen an Kreative bleiben gesperrt.' },
        { title: 'Vault', body: 'Die gehostete Vault-Beta hat eine eigene Zugangsliste. Ein REZICS-Konto allein reicht dafür nicht aus.' },
      ],
    },
    statement: ['Was könntest du morgen über ein Buch erfahren,', 'das du vor zehn Jahren zu Ende gelesen hast?'],
    promises: {
      label: 'Auf längere Sicht',
      headline: 'Verbindungen, die es zu erkunden lohnt.',
      lead: 'Diese Fragen leiten die Arbeit. Jede braucht Belege, bevor sie Teil eines öffentlichen Produkts werden kann.',
      items: [
        { title: 'Nach dem Abspann', body: 'Eine Serie ordnet zwei Kapitel neu. Wo sollte jemand nach dem Serienende in den Roman einsteigen?' },
        { title: 'Eine vertraute Melodie', body: 'Dieselbe Melodie eröffnet ein Spiel und beschließt einen Film. Hörst du dieselbe Aufnahme oder zwei Darbietungen?' },
        { title: 'Ein anderer Name', body: 'Ein Übersetzer schreibt ein Drehbuch unter einem Pseudonym. Welche Angabe verbindet den Film mit dem Buch in deinem Regal?' },
        { title: 'Eine zweite Meinung', body: 'Zwei Labore bewerten dasselbe Modell unterschiedlich. Haben sie dieselbe Version unter denselben Bedingungen getestet?' },
        { title: 'Ein Ort in der Geschichte', body: 'Drei Städte tragen denselben Namen. Welche steht auf der Karte, die der Originalausgabe beiliegt?' },
      ],
    },
    constant: {
      label: 'Was bleibt',
      headline: 'Bewahre die Details, die das Buch zu deinem gemacht haben.',
      items: [
        { title: 'Die genaue Ausgabe', body: 'In einem späteren Druck kann eine Textstelle wandern. Dein Zitat braucht weiterhin die Seite des gelesenen Exemplars.' },
        { title: 'Belege', body: 'Eine neue Quelle könnte einen alten Streit klären. Leser sollten sehen können, was eine Korrektur stützt.' },
        { title: 'Dein eigenes Regal', body: 'Wenn du ein Buch verschenkst, müssen deine Lesenotizen nicht verloren gehen.' },
        { title: 'Die Sicht des Clubs', body: 'Zwei Gruppen können über dieselbe Geschichte uneins sein und eigene Diskussionen führen.' },
        { title: 'Zugang zum Werk', body: 'Wir möchten mehr Werke direkt anbieten. Die Verfügbarkeit hängt von den Rechten für jede Fassung, Sprache und Region ab.' },
      ],
    },
    closing: 'Sieh, was die erste Version umfasst.',
  },
} satisfies MiniSite<RoadmapStrings>;
