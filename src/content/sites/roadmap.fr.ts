import type { MiniSite } from '../schema';
import type { RoadmapStrings } from './roadmap';

export default {
  id: 'roadmap',
  base: '/roadmap/',
  name: 'Feuille de route',
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'La feuille de route de REZICS',
        description: 'Les livres et les romans hébergés sont prioritaires pour la première version publique. Découvrez ce que peuvent attendre les lecteurs, les auteurs et les groupes de lecture, et les pistes encore à l’étude.',
      },
    },
  ],
  strings: {
    hero: {
      headline: 'Les livres d’abord.',
      lede: 'REZICS est en développement. La première version publique permettra en priorité de trouver un livre, de lire les chapitres disponibles et de publier les vôtres.',
      alt: 'Une longue bande de papier anthracite se déroule, jalonnée de repères en papier coloré.',
    },
    order: {
      label: 'Première version publique',
      headline: 'De la première page au retour à la lecture.',
      lead: 'Nous voulons donner envie de revenir à un livre, qu’il soit sur votre étagère ou publié ici par son auteur.',
      steps: [
        { title: 'Trouver votre édition', body: 'Partez du titre ou de l’ISBN. Comparez la langue, le traducteur et l’ordre des chapitres à votre exemplaire.' },
        { title: 'Lire ou jouer', body: 'Ouvrez le texte disponible dans le lecteur. Dans un livre-jeu, suivez un choix ou parcourez un autre chapitre sans modifier votre parcours enregistré.' },
        { title: 'Garder votre place', body: 'Notez un livre de poche emprunté dans la bibliothèque. Utilisez Reprendre pour rouvrir une session de lecture.' },
        { title: 'Comparer les notes', body: 'Gardez une idée en privé, proposez une correction du wiki ou discutez d’une fin avec un groupe de lecture.' },
        { title: 'Publier un chapitre', body: 'Écrivez dans Studio, choisissez la version enregistrée à publier et vérifiez le résultat dans le lecteur.' },
      ],
    },
    further: {
      label: 'Après le lancement',
      headline: 'Certains outils suivent un autre calendrier.',
      lead: 'Un guide peut décrire des travaux encore en développement. Voici ce qui reste hors du périmètre de la première version publique.',
      items: [
        { title: 'Transferts de bibliothèque', body: 'L’import des historiques de lecture d’autres catalogues et l’export d’une bibliothèque personnelle sont prévus pour une version ultérieure.' },
        { title: 'Autres modes de recherche', body: 'Les filtres avancés et le tri des livres selon les notes d’une communauté précise viendront plus tard.' },
        { title: 'Listes dynamiques dans les Zones', body: 'Un club peut commencer par rédiger ses pages. Intégrer un catalogue ou une collection à jour exige un accès distinct.' },
        { title: 'Messages privés', body: 'La première version privilégie les fils de discussion et les notifications de la boîte de réception. La messagerie directe reste fermée.' },
        { title: 'Achats', body: 'La bibliothèque peut enregistrer un exemplaire que vous possédez déjà. Les paiements, commandes et versements aux créateurs restent fermés.' },
        { title: 'Vault', body: 'La bêta hébergée de Vault a sa propre liste d’accès. Un compte REZICS seul ne suffit pas.' },
      ],
    },
    statement: ['Que pourriez-vous apprendre demain', 'sur un livre terminé il y a dix ans ?'],
    promises: {
      label: 'À plus long terme',
      headline: 'Des liens à explorer.',
      lead: 'Ces questions guident le travail. Chacune demande des éléments concrets avant de pouvoir intégrer un produit public.',
      items: [
        { title: 'Après le générique', body: 'Une série inverse deux chapitres. Où reprendre le roman après avoir terminé la série ?' },
        { title: 'Un air familier', body: 'La même mélodie ouvre un jeu et clôt un film. Entendez-vous le même enregistrement ou deux interprétations ?' },
        { title: 'Un autre nom', body: 'Un traducteur signe un scénario sous pseudonyme. Quelle mention relie le film au livre sur votre étagère ?' },
        { title: 'Un second avis', body: 'Deux laboratoires attribuent des notes différentes au même modèle. Ont-ils testé la même version dans les mêmes conditions ?' },
        { title: 'Un lieu du récit', body: 'Trois villes portent le même nom. Laquelle apparaît sur la carte glissée dans l’édition originale ?' },
      ],
    },
    constant: {
      label: 'Ce qui reste',
      headline: 'Gardez les détails qui vous appartiennent.',
      items: [
        { title: 'L’édition exacte', body: 'Un tirage ultérieur peut déplacer un passage. Votre citation doit toujours indiquer la page de l’exemplaire lu.' },
        { title: 'Les sources', body: 'Une nouvelle source pourrait trancher un vieux débat. Le lecteur doit pouvoir voir ce qui justifie une correction.' },
        { title: 'Votre étagère', body: 'Donner un livre ne devrait pas effacer vos notes de lecture.' },
        { title: 'Le point de vue du club', body: 'Deux groupes peuvent diverger sur une même histoire et garder leurs propres discussions.' },
        { title: 'Accès à l’œuvre', body: 'Nous souhaitons proposer davantage d’œuvres directement. Leur disponibilité dépend des droits pour chaque version, langue et territoire.' },
      ],
    },
    closing: 'Découvrez le périmètre de la première version.',
  },
} satisfies MiniSite<RoadmapStrings>;
