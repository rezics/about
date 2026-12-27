import type { MiniSite } from '../schema';
import type { MangaStrings } from './manga';

export default {
  id: 'manga',
  base: '/manga/',
  name: 'Manga',
  theme: { kind: 'manga' },
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Le manga après la fin de saison',
        description:
          'Choisissez où commencer la lecture quand un anime omet un chapitre du manga et en déplace un autre.',
      },
    },
    {
      slug: 'series',
      label: 'Éditions',
      meta: {
        title: 'Suivre un chapitre de manga jusqu’au volume imprimé',
        description:
          'Comparez un épisode en magazine, un tome relié et une traduction grâce aux mentions des contributeurs et au sommaire.',
      },
    },
    {
      slug: 'progress',
      label: 'Progression',
      meta: {
        title: 'Retrouver votre place dans une autre édition du manga',
        description:
          'Passez du magazine au recueil en retrouvant le récit, le chapitre et la dernière case que vous avez lue.',
      },
    },
    {
      slug: 'creators',
      label: 'Créateurs',
      meta: {
        title: 'Retrouver l’artiste d’une page de manga',
        description:
          'Distinguez scénario, dessin, couverture et traduction. Suivez l’artiste à travers les livres et les jeux.',
      },
    },
    {
      slug: 'adaptations',
      label: 'Adaptations',
      meta: {
        title: 'Comparer le dernier épisode au manga',
        description:
          'Associez les scènes aux chapitres et voyez comment l’ordre de lecture conseillé change quand un épisode déplace une scène.',
      },
    },
    {
      slug: 'community',
      label: 'Discussions',
      meta: {
        title: 'Discuter d’une page avec un groupe de lecture',
        description:
          'Indiquez l’édition et le dernier chapitre abordé pour qu’un ami puisse participer sans découvrir un rebondissement ultérieur.',
      },
    },
    {
      slug: 'publish',
      label: 'Listes de lecture',
      meta: {
        title: 'Partager un ordre de lecture après l’anime',
        description:
          'Expliquez votre parcours dans le manga, puis vérifiez ce qu’un visiteur peut voir dans une collection partagée.',
      },
    },
  ],
  strings: {
    action: 'Choisir un parcours',
    landing: {
      hero: {
        headline: 'Poursuivez la lecture après le dernier épisode.',
        lede: 'L’anime a déplacé un chapitre et en a omis un autre. Essayez deux parcours dans le manga avec cet exemple fictif pour REZICS.',
        picture: {
          name: 'hero',
          alt: 'Une feuille épaisse presque noire, découpée en fenêtres de tailles différentes comme une page de manga. Une feuille rose apparaît sous l’une d’elles.',
        },
      },
      parts: {
        eyebrow: 'Notes de lecture',
        heading: 'Vérifiez le tome sur votre étagère.',
        notes: {
          identity: 'Un manga et le roman dont il s’inspire peuvent porter le même titre. Comparez les noms des artistes.',
          editions: 'Un tome relié peut ajouter un récit court entre deux chapitres familiers.',
          credits: 'Le nom du traducteur aide à identifier l’exemplaire lu par votre ami.',
          relations: 'L’anime peut s’inspirer du roman d’origine en plus du manga.',
          progress: 'Notez la dernière case lue dans votre édition.',
          ratings: 'Une critique de la traduction est plus utile si elle nomme l’édition.',
          discussion: 'Indiquez aux lecteurs le dernier chapitre abordé dans votre discussion.',
          offers: 'Vérifiez l’édition avant de vous fier au numéro de tome d’un libraire.',
        },
      },
      pages: {
        eyebrow: 'Le guide de lecture',
        heading: 'Du dos du livre à la dernière case.',
        tiles: [
          { slug: 'series', chapter: 'Chapitre 1', line: 'Comparer le magazine et le tome relié' },
          { slug: 'progress', chapter: 'Chapitre 2', line: 'Retrouver votre place dans une traduction' },
          { slug: 'creators', chapter: 'Chapitre 3', line: 'Suivre la piste d’un artiste' },
          { slug: 'adaptations', chapter: 'Chapitre 4', line: 'Associer une scène à un chapitre' },
          { slug: 'community', chapter: 'Chapitre 5', line: 'Discuter de la page lue' },
          { slug: 'publish', chapter: 'Chapitre 6', line: 'Partager votre ordre de lecture' },
        ],
      },
      statement: {
        text: 'La saison se termine au port.',
        muted: 'Le chapitre manqué commence à l’intérieur des terres.',
      },
      neighbours: {
        eyebrow: 'Autres adaptations',
        heading: 'La lettre suit un autre chemin.',
        lead: 'Découvrez comment un chapitre, un passage musical ou un choix du joueur peut modifier ce que le public sait.',
        tiles: [
          { kind: 'books', line: 'Vérifier l’ordre sur papier' },
          { kind: 'anime', line: 'Découvrir la scène du port' },
          { kind: 'games', line: 'Trouver l’édition avec un chapitre supplémentaire' },
          { kind: 'visual-novels', line: 'Vérifier la langue d’un parcours' },
        ],
      },
      closing: {
        statement: 'Ouvrez le guide de comparaison des éditions.',
        nextLabel: 'Chapitre suivant · 1',
        nextName: 'Éditions',
      },
    },
    series: {
      intro: {
        eyebrow: 'Chapitre 1  Éditions',
        headline: 'Un chapitre peut changer de tome.',
        lede: 'Partez d’une scène dont vous vous souvenez. Le magazine, le tome relié et la traduction peuvent la placer à différents endroits.',
      },
      levels: {
        eyebrow: 'L’étagère',
        heading: 'Ouvrez le tome.',
        lead: 'La couverture peut identifier la série. Le sommaire indique où chercher la lettre.',
        picture: {
          name: 'series',
          alt: 'Une pile ordonnée d’une dizaine de livrets presque noirs. Une bande vert foncé maintient les livrets du haut.',
        },
        items: [
          { title: 'Série', body: 'Trouvez la série qui comprend l’histoire du port.' },
          {
            title: 'Volume',
            body: 'Vérifiez les titres des chapitres et les éventuels bonus.',
          },
          {
            title: 'Chapitre',
            body: 'Cherchez le titre de la scène. Un simple numéro peut désigner un autre chapitre dans une autre édition.',
          },
          { title: 'Intégrale', body: 'Un seul ouvrage peut réunir plusieurs tomes. Vérifiez si la numérotation reprend au début.' },
          {
            title: 'Traduction',
            body: 'Cherchez le nom du traducteur et l’édition source.',
          },
        ],
      },
      catalogue: {
        eyebrow: 'Comparer les exemplaires',
        heading: 'Lisez les mentions d’édition en plus du dos.',
        items: [
          { title: 'Format', body: 'Est-ce un numéro de magazine, un livre de poche ou un recueil ?' },
          { title: 'Année de publication', body: 'Pour vérifier une réimpression, utilisez l’année de cette édition.' },
          { title: 'Numéro de tome', body: 'Cherchez un numéro de partie ou une nouvelle série qui repart à un.' },
          { title: 'Sommaire', body: 'Vérifiez où figurent les pages bonus.' },
        ],
        footnotes: [
          'Joignez la source à chaque détail partagé.',
          'Si le numéro manque, indiquez quelle édition reliée vous avez vérifiée.',
        ],
      },
      names: {
        eyebrow: 'Titres',
        heading: 'Une scène familière sous un autre nom.',
        body: [
          'Dans une traduction, « The Crossing » devient « The Far Shore ». Comparez la première case et le lieu où le bateau accoste.',
          'Si les scènes correspondent, donnez les deux titres dans votre recommandation pour permettre la lecture dans les deux éditions.',
        ],
        items: [
          { title: 'ISBN', body: 'Cherchez une édition à partir du numéro imprimé sur le livre.' },
          { title: 'Langue du titre', body: 'Vérifiez la langue du texte. Un titre traduit donne seulement un indice.' },
        ],
      },
      closing: {
        statement: 'Fiez-vous au sommaire pour l’ordre.',
        nextLabel: 'Chapitre suivant · 2',
        nextName: 'Progression',
      },
    },
    progress: {
      intro: {
        eyebrow: 'Chapitre 2 · Progression',
        headline: 'Partez de la dernière case dont vous vous souvenez.',
        lede: 'Votre magazine s’arrête au port. Un recueil emprunté commence avec le même bateau, mais les numéros des chapitres ont changé.',
      },
      language: {
        eyebrow: 'Une nouvelle traduction',
        heading: 'Retrouvez la scène avant de tourner la page.',
        lead: 'Dans The Tide Ledger, l’indice est une enveloppe cachetée dans la dernière case. Retrouvez-la dans la nouvelle édition, puis cherchez le titre suivant. Un chapitre bonus peut s’intercaler.',
        picture: {
          name: 'progress',
          alt: 'Une longue bande de papier presque noire est pliée en segments. Ceux de droite sont dépliés et empilés, avec un petit morceau de papier rose au pli.',
        },
      },
      caught: {
        eyebrow: 'Historique de lecture',
        heading: 'Décidez de ce que vous souhaitez encore lire.',
        items: [
          { title: 'Traduction à jour', body: 'Vous avez fini le dernier tome paru dans cette langue. L’original est peut-être plus avancé.' },
          { title: 'À jour dans le magazine', body: 'Vous avez lu le dernier numéro. Un tome relié peut ajouter des pages plus tard.' },
          { title: 'Fin de la série', body: 'L’éditeur identifie le dernier chapitre. Vérifiez s’il figure dans votre édition.' },
          { title: 'Correspondance incertaine', body: 'Gardez votre place dans la première édition jusqu’à ce que vous retrouviez la scène dans la seconde.' },
          { title: 'Récit parallèle', body: 'Décidez de le lire maintenant ou d’y revenir après le récit principal.' },
        ],
      },
      statement: {
        text: 'Un tome sur l’étagère',
        muted: 'peut encore attendre sa première lecture.',
      },
      travels: {
        eyebrow: 'Bibliothèque',
        heading: 'Gardez une note de lecture réutilisable.',
        items: [
          { title: 'Édition', body: 'Indiquez l’éditeur et la langue du tome.' },
          { title: 'Chapitre', body: 'Recopiez le titre tel qu’il figure dans votre exemplaire.' },
          {
            title: 'Emplacement',
            body: 'Ajoutez les numéros de page et de case si vous les connaissez.',
          },
          {
            title: 'Dernière scène',
            body: 'Un bref indice visuel aide à la retrouver dans un autre format.',
          },
          { title: 'Prochaine visite', body: 'Notez si vous devez commencer un chapitre ou terminer la scène en cours.' },
        ],
        footnote: 'La première version prévue privilégie les livres et les feuilletons. Cet exemple de manga montre pourquoi l’édition compte pour suivre la progression de lecture.',
      },
      closing: {
        statement: 'Découvrez comment Reprendre gère une relecture.',
        nextLabel: 'Chapitre suivant · 3',
        nextName: 'Créateurs',
      },
    },
    creators: {
      intro: {
        eyebrow: 'Chapitre 3 · Créateurs',
        headline: 'Retrouvez la main qui a dessiné le port.',
        lede: 'Vous reconnaissez les mêmes traits fins sur la couverture d’un roman. Partez de la signature de la page dont vous vous souvenez.',
      },
      roles: {
        eyebrow: 'Crédits',
        heading: 'Cherchez le rôle à côté du nom.',
        items: [
          { title: 'Scénario', body: 'Qui a écrit la scène ?' },
          { title: 'Dessin', body: 'Qui a dessiné les cases et leurs décors ?' },
          { title: 'Illustration', body: 'Qui a réalisé la couverture ou l’encart en couleur ?' },
          { title: 'Traduction', body: 'Qui a choisi les mots de l’édition que vous avez lue ?' },
          { title: 'Supervision', body: 'L’auteur d’origine a-t-il conseillé l’équipe de cette adaptation ?' },
        ],
        footnotes: ['Gardez la graphie imprimée, même si l’artiste utilise maintenant un autre nom.', 'La seule mention de l’artiste de couverture laisse ouverte la question des dessins intérieurs.'],
      },
      person: {
        eyebrow: 'Dans tout l’index',
        heading: 'Suivez l’artiste dans un autre domaine.',
        lead: 'Un artiste peut dessiner le manga, illustrer le roman d’origine et concevoir les décors d’un jeu. Vérifiez une source pour chaque rôle avant de relier les noms.',
        tiles: [
          { kind: 'books', line: 'Une couverture de roman' },
          { kind: 'anime', line: 'Dessins pour la série' },
          { kind: 'games', line: 'Décors d’un jeu' },
        ],
      },
      statement: {
        text: 'Un nom au générique',
        muted: 'peut mener à un artiste qui n’a jamais ouvert de compte.',
      },
      closing: {
        statement: 'Retrouvez la personne citée.',
        nextLabel: 'Chapitre suivant · 4',
        nextName: 'Adaptations',
      },
    },
    adaptations: {
      intro: {
        eyebrow: 'Chapitre 4 · Adaptations',
        headline: 'L’anime a pris un raccourci.',
        lede: 'Pour retrouver votre place dans le manga, comparez les scènes de part et d’autre de la fin de saison.',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        heading: 'L’étape manquante du voyage.',
        lead: 'Dans cette histoire fictive, la série atteint l’autre rive avant de revenir à la lettre. Entre-temps, le manga suit le peintre à l’intérieur des terres.',
        picture: {
          name: 'adaptations',
          alt: 'Trois feuilles vert foncé, presque noire et rose sont alignées en diagonale, leurs coins se touchant.',
        },
        items: [
          { title: 'Chapitre 9 · Le quai', body: 'À 02:14 dans l’épisode huit, le bateau quitte le quai.' },
          { title: 'Chapitre 10 · La lettre', body: 'L’anime garde cette scène pour la fin de l’épisode huit.' },
          { title: 'Chapitre 11 · Le peintre', body: 'La saison omet le voyage dans les terres. Commencez ici pour découvrir le récit manquant.' },
          { title: 'Chapitre 12 · L’arrivée', body: 'À 18:32, la mélodie revient quand le bateau atteint l’autre rive.' },
          { title: 'Chapitre 13 · Le phare', body: 'Le premier événement après la saison. Commencez ici pour poursuivre directement.' },
        ],
        footnote: 'La dernière scène à l’écran vient du chapitre 10, même si la saison a déjà couvert le chapitre 12.',
      },
      relations: {
        eyebrow: 'Sources',
        heading: 'Justifiez chaque correspondance.',
        items: [
          { title: 'Source', body: 'Vérifiez l’œuvre citée au générique. L’anime et le manga peuvent chacun adapter un roman.' },
          { title: 'Épisode', body: 'Identifiez la saison, le titre de l’épisode et le montage.' },
          { title: 'Chapitre', body: 'Notez le tome et le chapitre dans l’édition vérifiée.' },
          { title: 'Scène commune', body: 'Utilisez un détail reconnaissable, comme le bateau qui s’éloigne.' },
          { title: 'Nouvelle scène', body: 'Décrivez un ajout de la série sans lui attribuer de numéro de chapitre.' },
          { title: 'Ordre de lecture', body: 'Expliquez pourquoi on pourrait revenir un chapitre en arrière avant de poursuivre.' },
        ],
        footnote: 'Laissez les correspondances incertaines en suspens jusqu’à ce qu’un autre lecteur puisse comparer la scène.',
      },
      apart: {
        eyebrow: 'Progression',
        heading: 'Un premier visionnage laisse place à une première lecture.',
        lead: 'Même après toute la saison, il vous reste le chapitre du peintre à découvrir. Marquez votre place dans le livre que vous comptez lire.',
      },
      statement: {
        text: 'La série vous dit quand le bateau arrive.',
        muted: 'Le manga vous dit pourquoi le peintre est parti.',
      },
      closing: {
        statement: 'Comparez le montage à la scène imprimée.',
        nextLabel: 'Chapitre suivant · 5',
        nextName: 'Discussions',
      },
    },
    community: {
      intro: {
        eyebrow: 'Chapitre 5 · Discussions',
        headline: 'Donnez un numéro de page et un point d’arrêt.',
        lede: 'Vous souhaitez discuter d’une lettre au chapitre 10. Au même point de la série, quelqu’un connaît peut-être déjà les événements du débarcadère.',
      },
      spoilers: {
        eyebrow: 'Discussion du club',
        heading: 'Préservez la découverte à la première lecture.',
        items: [
          { title: 'Titre', body: 'Nommez le chapitre. Gardez son rebondissement hors du titre.' },
          { title: 'Édition', body: 'Identifiez la traduction pour qu’un autre lecteur puisse vérifier la phrase.' },
          { title: 'Portée', body: 'Précisez si les réponses peuvent évoquer l’anime ou les chapitres suivants.' },
          {
            title: 'Événements ultérieurs',
            body: 'Ouvrez une discussion distincte avec un avertissement clair lorsque vous arrivez à la fin.',
          },
        ],
      },
      ratings: {
        eyebrow: 'Critiques',
        heading: 'Écrivez sur le tome que vous avez en main.',
        lead: 'Pour choisir une traduction, un lecteur a besoin de savoir laquelle vous avez essayée. Une critique de toute l’histoire peut rester pertinente malgré un lettrage différent.',
      },
      gather: {
        eyebrow: 'Communauté',
        heading: 'Réunissez le groupe de lecture.',
        items: [
          {
            title: 'Communauté',
            body: 'Convenez des règles du club sur les révélations et de la personne chargée de la modération.',
          },
          { title: 'Zone', body: 'Proposez aux visiteurs une page d’accueil avec l’ordre conseillé par le groupe.' },
          {
            title: 'Wiki',
            body: 'Citez les mentions d’édition pour corriger la date de publication.',
          },
          { title: 'Collection', body: 'Expliquez pourquoi la liste revient au chapitre 11.' },
          { title: 'Suivi', body: 'Consultez les flux pour les nouvelles publications des personnes que vous suivez.' },
        ],
        footnote: 'Partager un ordre de lecture peut préserver la confidentialité de la progression de chaque membre.',
        tiles: [
          { module: 'community', line: 'Organiser une discussion de groupe' },
          { module: 'zones', line: 'Préparer un guide de lecture public' },
        ],
      },
      closing: {
        statement: 'Présentez le chapitre à votre groupe de lecture.',
        nextLabel: 'Chapitre suivant · 6',
        nextName: 'Listes de lecture',
      },
    },
    publish: {
      intro: {
        eyebrow: 'Chapitre 6  Listes de lecture',
        headline: 'Partagez votre parcours de lecture.',
        lede: 'Transformez une recommandation en petit guide pour quelqu’un qui vient de terminer l’anime. Une collection permet d’ordonner les livres et d’expliquer chaque choix.',
      },
      steps: {
        eyebrow: 'Ordre proposé',
        heading: 'Commencez par le chapitre manquant.',
        lead: 'Prenez The Tide Ledger comme exemple. Un ami veut découvrir les passages manqués avant de poursuivre le récit.',
        picture: {
          name: 'publish',
          alt: 'Une feuille presque noire, pliée en paravent à trois pans, est découpée de fenêtres par lesquelles la lumière entre dans l’ombre. Quelques pages sont empilées à côté.',
        },
        items: [
          { title: 'Choisir l’édition', body: 'Nommez la traduction que vous avez vérifiée.' },
          { title: 'Ajouter le tome', body: 'Incluez le livre qui raconte le voyage dans les terres.' },
          { title: 'Écrire une note', body: 'Conseillez au lecteur de commencer au chapitre 11.' },
          { title: 'Poursuivre le récit', body: 'Indiquez le chapitre 13 pour le prochain événement inédit.' },
          { title: 'Expliquer le saut', body: 'Mentionnez que la saison a déjà montré le chapitre 12.' },
        ],
      },
      decides: {
        eyebrow: 'Avant de partager',
        heading: 'Relisez le guide avec un regard neuf.',
        items: [
          {
            title: 'Titre',
            body: 'Indiquez la saison qui précède le guide.',
          },
          { title: 'Divulgâchage', body: 'Gardez la raison du départ du peintre hors des notes.' },
          { title: 'Traductions', body: 'Signalez les chapitres dont le titre change.' },
          { title: 'Public', body: 'Vérifiez qui peut ouvrir la collection et voir les entrées répertoriées.' },
          { title: 'Un deuxième parcours', body: 'Laissez les plus pressés passer directement au phare.' },
        ],
      },
      elsewhere: {
        eyebrow: 'Mise à jour',
        heading: 'Vérifiez le parcours à chaque nouvelle édition.',
        lead: 'Un éditeur peut regrouper des tomes ou ajouter un récit parallèle. Gardez l’ancien parcours lié à son édition et expliquez où le nouveau diffère.',
      },
      closing: {
        statement: 'Créez une collection pour le prochain lecteur.',
        nextLabel: 'Domaine suivant',
        nextName: 'Jeux',
      },
    },
  },
} satisfies MiniSite<MangaStrings>;
