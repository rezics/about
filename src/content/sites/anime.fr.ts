import type { MiniSite } from '../schema';
import type { AnimeStrings } from './anime';

const site: MiniSite<AnimeStrings> = {
  id: 'anime',
  base: '/anime/',
  name: 'Anime',
  theme: { kind: 'anime' },
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Anime et musique de scène',
        description:
          'Suivez une mélodie dans un épisode fictif. Comparez deux passages musicaux, vérifiez le montage et remontez de l’enregistrement à la scène.',
      },
    },
    {
      slug: 'seasons',
      label: 'Épisodes',
      meta: {
        title: 'Trouver le bon montage d’un épisode',
        description:
          'Situez une mention au générique grâce à la saison, au titre de l’épisode, au hors-série et au montage.',
      },
    },
    {
      slug: 'tracking',
      label: 'Revoir',
      meta: {
        title: 'Revoir une scène dans un autre montage',
        description:
          'Joignez l’épisode et le minutage à votre note d’écoute pour qu’un autre spectateur puisse retrouver la scène.',
      },
    },
    {
      slug: 'discussion',
      label: 'Discussion',
      meta: {
        title: 'Discuter d’une scène sans dévoiler la fin',
        description:
          'Lancez la discussion à partir d’un épisode et d’un minutage. Distinguez une hypothèse sur une chanson d’une proposition de correction du générique.',
      },
    },
    {
      slug: 'ratings',
      label: 'Critiques',
      meta: {
        title: 'Commenter l’épisode que vous avez vu',
        description:
          'Comparez les réactions à une scène, à un doublage et à une saison entière. Vérifiez à quelle question répond chaque note.',
      },
    },
    {
      slug: 'credits',
      label: 'Contributions',
      meta: {
        title: 'Retrouver un enregistrement à partir du générique',
        description:
          'Vérifiez le rôle indiqué, l’interprète et la version de l’épisode pour distinguer l’enregistrement de la composition.',
      },
    },
    {
      slug: 'adaptations',
      label: 'Adaptations',
      meta: {
        title: 'Remonter aux origines d’un anime',
        description:
          'Vérifiez quel roman ou manga cite le générique, puis retrouvez les passages déplacés ou omis dans l’adaptation.',
      },
    },
  ],
  strings: {
    common: {
      onward: 'À suivre',
      example: 'Un exemple tiré de la série fictive The Tide Ledger.',
    },
    landing: {
      closing: {
        headline: 'Partez d’une scène dont vous vous souvenez.',
        body: 'Le titre et les interprètes au générique peuvent vous mener à l’enregistrement, même sans la vidéo.',
      },
      hero: {
        headline: 'La chanson passe deux fois.',
        lede: 'Est-ce le même enregistrement ? Suivez deux scènes d’un anime fictif dans le catalogue REZICS en cours de développement.',
        photo: {
          src: 'hero',
          alt: 'Une longue bande de papier rose est pliée en douze faces et tient debout sur un fond blanc chaud. Une feuille noire et une feuille gris mauve maintiennent son extrémité.',
        },
      },
      pages: {
        eyebrow: 'Explorer la série',
        headline: 'Examinez l’épisode de plus près.',
        lines: [
          { slug: 'seasons', line: 'Identifier le montage que vous avez vu' },
          { slug: 'tracking', line: 'Revenir à la traversée' },
          { slug: 'discussion', line: 'Poser une question sur une scène sans dévoiler la fin' },
          { slug: 'ratings', line: 'Donner son avis sur le doublage ou la saison entière' },
          { slug: 'credits', line: 'Suivre la piste de l’interprète' },
          { slug: 'adaptations', line: 'Retrouver le chapitre omis à l’écran' },
        ],
      },
      schedule: {
        eyebrow: 'Guide des épisodes',
        headline: 'Un hors-série peut décaler la numérotation.',
        body: 'Un ami se souvient de l’épisode huit. Votre édition indique neuf. Comparez les titres et les montages avant les minutages.',
        link: 'Identifier l’épisode',
        photo: {
          src: 'weeks',
          alt: 'De fines bandes de papier rose sont rangées sur quatre lignes, comme les semaines d’un calendrier. L’une est gris mauve et une place reste vide.',
        },
      },
      next: { text: 'La prochaine fois, partez de l’enregistrement.', muted: 'Il peut ramener un autre auditeur au port.' },
      spoilers: {
        eyebrow: 'Discussion',
        headline: 'Parlez de la chanson sans dévoiler la scène.',
        body: 'Indiquez l’épisode, le montage et le minutage. On pourra vérifier le nom de l’interprète sans apprendre qui ouvre la lettre.',
        link: 'Annoter une scène',
        photo: {
          src: 'covered',
          alt: 'Une bande de papier rose pliée en plusieurs faces repose à plat. Une feuille noire aux coins légèrement relevés en couvre la partie arrière.',
        },
      },
      parts: {
        eyebrow: 'Les sources',
        headline: 'Points à vérifier pour annoter une scène.',
        lead: 'Même sans vidéo disponible, une référence précise peut aider quelqu’un à identifier la musique.',
        notes: {
          identity: 'Vérifiez le titre de l’épisode et le montage que vous avez vu.',
          schedule: 'Notez quand la chanson commence dans cette version.',
          credits: 'Distinguez le compositeur, l’interprète et l’enregistrement.',
          relations: 'Cherchez l’album et la position exacte de la piste.',
          progress: 'Gardez une note d’écoute pour le prochain visionnage.',
          ratings: 'Une critique du doublage peut préciser la langue et la version.',
          discussion: 'Posez votre question sur la musique sans dévoiler la fin.',
          wiki: 'Citez le livret ou le générique de fin pour proposer une modification.',
        },
      },
      neighbours: {
        eyebrow: 'Après l’épisode',
        headline: 'Le bateau réapparaît.',
        lead: 'Dans le livre, la lettre apparaît à un autre moment. Dans le jeu, on peut la laisser cachetée.',
        tiles: [
          { to: 'books', label: 'Comparer le feuilleton et le livre de poche' },
          { to: 'manga', label: 'Lire le chapitre omis dans la saison' },
          { to: 'visual-novels', label: 'Vérifier un parcours traduit' },
          { to: 'games', label: 'Comparer les éditions du jeu' },
        ],
      },
    },
    seasons: {
      closing: {
        headline: 'Retrouvez la musique de votre montage.',
        body: 'Une fois la version identifiée, cherchez la musique utilisée sous Œuvres et parties.',
      },
      head: {
        headline: 'Le numéro d’un épisode peut changer.',
        lede: 'Une édition de The Tide Ledger intercale un hors-série entre deux épisodes. Une autre le place à la fin. Commencez par le titre.',
      },
      marks: {
        eyebrow: 'L’épisode',
        headline: 'Repérez « Crossing » dans votre édition.',
        rows: [
          { title: 'Série', body: 'Vérifiez la série et l’année. Une nouvelle adaptation peut reprendre le même titre.' },
          { title: 'Saison', body: 'Commencez par la saison qui se déroule au port.' },
          { title: 'Épisode', body: 'Cherchez « Crossing » et la scène du départ du bateau.' },
          { title: 'Hors-série', body: 'Vérifiez si le distributeur a compté le hors-série parmi les épisodes ordinaires.' },
          { title: 'Montage', body: 'Relevez le minutage dans la version que vous avez vue.' },
        ],
      },
      zones: {
        eyebrow: 'Variantes de montage',
        headline: 'Le minutage dépend du montage.',
        body: [
          'Un montage s’ouvre sur un quai bondé. Un autre commence par un résumé. Le même minutage peut renvoyer à une autre scène.',
          'Si un ami regarde la version longue, décrivez aussi les cloches du port en lui donnant le minutage.',
        ],
        photo: {
          src: 'weeks',
          alt: 'De fines bandes de papier rose sont rangées sur quatre lignes, comme les semaines d’un calendrier. L’une est gris mauve et une place reste vide.',
        },
      },
      known: {
        eyebrow: 'La source',
        headline: 'Vérifiez ce que précise le générique.',
        rows: [
          {
            title: 'Musique utilisée',
            body: 'Consultez Œuvres et parties sur la fiche de l’épisode ou de la scène.',
          },
          {
            title: 'Références',
            body: 'Comparez le minutage et le montage avec la source de l’attribution.',
          },
          {
            title: 'Interprétation',
            body: 'Un même air peut revenir dans deux enregistrements différents. Cherchez une prise clairement identifiée.',
          },
        ],
      },
      years: {
        eyebrow: 'Question en suspens',
        headline: 'On connaît l’épisode. Le nom du musicien reste parfois un mystère.',
        lead: 'Si le générique ne cite que la composition, laissez l’interprétation en suspens. Un autre auditeur possède peut-être le livret de la bande originale.',
      },
      next: 'Gardez de quoi retrouver la scène au prochain visionnage.',
    },
    tracking: {
      closing: {
        headline: 'Relisez le générique.',
        body: 'Une scène, un numéro d’épisode et un minutage peuvent aider à identifier une interprétation.',
      },
      head: {
        headline: 'Laissez une note pour votre prochain visionnage.',
        lede: '« Au bout de huit minutes » ne vous aide que si vous retrouvez le même épisode et le même montage. Regroupez quelques indices pour revoir une scène.',
      },
      statuses: {
        eyebrow: 'Note d’écoute',
        headline: 'Notez de quoi retrouver le passage.',
        lead: 'Voici à quoi pourrait ressembler une note privée pour un deuxième visionnage.',
        rows: [
          { title: 'Épisode', body: 'Première saison, « Crossing ».' },
          { title: 'Version', body: 'Montage télévisé, sans résumé.' },
          { title: 'Minutage', body: '02:14, au départ du bateau.' },
          { title: 'Son', body: 'Piano sur fond de cloches du port. Le passage musical suivant commence sur l’autre rive.' },
          { title: 'Question', body: 'Le deuxième passage reprend-il l’enregistrement de l’album du trio ?' },
        ],
      },
      seasons: {
        eyebrow: 'Ordre de visionnage',
        headline: 'L’ordre change selon l’édition.',
        tiles: [
          { title: 'Diffusion télévisée', body: '« Crossing » est le huitième épisode.' },
          { title: 'Coffret', body: 'Le hors-série passe avant. Cherchez l’épisode neuf.' },
          { title: 'Épisode spécial', body: 'Une histoire indépendante qui se déroule au port.' },
        ],
      },
      rewatch: {
        eyebrow: 'Comparer les montages',
        headline: 'Retrouvez les cloches.',
        lead: 'Dans la version longue, partez du moment où le bateau s’éloigne. Notez le nouveau minutage à part pour permettre aux deux spectateurs de vérifier votre découverte.',
      },
      lists: {
        text: 'Une note personnelle vous aide à revenir à la scène.',
        muted: 'Une référence à la scène permet à quelqu’un d’autre d’écouter.',
      },
      next: 'Transmettez vos indices à un autre spectateur.',
    },
    discussion: {
      closing: {
        headline: 'Permettez au prochain spectateur de vérifier.',
        body: 'Une publication peut citer l’épisode et inviter un autre auditeur à répondre.',
      },
      head: {
        headline: 'Posez une question sur le piano.',
        lede: '« Quel enregistrement entend-on au départ du bateau ? » indique aux autres spectateurs quelle scène vérifier sans leur révéler la fin du voyage.',
      },
      spoiler: {
        eyebrow: 'Divulgâchage',
        headline: 'Gardez le dénouement hors du titre.',
        body: 'Indiquez le dernier épisode abordé dans votre publication. Masquez la suite derrière un avertissement, surtout si vous comparez la série au livre.',
        photo: {
          src: 'covered',
          alt: 'Une bande de papier rose pliée en plusieurs faces repose à plat. Une feuille noire aux coins légèrement relevés en couvre la partie arrière.',
        },
      },
      position: {
        eyebrow: 'Référence à une scène',
        headline: 'Facilitez la réponse.',
        rows: [
          { title: 'Titre et montage', body: 'Indiquez la saison, le titre de l’épisode et le montage que vous avez vu.' },
          { title: 'Minutage et action', body: 'À 02:14, le bateau quitte le quai. Une brève description aide les spectateurs qui regardent un autre montage.' },
          { title: 'Sources', body: 'Citez le générique ou le livret. Précisez les points qui restent à vérifier.' },
        ],
      },
      conversations: {
        eyebrow: 'Trois discussions',
        headline: 'Choisissez où poser votre question.',
        lead: 'La même scène peut susciter trois types de réactions.',
        rows: [
          { title: 'Discussion', body: 'Demandez pourquoi la mélodie revient quand le bateau approche de la côte.' },
          { title: 'Critique', body: 'Décrivez comment le silence avant la musique a changé votre perception de la scène.' },
          { title: 'Correction du wiki', body: 'Si le livret cite un autre interprète, indiquez la page dans votre proposition.' },
        ],
      },
      spaces: {
        eyebrow: 'Ciné-club',
        headline: 'Offrez au groupe un lieu de discussion.',
        lead: 'Un groupe peut souhaiter un guide public des épisodes et une discussion réservée aux membres.',
        tiles: [
          { title: 'Communauté', body: 'Organisez les discussions et les règles du club.' },
          { title: 'Zone', body: 'Publiez une introduction et un ordre de visionnage.' },
        ],
      },
      unseen: { text: 'Partagez cet instant.', muted: 'Laissez le lecteur découvrir la suite.' },
      next: 'Expliquez pourquoi cet épisode vous a marqué.',
    },
    ratings: {
      closing: {
        headline: 'Écrivez sur la scène pour elle-même.',
        body: 'Découvrez le fonctionnement des critiques et des notes dans REZICS.',
      },
      head: {
        headline: 'La saison et la scène méritent chacune leur critique.',
        lede: 'On peut adorer une interprétation et détester la fin. Vérifiez ce que chacun a évalué avant de comparer les notes.',
      },
      anatomy: {
        eyebrow: 'Exemple en ciné-club',
        headline: 'La scène qui a divisé le public.',
        rows: [
          { title: 'Question', body: 'Quel effet produit la musique dans « Crossing » ?' },
          { title: 'Échelle', body: 'Le club utilise une échelle de un à cinq.' },
          { title: 'Public', body: 'Ces avis viennent d’un seul club après visionnage du montage télévisé.' },
          { title: 'Réponses', body: 'Certains membres ont adoré le retour du thème. D’autres ont regretté le silence du livre.' },
          { title: 'Contexte', body: 'Une note pour la série entière répondrait à une question plus large.' },
        ],
      },
      episodes: {
        text: 'La même scène',
        muted: 'peut sonner autrement en version doublée.',
        note: 'Précisez la langue audio et la version dans votre critique de l’interprétation.',
      },
      targets: {
        eyebrow: 'Objet de la critique',
        headline: 'Dites aux lecteurs ce que vous avez vu.',
        lead: 'Un détail de la bonne version peut aider quelqu’un à choisir quoi regarder.',
        rows: [
          { title: 'Histoire', body: 'La lettre arrive plus tôt que dans le livre.' },
          { title: 'Musique', body: 'Une simple phrase au piano revient sur l’autre rive.' },
          { title: 'Traduction', body: 'Les sous-titres cachent un indice que l’original révèle.' },
          { title: 'Épisode', body: 'La traversée occupe tout un épisode.' },
          { title: 'Distribution', body: 'La voix du capitaine change dans la version doublée.' },
        ],
      },
      lists: {
        eyebrow: 'Collections',
        headline: 'Donnez à un ami un point de départ.',
        lead: 'Composez une courte sélection autour de ce qui motive votre recommandation. Ajoutez un mot sur le montage choisi.',
        tiles: ['Premier visionnage', 'Scènes au piano', 'Entretiens avec les comédiens', 'Du livre à l’écran'],
      },
      next: 'Vérifiez les noms des interprètes.',
    },
    credits: {
      closing: {
        headline: 'Retrouvez l’album qui contient l’enregistrement.',
        body: 'L’ordre des pistes peut changer selon l’édition de la bande originale. Vérifiez votre exemplaire.',
      },
      head: {
        headline: 'Un air peut avoir plusieurs interprètes.',
        lede: 'Le compositeur a écrit « Low Tide ». The Quay Trio l’a enregistré. Quelle prise le monteur a-t-il utilisée dans « Crossing » ?',
      },
      record: {
        eyebrow: 'Générique de fin',
        headline: 'Lisez le rôle à côté de chaque nom.',
        rows: [
          { title: 'Composition', body: 'Différentes interprétations peuvent reprendre la même musique.' },
          { title: 'Enregistrement', body: 'La mention d’un enregistrement précis identifie la prise utilisée dans l’épisode.' },
          { title: 'Interprète', body: 'Vérifiez les musiciens crédités sur l’enregistrement.' },
          { title: 'Édition', body: 'Retrouvez la prise sur un album. Le même enregistrement peut y figurer deux fois.' },
          { title: 'Sources', body: 'Comparez le générique de l’épisode au livret de votre édition de l’album.' },
        ],
      },
      voice: {
        eyebrow: 'Distribution',
        headline: 'Le capitaine a une autre voix.',
        body: 'Pour une réplique, partez du rôle du personnage dans cet épisode. Vérifiez la langue audio avant de retrouver le comédien dans une autre œuvre.',
        photo: {
          src: 'threads',
          alt: 'Une feuille rose est percée d’une rangée de petits trous sur le bord. Trois fils en sortent et relient de petites feuilles bleue, gris mauve et rose.',
        },
      },
      studio: {
        eyebrow: 'Autre source',
        headline: 'Identifiez l’album que vous avez en main.',
        lead: 'Vérifiez le label, le numéro de catalogue, la date et le format. Une réédition peut déplacer l’enregistrement sur une autre piste.',
      },
      next: 'Retrouvez dans les livres la source citée au générique.',
    },
    adaptations: {
      closing: {
        headline: 'Revenez à l’œuvre citée au générique.',
        body: 'Remontez de l’adaptation à l’œuvre originale, puis retrouvez ses autres adaptations.',
      },
      head: {
        headline: 'Retrouvez le livre à l’origine de l’épisode.',
        lede: 'Le roman, le manga et l’anime peuvent raconter la même histoire. Vérifiez lequel cite le générique.',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        headline: 'La lettre arrive un autre jour.',
        body: 'Cet anime fictif s’inspire d’un roman. Son adaptation en manga consacre un chapitre de plus au peintre. La même scène peut se trouver à des endroits différents dans chaque œuvre.',
        photo: {
          src: 'sources',
          alt: 'Une grande feuille vert foncé, une plus petite feuille noire et une feuille rose horizontale sont empilées en quinconce. Un petit papier bleu est posé à côté.',
        },
      },
      family: {
        eyebrow: 'Œuvres liées',
        headline: 'Au port, l’histoire prend plusieurs directions.',
        lead: 'Un titre proche donne une piste. La source citée au générique la confirme.',
        tiles: [
          { kind: 'books', relation: 'Histoire originale', name: 'Roman' },
          { kind: 'manga', relation: 'D’après le roman', name: 'Manga' },
          { kind: 'anime', relation: 'D’après le roman', name: 'Première saison' },
          { kind: 'anime', relation: 'Après la première saison', name: 'Deuxième saison' },
          { kind: 'books', relation: 'Sur le peintre', name: 'Récit parallèle' },
          { kind: 'games', relation: 'D’après l’anime', name: 'Jeu d’aventure' },
          { kind: 'visual-novels', relation: 'D’après le roman', name: 'Roman visuel' },
          { kind: null, relation: 'Source inconnue', name: 'Fiction radiophonique' },
        ],
      },
      scoped: {
        eyebrow: 'Comparer les scènes',
        headline: 'Même après le dernier épisode, il peut vous rester un chapitre à lire.',
        lead: 'Notez le chapitre du manga consacré au peintre. En passant directement à la suite, vous manqueriez la raison du voyage.',
      },
      relations: {
        eyebrow: 'Relations',
        headline: 'Suivez le lien dans les deux sens.',
        lead: 'Partez du roman pour trouver ses adaptations. Partez de l’épisode pour vérifier sa source.',
        rows: [
          { title: 'Adaptation', body: 'La série s’inspire du roman.' },
          { title: 'Suite', body: 'La deuxième saison prolonge la première.' },
          { title: 'Série', body: 'Les récits du port suivent un ordre commun.' },
          { title: 'Remake', body: 'Une nouvelle production raconte à nouveau le voyage.' },
          { title: 'Œuvre dérivée', body: 'Un personnage secondaire passe au premier plan.' },
        ],
      },
      orders: {
        text: 'L’ordre de sortie vous donne la chronologie.',
        muted: 'Un guide de lecture vous indique par où commencer.',
        note: 'Quand vous conseillez un parcours au club, expliquez pourquoi vous placez l’histoire du peintre en tête.',
      },
      next: 'Choisissez un parcours dans le manga.',
    },
  },
};

export default site;
