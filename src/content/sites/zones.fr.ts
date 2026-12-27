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
      label: 'Vue d’ensemble',
      meta: {
        title: 'Zones pour lecteurs et clubs',
        description: 'Visitez le site d’un groupe de lecture, trouvez le chapitre de la semaine ou créez votre guide. Découvrez ce qu’une Zone peut partager et quelles discussions exigent une adhésion.',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: 'Fonctionnement',
      headline: 'Offrez un point d’entrée aux nouveaux lecteurs.',
      lede: 'Une Zone est un site dédié à un sujet ou à un groupe. Donnez à votre club une page d’accueil, un ordre de lecture et un espace pour expliquer comment adhérer.',
      alt: 'Une porte mène dans une maison de papier plié avec une feuille colorée dans chaque pièce.',
    },
    routes: {
      label: 'The Night Train Club',
      headline: 'Un nouveau lecteur commence vendredi.',
      lead: 'La plupart des membres du club ont lu douze chapitres. Un nouveau lecteur veut les rattraper sans découvrir la fin. Envoyez-lui la page de la semaine.',
      caption: 'Exemples de pages dans la Zone d’un club de lecture fictif',
      entries: [
        { title: 'Bienvenue', path: '/' },
        { title: 'Ordre de lecture', path: '/reading' },
        { title: 'Ce vendredi', path: '/reading/friday', depth: 1 },
        { title: 'Quelle édition apporter', path: '/editions' },
        { title: 'Après le dernier chapitre', path: '/ending', note: 'Divulgâchage' },
        { title: 'Comment adhérer', path: '/join' },
        { title: 'Archives du club', path: '/archive' },
      ],
      note: 'Ces chemins appartiennent au site du club. Copier le lien donne au visiteur l’adresse complète de la page enregistrée.',
    },
    templates: {
      label: 'Créer une Zone',
      headline: 'Commencez par deux pages.',
      lead: 'Un mot de bienvenue et un guide de lecture suffisent pour la première rencontre. La première version publique privilégie les pages que vous rédigez vous-même.',
      steps: [
        { title: 'Nommer le site', body: 'Dans Mes Zones, choisissez Créer une Zone. Commencez par Page simple pour les titres et le texte.' },
        { title: 'Accueillir les visiteurs', body: 'Expliquez ce que le groupe lit, à quelle fréquence vous vous réunissez et par où commencer.' },
        { title: 'Ajouter un guide de lecture', body: 'Sur une seconde page, indiquez le titre du chapitre et le point d’arrêt. Ajoutez la page à la navigation.' },
        { title: 'Relire le résultat', body: 'Enregistrez le site. Dans l’aperçu enregistré, suivez le parcours d’un nouveau membre.' },
      ],
      note: 'Terminez l’enregistrement d’une nouvelle page avant d’envoyer son lien.',
    },
    themes: {
      label: 'Visibilité',
      headline: 'Choisissez qui peut visiter le site.',
      lead: 'Modifier le public de la Zone concerne toutes ses pages. Vérifiez votre choix avant de publier.',
      items: [
        { title: 'Privé', body: 'Gardez le site privé quand vous préparez une modification à relire avant diffusion.' },
        { title: 'Non répertorié', body: 'Les personnes qui disposent d’un lien valide peuvent visiter le site. Gardez les détails privés des rencontres hors du texte.' },
        { title: 'Public', body: 'Partagez largement le guide de lecture. Vérifiez le résultat publié sans vous connecter.' },
      ],
    },
    wiki: {
      label: 'Ordre de lecture',
      headline: 'Un livre, deux vendredis.',
      lead: 'Pour proposer un calendrier aux lecteurs, créez une collection dans Listes. Un lien depuis la Zone peut mener à ce guide public.',
      items: [
        { title: 'Première rencontre', body: 'Ajoutez le roman et fixez le point d’arrêt au chapitre douze. Demandez qui pourrait encore attendre sur le quai.' },
        { title: 'Deuxième rencontre', body: 'Ajoutez le même livre une seconde fois. Fixez l’arrêt à l’épilogue et donnez à cette rencontre sa propre question.' },
        { title: 'Une semaine à la fois', body: 'Prévisualisez la liste en tant que visiteur. Partagez le lien de l’entrée de la semaine pour mener les lecteurs à la bonne question.' },
        { title: 'Place à la surprise', body: 'Les lecteurs peuvent dévoiler la question prévue quand ils sont prêts. Toute personne ayant accès à cette entrée peut la lire.' },
      ],
    },
    shared: {
      label: 'Le club',
      headline: 'Gardez la discussion dans un Realm.',
      lead: 'La Zone explique comment participer. Le Realm est la communauté, avec ses membres, ses règles et ses discussions. Un lien depuis le guide peut mener à un fil.',
      more: 'Un guide public peut renvoyer vers une discussion réservée aux membres. Les lecteurs doivent toujours avoir accès au Realm pour l’ouvrir.',
      alt: 'Deux structures de papier plié se dressent à distance sur la même bande bleu pâle.',
    },
    log: {
      label: 'Modifications ultérieures',
      headline: 'La rencontre passe au samedi.',
      lead: 'Une fois la Zone publique ou non répertoriée, toute modification enregistrée devient immédiatement visible. Repassez le site en privé avant une réécriture importante.',
      caption: 'Ce que vérifie le responsable du club après le changement',
      entries: [
        { title: 'Le site', body: 'Mettez à jour la page d’accueil et les consignes de la semaine.' },
        { title: 'Le calendrier', body: 'Modifiez la date sur l’entrée de la collection. Les liens vers cette entrée suivent la mise à jour.' },
        { title: 'La conversation', body: 'Prévenez le groupe dans le Realm. Les lecteurs qui suivent uniquement la Zone peuvent manquer une réponse à accès restreint.' },
      ],
      items: [
        { title: 'Pour partager une page', body: 'Ouvrez la page enregistrée et utilisez Copier le lien.' },
        { title: 'Pour suivre le site', body: 'Suivez la Zone. Une fois connecté, retrouvez les Zones suivies dans la barre latérale.' },
        { title: 'Pour afficher une liste dynamique', body: 'Les collections intégrées, recherches enregistrées et résultats dynamiques du catalogue exigent un accès distinct au-delà de la première version publique.' },
      ],
    },
    closing: 'Créez un guide pour la prochaine personne qui rejoindra le club.',
  },
} satisfies MiniSite<ZonesStrings>;
