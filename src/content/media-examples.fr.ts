import type { PartId } from './schema';

// Fictional examples shared by the episode and reading guides to The Tide Ledger.
export const cues = {
  action: 'Suivre la chanson',
  title: 'Deux scènes, une mélodie.',
  episode: 'The Tide Ledger · Épisode 8',
  intro: 'Comparez les mentions de « Low Tide » au début et à la fin de la traversée.',
  scenes: [
    {
      time: '02:14', title: 'Le bateau part',
      sound: 'Un piano résonne sur fond de cloches du port.',
      credit: 'Composition seule',
      evidence: 'Le relevé musical nomme l’air. L’interprète reste inconnu.',
    },
    {
      time: '18:32', title: 'Le bateau arrive',
      sound: 'La même mélodie résonne sur l’autre rive.',
      credit: 'Enregistrement identifié',
      evidence: 'Le générique de fin cite le Quay Trio. Le livret de l’album place leur prise en quatrième piste.',
    },
  ],
  conclusion: 'Un enregistrement est confirmé. Un auditeur disposant d’une source sur la première interprétation pourrait aider à identifier l’autre.',
  link: 'Vérifier les attributions',
};

export const readingRoutes = {
  series: 'The Tide Ledger · Tome 3',
  title: 'Choisissez un chapitre après l’épisode huit.',
  intro: 'Le dernier épisode atteint le chapitre 12, puis revient au chapitre 10 pour la dernière scène. Quelle partie voulez-vous lire en premier ?',
  choices: [
    { chapter: 11, label: 'Lire le récit manquant', note: 'Commencez au chapitre 11 pour suivre le peintre dans les terres. Vous pouvez passer l’arrivée déjà connue du chapitre 12 et retrouver le récit au 13.' },
    { chapter: 13, label: 'Poursuivre après la saison', note: 'Commencez au chapitre 13. Le bateau est arrivé et le phare est le premier lieu que la saison ne montre jamais.' },
  ],
  start: 'Commencer ici',
  link: 'Comparer les scènes',
};

export const bookNotes: Partial<Record<PartId, string>> = {
  identity: 'Cherchez un titre traduit et vérifiez l’auteur d’origine avant d’enregistrer l’œuvre.',
  editions: 'Comparez les sommaires du feuilleton et du livre de poche. Un chapitre peut changer de place ou apparaître deux fois.',
  credits: 'Découvrez qui a traduit cette édition et retrouvez les autres livres de cette personne.',
  relations: 'Remontez de l’adaptation au tome dont elle s’inspire.',
  progress: 'Gardez votre place dans l’exemplaire que vous lisez. Un ami qui ouvre la même édition voit sa propre progression.',
  ratings: 'Vérifiez si une critique porte sur l’histoire ou les mots d’une traduction précise.',
  wiki: 'Citez la page de votre exemplaire pour proposer une correction.',
  lists: 'Organisez un club de lecture en ajoutant deux fois le livre, avec un point d’arrêt différent chaque semaine.',
};
