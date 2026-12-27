import type { MiniSite } from '../schema';
import type { CreateStrings } from './create';

const strings: CreateStrings = {
  contentsLabel: 'Contenu de cette page',
  hero: {
    headline: 'Écrivez le prochain chapitre.',
    lede: 'Créez un livre privé dans Studio. Écrivez une fin ou laissez le lecteur décider de ce qui se passe à l’arrivée du dernier train.',
    imageAlt: 'Une reliure sombre retient des pages pliées aux bords colorés.',
  },
  writing: {
    label: 'Premier jet',
    headline: 'Commencez par la scène que vous imaginez.',
    lead: 'Un chef de gare entend un coup de sifflet longtemps après le départ du dernier train. Vous pouvez écrire cette scène avant de connaître le titre du premier chapitre.',
    facts: [
      { title: 'Créer un livre privé', body: 'Choisissez Nouveau livre dans Studio. Donnez-lui un titre provisoire et une introduction, puis vérifiez la licence.' },
      { title: 'Enregistrer la scène', body: 'Choisissez Nouveau chapitre et écrivez quelques lignes. Enregistrer le brouillon conserve cette version dans Brouillons de chapitres.' },
      { title: 'Retrouver la scène', body: 'Cherchez « sifflet » dans vos brouillons enregistrés. La recherche inclut les chapitres encore absents du plan.' },
      { title: 'Revenir à une phrase précédente', body: 'Dans Historique des versions, comparez les passages. Copiez le texte antérieur dans votre brouillon de travail pour le réviser.' },
      { title: 'Lire avant de classer', body: 'Prévisualisez le chapitre. La scène enregistrée reste privée pendant que vous choisissez sa place.' },
    ],
  },
  world: {
    label: 'Livres-jeux',
    headline: 'Laissez le lecteur ouvrir la grille.',
    lead: 'Un livre-jeu peut mémoriser une décision et modifier un passage ultérieur. Essayez un choix dans ce court exemple.',
    facts: [
      { title: 'Déverrouiller la grille', body: 'Une fillette s’avance sur le quai. « Vous avez tenu votre promesse », dit-elle.' },
      { title: 'Sonner la cloche', body: 'Le contrôleur répond par deux brefs coups de sifflet. Une fenêtre coulisse.' },
      { title: 'Ne pas bouger', body: 'Le train s’éloigne. Une enveloppe à votre nom repose entre les rails.' },
      { title: 'Écrire le choix', body: 'Insérez un choix du lecteur dans la scène. Chaque option peut poursuivre la scène ou mener à un autre chapitre.' },
      { title: 'Mémoriser le choix', body: 'Mémorisez l’option choisie. Utilisez ensuite un passage conditionnel pour faire revenir la fillette, le coup de sifflet ou l’enveloppe.' },
      { title: 'Essayer les deux chemins', body: 'Choisissez Tester le brouillon. Revenez à la grille et essayez un autre chemin avant d’enregistrer le chapitre.' },
    ],
  },
  chapters: {
    label: 'Plan',
    headline: 'Donnez une place à la scène.',
    lead: 'Vous avez appelé le brouillon « Coup de sifflet ». Pour le sommaire, vous préférez « Le passager ». Gardez les deux titres.',
    facts: [
      { title: 'Ajouter la version enregistrée', body: 'Relisez le texte et la licence. Donnez au chapitre son titre public et ajoutez-le à la fin du plan privé.' },
      { title: 'Modifier l’ordre', body: 'Ouvrez Modifier le plan pour placer la scène après la fermeture de la gare par le chef de gare.' },
      { title: 'Essayer une révision', body: 'Réécrivez la dernière phrase et enregistrez-la. Le plan utilise toujours votre version précédente.' },
      { title: 'Choisir la nouvelle version', body: 'Examinez la modification du plan, comparez les deux passages et confirmez celui que vous voulez.' },
      { title: 'Tester le parcours', body: 'Pour une histoire interactive, suivez chaque choix et vérifiez que chaque destination figure dans le plan.' },
    ],
  },
  editions: {
    label: 'Publication',
    specimen: {
      label: 'Exemple de feuilleton avant publication',
      items: [
        { title: 'Plan privé', value: '13', unit: 'chapitres', note: 'Une nouvelle fin et une correction du chapitre quatre.' },
        { title: 'Exemplaire du lecteur', value: '12', unit: 'chapitres', note: 'Le quatrième chapitre est encore dans sa version initiale.' },
      ],
      caption: 'Publier le chapitre treize seul garde privée la correction du chapitre quatre.',
    },
    headline: 'Publiez uniquement la nouvelle fin.',
    lead: 'Vos lecteurs attendent le chapitre treize. Vous hésitez encore sur une modification du chapitre quatre. Choisissez quelle part du livre publier.',
    facts: [
      { title: 'Ajouter un chapitre', body: 'Choisissez Vérifier un chapitre avant publication. Sélectionnez le nouveau chapitre et relisez précisément ce texte enregistré.' },
      { title: 'Vérifier sa position', body: 'Confirmez son emplacement, y compris les éventuels titres des parties et les versions linguistiques jointes.' },
      { title: 'Vérifier le résultat', body: 'Ouvrez Lire depuis l’instantané publié. Suivez le lien du chapitre pour voir ce qu’un lecteur peut ouvrir.' },
      { title: 'Corriger un chapitre', body: 'Quand le chapitre quatre sera prêt, remplacez sa révision publique. Vérifiez la version actuelle avant de confirmer.' },
      { title: 'Déplacer ou renommer', body: 'Remplacez le sommaire pour déplacer un chapitre ou changer son titre publié.' },
      { title: 'Remplacer tout le livre', body: 'Sélectionnez tous les chapitres destinés aux lecteurs. Vérifiez les omissions et les changements avant de publier.' },
    ],
    note: 'À la première publication, diffusez d’abord l’introduction du livre. Vous pouvez la partager pendant que tous les chapitres restent privés.',
  },
  copyright: {
    statement: 'Un chapitre peut naître d’un essai.',
    sub: 'Dans un livre, il ouvre le récit. Dans un autre, il suit le dénouement.',
  },
  rights: {
    label: 'Contributeurs',
    headline: 'Invitez un autre auteur dans le livre.',
    lead: 'Un ami a écrit une publication sur le chemin de fer qui a inspiré votre récit. Vous voulez l’inclure en postface.',
    facts: [
      { title: 'Choisir le texte', body: 'Choisissez la version enregistrée exacte de la publication. L’essai garde son auteur d’origine.' },
      { title: 'Convenir de l’usage', body: 'Pour une publication privée, son auteur autorise l’utilisation de cette version dans ce livre.' },
      { title: 'Placer l’essai', body: 'Donnez-lui un titre dans le plan et placez-le après le dernier chapitre.' },
      { title: 'Envisager une correction', body: 'Si l’auteur révise la publication, décidez si vous souhaitez choisir la nouvelle version pour le livre.' },
      { title: 'Fin de l’accès', body: 'Si l’auteur retire son autorisation, les lecteurs peuvent perdre l’accès à l’essai même dans une version antérieure.' },
      { title: 'Continuer à écrire', body: 'Vos propres chapitres restent indépendants de l’autorisation d’utiliser la postface.' },
    ],
  },
  sell: {
    label: 'Traduction',
    headline: 'Préservez les choix dans une autre langue.',
    lead: 'Même traduit autrement, le mot « grille » doit mener le lecteur à la même fillette. Vérifiez le parcours et la formulation.',
    facts: [
      { title: 'Choisir la source', body: 'Dans un brouillon de chapitre pour la nouvelle langue, ouvrez Traduire et choisissez le chapitre et la langue sources.' },
      { title: 'Compléter les lacunes', body: 'Complétez les lignes marquées À traduire. Vérifiez les suppressions avant d’appliquer les modifications.' },
      { title: 'Vérifier les choix', body: 'Vérifiez que chaque option traduite conserve les règles et la destination prévues.' },
      { title: 'Distinguer les répétitions', body: 'Si deux chapitres ont le même titre, comparez leurs positions dans le plan.' },
      { title: 'Joindre le brouillon', body: 'Enregistrez la traduction. Ouvrez Langues du texte du chapitre sur le chapitre original pour joindre cette version.' },
      { title: 'Lire les deux parcours', body: 'Jouez la scène dans les deux langues. Relisez chaque texte joint avant de le publier.' },
    ],
  },
  account: {
    label: 'Dernière vérification',
    headline: 'Parcourez une dernière fois le livre.',
    lead: 'Vérifiez le parcours que vous allez proposer. Une version jouable et une édition en lecture seule peuvent provenir du même manuscrit.',
    rows: [
      { label: 'Introduction', detail: 'Vérifiez le titre publié, l’introduction et les éventuels liens vers le Catalogue.', kind: 'paid' },
      { label: 'Chapitres', detail: 'Incluez tous les chapitres accessibles par un choix.', kind: 'deduct' },
      { label: 'Point de départ', detail: 'Choisissez l’occurrence exacte du chapitre où commence la partie.', kind: 'deduct' },
      { label: 'Premier choix', detail: 'Vérifiez qu’un nouveau joueur peut choisir sans point ni indice.', kind: 'deduct' },
      { label: 'Langues', detail: 'Vérifiez les versions jointes et les éventuels changements de destination.', kind: 'net' },
      { label: 'Édition', detail: 'Lisez les modifications proposées et confirmez la sélection vérifiée.', kind: 'share' },
      { label: 'Lecteur', detail: 'Ouvrez Sommaire et vérifiez le parcours narratif. Les lecteurs peuvent aussi parcourir librement les chapitres.', kind: 'share' },
    ],
    deduct: 'Vérifier la publication d’un livre-jeu',
    caption: 'Si la publication s’interrompt, gardez l’écran de vérification ouvert et réessayez la même opération. Consultez Historique des publications avant une autre modification.',
  },
  family: { closing: 'Choisissez ce qui parvient à vos lecteurs.' },
};

export default {
  id: 'create',
  base: '/engine/create/',
  name: 'Studio',
  theme: { module: 'create' },
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Écrire et publier dans Studio',
        description: 'Essayez un choix dans un livre-jeu, suivez un chapitre du brouillon à la publication et découvrez comment publier une nouvelle fin en gardant privée une correction antérieure.',
      },
    },
  ],
  strings,
} satisfies MiniSite<CreateStrings>;
