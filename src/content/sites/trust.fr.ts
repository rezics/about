import type { MiniSite } from '../schema';
import type { TrustStrings } from './trust';

const strings: TrustStrings = {
  contentsLabel: 'Contenu de cette page',
  hero: {
    headline: ['À la source', 'd’un nom.'],
    lede: 'Retrouvez la page qui fait foi, vérifiez les crédits et laissez une piste que les autres pourront suivre.',
    example: 'Votre livre de poche nomme deux traducteurs. Le Catalogue en cite un. Vérifiez ce que confirment les sources et proposez une correction.',
  },
  marks: {
    label: 'Sources',
    headline: 'Partez de la page de titre.',
    lead: 'Une personne a traduit le roman. Une autre a traduit le chapitre supplémentaire. Pour citer les deux, vérifiez sur quel texte chacune a travaillé.',
    facts: [
      { title: 'Identifier l’édition', body: 'Vérifiez l’ISBN, la langue, l’éditeur et le tirage. Une édition ultérieure peut ajouter un chapitre.' },
      { title: 'Lire la mention', body: 'Sous Détails, trouvez le traducteur et choisissez Pourquoi cette valeur pour examiner les références.' },
      { title: 'Vérifier la couverture', body: 'Dans Sources, ouvrez Couverture. Cherchez les références qui étayent cette attribution précise.' },
      { title: 'Lire l’original', body: 'Une page de l’éditeur peut nommer le traducteur du roman et ne rien dire de l’épilogue.' },
      { title: 'Examiner le chapitre', body: 'Vérifiez la mention imprimée à côté de « Le passager ». Elle peut employer un pseudonyme.' },
      { title: 'Laisser place au doute', body: 'Si deux personnes portent le même nom, vérifiez leurs autres contributions avant de relier l’une d’elles à ce chapitre.' },
    ],
  },
  imports: {
    label: 'Wiki',
    headline: 'Créditez le second traducteur.',
    lead: 'Joignez la source à la fiche qu’elle décrit. Une affirmation sur l’épilogue concerne ce chapitre dans la bonne édition.',
    facts: [
      { title: 'Trouver la fiche', body: 'Revenez au chapitre depuis le livre. Cherchez une fiche existante avant d’ajouter une entrée manquante.' },
      { title: 'Proposer une modification', body: 'Connectez-vous et choisissez Proposer une correction près de l’information. Comparez l’attribution actuelle à votre exemplaire.' },
      { title: 'Citer ce que vous avez vu', body: 'Donnez l’édition et la page. Gardez le nom imprimé à côté de la personne qu’il désigne.' },
      { title: 'Vérifier la proposition', body: 'Vérifiez que la modification laisse intacte l’attribution du reste du livre.' },
      { title: 'Suivre la décision', body: 'Envoyez la proposition et conservez le reçu. Utilisez État de la proposition ou Historique pour revoir la modification.' },
      { title: 'Corriger une erreur', body: 'Si vous avez cité le mauvais tirage, cherchez Retirer la contribution sur le reçu.' },
    ],
  },
  humans: {
    label: 'Modération',
    trail: {
      label: 'Exemple de signalement d’une révélation par un lecteur',
      stages: ['Lecteur', 'Modérateur', 'Auteur'],
    },
    headline: 'Une attribution contestée et une règle enfreinte demandent des réponses différentes.',
    lead: 'Utilisez le wiki pour corriger un fait. Si quelqu’un dévoile la fin dans une discussion qui l’interdit, signalez la réponse précise pour examen.',
    facts: [
      { title: 'Choisir la réponse', body: 'Ouvrez Signaler. Sélectionnez la règle concernée si elle est proposée et expliquez où se trouve la révélation.' },
      { title: 'Examiner la formulation', body: 'Le modérateur compare la réponse à la règle et décide d’intervenir ou non.' },
      { title: 'Lire la décision', body: 'Dans la boîte de réception, vérifiez le motif et tout délai indiqué. Si un recours est possible, expliquez ce qui mérite un nouvel examen.' },
      { title: 'Revenir à un signalement', body: 'L’auteur du signalement peut ouvrir Mes signalements pour consulter le reçu, même si la réponse devient indisponible.' },
      { title: 'Revenir à un recours', body: 'L’auteur peut rouvrir la décision pour connaître le résultat. Le groupe responsable de la mesure initiale traite le recours.' },
    ],
  },
  numbers: {
    label: 'Sources',
    headline: 'Comptez les sources qui étayent l’affirmation.',
    lead: 'Une longue bibliographie peut reposer sur une seule preuve. Remontez cet exemple jusqu’à la mention imprimée.',
    figures: [
      { value: '1', unit: 'roman', body: 'Le récit paraît en feuilleton, puis sur papier.' },
      { value: '2', unit: 'éditions', body: 'Seul le livre de poche inclut la scène supplémentaire.' },
      { value: '2', unit: 'traducteurs', body: 'L’un a traduit le feuilleton, l’autre l’épilogue.' },
      { value: '3', unit: 'articles', body: 'Chacun reprend l’annonce de l’éditeur sur le feuilleton.' },
      { value: '1', unit: 'annonce', body: 'Les trois articles s’appuient sur une seule source pour cette première attribution.' },
      { value: '1', unit: 'mention imprimée', body: 'L’épilogue lui-même nomme le second traducteur à la page 217.' },
    ],
    note: 'Les articles aident à retrouver la première traduction. Pour vérifier la seconde, ouvrez le livre de poche.',
  },
  views: {
    label: 'Différents points de vue',
    headline: 'Deux clubs peuvent interpréter différemment les mêmes sources.',
    lead: 'Global regroupe les informations communes retenues dans le wiki. Un Realm peut choisir sa propre vue éditoriale. Vérifiez la vue consultée avant de proposer une modification.',
    facts: [
      { title: 'La fiche commune', body: 'Le Catalogue relie les deux éditions au même roman.' },
      { title: 'Un club', body: 'Un groupe de discussion peut reprendre le choix commun pour le nom du traducteur.' },
      { title: 'Un autre club', body: 'Un cercle de traduction peut préférer une autre graphie documentée.' },
      { title: 'Une proposition acceptée', body: 'Un éditeur peut accepter une source avant de choisir une autre valeur à afficher.' },
      { title: 'Un champ manquant', body: 'Un groupe peut masquer un champ dans sa propre vue. Une autre vue peut encore l’afficher.' },
      { title: 'Une nouvelle question', body: 'Ouvrez un fil sur la façon dont la seconde traduction change la fin. Une critique peut exprimer votre propre lecture.' },
    ],
  },
  privacy: {
    label: 'Notes privées',
    headline: 'Partagez la découverte de votre choix.',
    facts: [
      { title: 'Écrire un mémo', body: 'Dans Notes, enregistrez une idée privée et liez le livre. Ce lien laisse le mémo privé.' },
      { title: 'Construire un argument', body: 'Choisissez un carnet non partagé. Insérez uniquement le passage utile du mémo dans une nouvelle note.' },
      { title: 'Comparer les sources', body: 'Dans Recherche, sélectionnez des passages publiés. Indiquez pour chacun s’il confirme, conteste ou laisse ouverte votre hypothèse.' },
      { title: 'Garder une référence', body: 'Citez une révision enregistrée si la formulation exacte compte. Un lien dynamique suit les changements ultérieurs.' },
      { title: 'Publier une révision', body: 'Vérifiez la note choisie et ses liens. Vos autres brouillons privés restent hors de la sélection publiée.' },
      { title: 'Relire le résultat', body: 'Ouvrez la note publiée comme le ferait un lecteur. Suivre une citation exige toujours d’avoir accès à sa source.' },
    ],
  },
  family: { closing: 'Proposez une correction dans le wiki.' },
};

export default {
  id: 'trust',
  base: '/engine/trust/',
  name: 'Sources et vérification',
  theme: { module: 'trust' },
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Sources et vérification dans REZICS',
        description: 'Vérifiez les sources d’une attribution, proposez une correction du wiki et suivez son examen. Découvrez quand signaler une publication et comment partager certaines notes.',
      },
    },
  ],
  strings,
} satisfies MiniSite<TrustStrings>;
