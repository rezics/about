import type { MiniSite } from '../schema';
import type { GamesStrings } from './games';

const strings: GamesStrings = {
  closingBody: 'Ces outils sont en développement. Découvrez comment le contenu et les conditions d’installation varient selon les éditions.',
  pictures: {
    hero: 'Sur un fond blanc chaud, une grande feuille bleue déploie en éventail des feuilles bleu clair, violettes et vert canard.',
    store: 'Une feuille bleu clair traverse une fente dans une feuille bleue, son extrémité inférieure légèrement enroulée.',
    library: 'Une feuille bleue forme un plateau peu profond. Des feuilles bleues, bleu clair, roses et vertes tiennent dans des fentes sur le dessus, sauf la dernière.',
    guides: 'Une longue feuille bleue est pliée en plusieurs volets. Les trois premiers sont ouverts, les autres empilés et recouverts d’une feuille blanche.',
    creators: 'Une feuille bleue pliée forme un petit kiosque debout, à côté d’une feuille violette et d’une feuille bleu clair.',
  },
  example: {
    langNames: { zh: 'Chinois traditionnel', ja: 'Japonais', en: 'Anglais' },
    platforms: { pc: 'Ordinateur', console: 'Console de salon', handheld: 'Console portable', mobile: 'Mobile' },
    editions: { std: 'Édition standard', deluxe: 'Édition Deluxe', complete: 'Édition complète' },
    releases: [
      { id: 'pc-std', platform: 'pc', edition: 'std', langs: ['zh', 'ja', 'en'] },
      { id: 'pc-deluxe', platform: 'pc', edition: 'deluxe', langs: ['zh', 'ja', 'en'] },
      { id: 'console-std', platform: 'console', edition: 'std', langs: ['ja', 'en'] },
      { id: 'console-complete', platform: 'console', edition: 'complete', langs: ['zh', 'ja', 'en'] },
      { id: 'handheld-asia', platform: 'handheld', edition: 'std', region: 'Version asiatique', langs: ['zh', 'ja'] },
      { id: 'handheld-japan', platform: 'handheld', edition: 'std', region: 'Version japonaise', langs: ['ja'] },
      { id: 'handheld-complete', platform: 'handheld', edition: 'complete', langs: ['ja'] },
      { id: 'mobile-std', platform: 'mobile', edition: 'std', langs: [], state: 'Annoncée' },
    ],
  },

  landing: {
    hero: {
      headline: 'Trouvez la bonne édition.',
      lede: 'Le jeu existe en chinois. Votre édition pour console portable inclut-elle cette traduction ? Essayez l’exemple de The Tide Ledger.',
    },
    releases: {
      label: 'Une aventure fictive',
      headline: 'Un jeu, plusieurs réponses.',
      lead: 'Choisissez une langue et une plateforme. Les éditions en surbrillance réunissent les deux. Passez à l’anglais sur la même console portable pour voir les limites de la traduction.',
      items: [
        { id: 'handheld-asia', title: 'Console portable', body: 'L’édition Asia inclut le chinois traditionnel et le japonais. L’édition Japan indique uniquement le japonais.' },
        { id: 'pc-std', title: 'PC', body: 'Les éditions Standard et Deluxe incluent l’anglais, le japonais et le chinois traditionnel.' },
        { id: 'console-complete', title: 'Console', body: 'L’édition Complete ajoute le chinois traditionnel aux langues de l’édition Standard.' },
        { id: 'mobile-std', title: 'Mobile', body: 'L’annonce ne précise aucune langue. Une correspondance sur PC ne nous apprend rien sur cette version.' },
      ],
      caption: 'Comparer les quatre plateformes',
      link: 'Essayer le tableau des éditions',
    },
    versions: {
      text: 'Un pack de langue a sa propre version.',
      more: 'Vérifiez la version du jeu requise.',
    },
    store: {
      label: 'Contenus additionnels',
      headline: 'Le chapitre du phare est vendu séparément.',
      lead: 'Le coffret console inclut le chapitre supplémentaire. L’édition PC le propose en complément. Vérifiez le jeu de base et la version requise avant de choisir un pack.',
      link: 'Lire le contenu du coffret',
    },
    pages: {
      label: 'Jouer et contribuer',
      headline: 'De la première installation à la critique.',
      lines: {
        releases: 'Vérifier les détails de l’édition',
        store: 'Associer un pack au jeu de base',
        library: 'Retrouver vos sauvegardes dans Launcher',
        reviews: 'Indiquer la version jouée',
        guides: 'Écrire un indice pour une seule scène',
        creators: 'Créditer l’artiste d’un sprite',
      },
    },
    connections: {
      label: 'Dans tout l’index',
      headline: 'Reconnaître une scène d’une autre œuvre.',
      lead: 'Le bateau de ce jeu fictif apparaît d’abord dans un roman. Suivez la musique, les illustrations ou l’histoire pour repérer les changements.',
      tiles: [
        { to: 'visual-novels', line: 'Trouver une traduction pour l’édition PC' },
        { to: 'books', line: 'Choisir un chemin dans un livre-jeu' },
        { to: 'anime', line: 'Retrouver l’enregistrement au piano' },
        { to: 'manga', line: 'Lire le chapitre manquant' },
        { to: 'software', line: 'Vérifier les prérequis d’un outil' },
      ],
    },
    closing: 'Choisissez une édition, puis vérifiez les contenus additionnels.',
  },

  releases: {
    hero: {
      headline: 'Vérifiez ensemble la plateforme et la langue.',
      lead: 'Le titre sur la boîte voyage parfois plus loin que la traduction du jeu. Comparez les éditions de ce jeu fictif.',
    },
    filter: {
      label: 'Tableau des éditions',
      headline: 'Essayez une autre plateforme.',
      lead: 'Sur console portable, l’édition Asia indique le chinois traditionnel. Passez à la console de salon et cherchez l’édition Complete.',
      groups: { lang: 'Langue du texte', platform: 'Plateforme' },
      clear: 'Effacer les critères',
      none: 'Aucune édition répertoriée',
      result: 'Éditions correspondantes · {count}',
      resultNone: 'Aucune édition ne réunit les deux critères.',
      corner: 'Édition',
      caption: 'The Tide Ledger · Exemples d’éditions et de langues du texte',
    },
    states: {
      label: 'Sources',
      headline: 'Replacez la date dans son contexte.',
      lead: 'Une source qui annonce une sortie peut en dire peu sur ce qui est disponible aujourd’hui.',
      items: [
        { title: 'Annonce', body: 'Identifiez le jeu et la plateforme cités par l’éditeur.' },
        { title: 'Calendrier', body: 'Conservez la date prévue avec l’annonce.' },
        { title: 'Édition', body: 'Vérifiez quelle édition les joueurs ont effectivement reçue.' },
        { title: 'Report', body: 'Cherchez une date ultérieure du même éditeur.' },
        { title: 'Retrait de la vente', body: 'Une boutique peut retirer une fiche alors qu’un joueur possède encore un exemplaire.' },
      ],
    },
    languages: {
      label: 'Langue',
      headline: 'Allez au-delà du titre traduit.',
      lead: 'Pouvez-vous lire les menus, écouter les dialogues ou suivre les sous-titres ? Vérifiez la langue de chaque élément utile.',
      items: [
        { title: 'Texte inclus', body: 'Consultez l’édition pour votre plateforme et votre région.' },
        { title: 'Correctif séparé', body: 'Vérifiez l’édition source, le traducteur et la part du récit traduite.' },
        { title: 'Mise à jour ultérieure', body: 'Confirmez la version qui a ajouté la langue avant de compter dessus.' },
      ],
    },
    bundles: {
      label: 'Sommaire',
      headline: 'Explorez l’édition Complete.',
      lead: 'Dans cet exemple, le coffret inclut le jeu de base, une extension et une bande originale. Une nouvelle adaptation et un mod ont leurs propres prérequis.',
      tiles: [
        { title: 'Complete', body: 'Un coffret pour console' },
        { title: 'Jeu de base', body: 'L’histoire du port' },
        { title: 'Extension', body: 'Un nouveau chapitre au phare' },
        { title: 'Bande originale', body: 'L’enregistrement du trio' },
        { title: 'Remake', body: 'Une nouvelle adaptation indépendante' },
        { title: 'Module', body: 'Exige l’édition PC d’origine' },
      ],
      caption: 'Exemple de contenu pour The Tide Ledger. Vérifiez la fiche de votre édition.',
    },
    requirements: {
      label: 'Compatibilité',
      headline: 'Vérifiez la version concernée par la source.',
      lead: 'Les spécifications de l’éditeur et l’expérience d’un joueur répondent à des questions différentes.',
      tiles: [
        { title: 'Éditeur', body: 'Plateforme cible et prérequis' },
        { title: 'Retour de joueur', body: 'Matériel, réglages et version testés' },
        { title: 'Inconnu', body: 'Aucune source pour cette configuration' },
      ],
    },
    offers: {
      text: 'Le même titre',
      more: 'peut demander une autre installation.',
      note: 'Comparez les prérequis du pack à votre version avant de choisir un mod.',
    },
    closing: 'Suivez une édition du catalogue à votre appareil.',
  },

  store: {
    hero: {
      headline: 'Retrouvez le chapitre supplémentaire.',
      lead: 'Le phare figure dans le coffret console. Votre exemplaire PC s’arrête au port. Vérifiez les prérequis de l’extension séparée.',
    },
    checkout: {
      label: 'Contenu du coffret',
      headline: 'Vérifiez ce qui accompagne le jeu.',
      lead: 'Commencez par Contenu sur la fiche de l’édition de votre plateforme. Le nom du coffret ne donne qu’un indice.',
      items: [
        { title: 'Jeu de base', body: 'Cherchez l’histoire d’origine dans la liste.' },
        { title: 'Extension', body: 'Vérifiez si le chapitre supplémentaire fonctionne seul.' },
        { title: 'Plateforme', body: 'Confirmez que le pack est destiné à votre appareil.' },
        { title: 'Région', body: 'Vérifiez l’édition distribuée là où vous avez obtenu votre exemplaire.' },
        { title: 'Langue', body: 'Cherchez aussi la langue du chapitre supplémentaire en plus de celle du récit principal.' },
        { title: 'Version du jeu', body: 'Comparez la version requise à votre installation.' },
        { title: 'Autres packs', body: 'Vérifiez s’il manque un environnement d’exécution ou un autre complément.' },
        { title: 'Source', body: 'Cherchez un renvoi aux notes de version de l’éditeur.' },
      ],
    },
    purchase: {
      label: 'Un exemple',
      headline: 'Retrouvez les prérequis d’un pack de langue.',
      lead: 'Le pack et le jeu ont des numéros de version différents. Vérifiez-les ensemble.',
      steps: [
        { title: 'Jeu', body: 'The Tide Ledger' },
        { title: 'Édition', body: 'PC Standard' },
        { title: 'Complément', body: 'Lighthouse' },
        { title: 'Pack', body: 'Version 3.1' },
        { title: 'Requis', body: 'Jeu 1.0' },
        { title: 'À vérifier', body: 'Version installée' },
      ],
    },
    keep: {
      label: 'Packs de langue',
      headline: 'Trouvez une traduction vendue séparément.',
      lead: 'Dans le guide des jeux, Éditions affiche les langues indiquées pour chaque édition. Une traduction séparée peut manquer à ces résultats.',
      more: 'Sélectionnez votre plateforme et utilisez Afficher toutes les langues. Ouvrez l’édition et consultez Correctifs, packs de langue et autres packs.',
    },
    privacy: {
      text: 'Un achat peut figurer dans la bibliothèque',
      more: 'avant que le jeu arrive sur cet ordinateur.',
      note: 'Noter où vous avez acheté un exemplaire vous aide à le retrouver. La boutique garde le contrôle du téléchargement.',
    },
    refuses: {
      label: 'Quatre résultats possibles',
      headline: 'Déterminez ce qui vous manque.',
      items: [
        { title: 'Inclus', body: 'Le coffret indique le chapitre et la langue voulus.' },
        { title: 'Séparé', body: 'Le chapitre nécessite un pack adapté à votre édition.' },
        { title: 'Version différente', body: 'Le pack mentionne une ancienne version du jeu. Consultez les notes de compatibilité de l’auteur.' },
        { title: 'À confirmer', body: 'La fiche omet la version requise. Cherchez une autre source.' },
      ],
    },
    closing: 'Vérifiez le jeu de base avant de choisir un pack.',
  },

  library: {
    hero: {
      headline: 'Un titre, deux installations.',
      lead: 'Vous gardez la traduction et l’original sur le même PC. Quelle installation contient la sauvegarde de dimanche dernier ?',
    },
    status: {
      label: 'Trouver la bonne fiche',
      headline: 'Partez de la question à résoudre.',
      items: [
        { title: 'Quelle édition', body: 'Le catalogue identifie la plateforme et la version.' },
        { title: 'Quel exemplaire', body: 'La bibliothèque garde une trace personnelle de l’édition et de sa provenance.' },
        { title: 'Quelle installation', body: 'Launcher conserve le programme, le dossier de travail et les emplacements des sauvegardes de chaque exemplaire local.' },
        { title: 'Quel parcours', body: 'Le journal de lecture d’un roman visuel appartient à une installation.' },
        { title: 'Quelle durée', body: 'Footprints peut conserver un total par plateforme en plus des sessions individuelles.' },
      ],
    },
    slots: {
      label: 'Notes d’un joueur',
      headline: 'Donnez une place à chaque exemplaire.',
      lead: 'La même aventure peut tenir sur une cartouche et dans deux dossiers différents d’un PC.',
      columns: ['Exemplaire', 'Édition', 'Dernière visite'],
      rows: [
        { slot: 'Cartouche', release: 'Console portable, Asia', state: 'Traversée terminée' },
        { slot: 'Original', release: 'PC, version 1.0', state: 'Arrivée sur le quai' },
        { slot: 'Traduction', release: 'PC, version 1.2', state: 'Arrivée au phare' },
      ],
      caption: 'Notes d’un joueur fictif. Un relevé d’achat seul ne dit rien sur la dernière scène.',
    },
    together: {
      label: 'Une collection',
      headline: 'Gardez le reste de l’histoire en vue.',
      lead: 'Un groupe de lecture pourrait lire le roman, regarder l’épisode et jouer à l’adaptation. Chaque support offre au groupe un autre point de rencontre.',
      tiles: [
        { to: 'games', name: 'Jeu', at: 'Chapitre du phare' },
        { to: 'books', name: 'Roman', at: 'La lettre' },
        { to: 'anime', name: 'Série animée', at: 'Épisode 8' },
        { to: 'manga', name: 'Manga', at: 'Chapitre 11' },
        { to: 'visual-novels', name: 'Roman visuel', at: 'Parcours du peintre' },
      ],
      caption: 'Étapes proposées dans The Tide Ledger.',
    },
    playtime: {
      label: 'Temps de jeu',
      headline: 'Vérifiez les éventuels doublons.',
      lead: 'Une plateforme indique 90 heures de jeu. Votre portable a aussi enregistré la session de dimanche. Le total de la plateforme l’inclut peut-être déjà.',
      items: [
        { title: 'Total de la plateforme', body: 'Conservez le total avec sa source.' },
        { title: 'Session locale', body: 'Notez l’installation et la durée sur cet appareil.' },
        { title: 'Heure de début absente', body: 'Indiquez un jour ou une durée si vous ne vous souvenez que de cela.' },
        { title: 'Ordinateur partagé', body: 'Sélectionnez uniquement vos propres sessions terminées avant de les envoyer à Footprints.' },
      ],
      note: 'Une durée seule ne permet pas de savoir si l’histoire est terminée.',
    },
    takeout: {
      text: 'Déplacer un jeu',
      more: 'peut laisser les sauvegardes derrière vous.',
      note: 'Launcher est en développement pour Windows x64. Son guide explique comment vérifier les dossiers d’une installation après un déplacement.',
    },
    closing: 'Retrouvez l’installation de votre dernière sauvegarde.',
  },

  reviews: {
    hero: {
      headline: 'Dites à quelle version vous avez joué.',
      lead: 'Votre critique décrit un problème de sauvegarde. Une mise à jour l’a corrigé une semaine plus tard. Le numéro de version explique ces deux constats.',
    },
    versions: {
      label: 'Historique des versions',
      headline: 'Un correctif change la recommandation.',
      lead: 'Comparez ce que les joueurs ont essayé avant de conclure que leurs témoignages se contredisent.',
      tiles: [
        { title: '1.0', body: 'Échec d’une sauvegarde sur le quai' },
        { title: '1.1', body: 'Le correctif répare cette sauvegarde' },
        { title: '1.2', body: 'Ajout d’un chapitre' },
        { title: '2.0', body: 'Modification de la carte' },
        { title: 'Complete', body: 'Extension incluse' },
      ],
      caption: 'Historique fictif des versions de The Tide Ledger.',
    },
    who: {
      label: 'Public',
      headline: 'Lisez la question derrière une note.',
      lead: 'Un groupe peut s’intéresser à la qualité de la traduction. Un autre juge peut-être toute l’aventure.',
      items: [
        { title: 'Sujet', body: 'Vérifiez quelle édition ou quelle œuvre la critique concerne.' },
        { title: 'Groupe', body: 'Identifiez le public à l’origine de la note.' },
        { title: 'Sources', body: 'Lisez la critique associée pour comprendre le jugement.' },
      ],
    },
    targets: {
      label: 'Angle',
      headline: 'Donnez un détail utile à un autre joueur.',
      lead: 'Choisissez l’aspect de l’expérience que vous souhaitez décrire.',
      tiles: [
        { title: 'Histoire', body: 'Le choix sur le quai' },
        { title: 'Traduction', body: 'La formulation de la lettre' },
        { title: 'Réalisation', body: 'Le piano et les cloches du port' },
        { title: 'Édition', body: 'Le correctif de sauvegarde sur PC' },
        { title: 'Interprétation', body: 'La voix du capitaine dans le doublage' },
      ],
    },
    rules: {
      label: 'Écrire une critique',
      headline: 'Formulez une recommandation vérifiable.',
      items: [
        { title: 'Préciser la configuration', body: 'Indiquez la plateforme et la version essayées.' },
        { title: 'Nommer les compléments', body: 'Une extension peut expliquer pourquoi vous avez vu une autre fin.' },
        { title: 'Signaler les révélations', body: 'Prévenez avant de discuter du choix final.' },
        { title: 'Dater l’observation', body: 'Une mise à jour ultérieure peut modifier l’expérience du prochain joueur.' },
      ],
    },
    talk: {
      text: 'Une critique décrit votre expérience.',
      more: 'Une correction exige une source.',
      note: 'Utilisez le wiki pour proposer de modifier les prérequis indiqués. Donnez la source de la version corrigée.',
    },
    closing: 'Choisissez le bon public pour votre critique.',
  },

  guides: {
    hero: {
      headline: 'Un indice pour une version.',
      lead: 'Le bateau manque au quai. Avant de dévoiler la solution, vérifiez le chapitre et l’édition du joueur.',
    },
    fog: {
      label: 'Premier indice',
      headline: 'Gardez la réponse pour plus tard.',
      lead: 'Indiquez au joueur dans quelle direction chercher. Placez la solution complète dans une section distincte avec un avertissement clair.',
    },
    guides: {
      label: 'Versions',
      headline: 'Sur la carte agrandie, le débarcadère se déplace.',
      lead: 'Un guide de la version 1.0 dirige les joueurs vers l’est. Dans la version 2.0, une passerelle s’ouvre à l’ouest.',
      more: 'Donnez des indications propres à chaque version et précisez si vous avez utilisé l’extension du phare.',
    },
    rules: {
      label: 'Wiki',
      headline: 'Transformez une observation de joueur en correction.',
      items: [
        { title: 'Trouver l’édition', body: 'Identifiez la version PC et les compléments concernés.' },
        { title: 'Chercher une source', body: 'Retrouvez la carte dans les notes de version.' },
        { title: 'Vérifier la fiche', body: 'Comparez le lieu indiqué à cette source.' },
        { title: 'Proposer une modification', body: 'Indiquez la version et renvoyez à la carte concernée.' },
        { title: 'Vérifier le résultat', body: 'Suivez la proposition dans Historique et répondez aux autres sources.' },
      ],
    },
    adaptations: {
      label: 'Autres versions',
      headline: 'Suivez le bateau au fil des adaptations.',
      lead: 'Le roman d’origine décrit une lettre. Le jeu vous laisse la garder cachetée. Rattachez chaque scène à l’œuvre qui la raconte.',
      chain: [
        { to: 'books', name: 'Roman', line: 'La lettre arrive au port' },
        { to: 'manga', name: 'Manga', line: 'Le peintre gagne l’intérieur des terres', rel: 'D’après le roman' },
        { to: 'anime', name: 'Série animée', line: 'Un piano résonne sur le quai', rel: 'D’après le roman' },
        { to: 'visual-novels', name: 'Roman visuel', line: 'La lettre ouvre un parcours', rel: 'D’après le roman' },
        { to: 'games', name: 'Jeu', line: 'Le bateau part à l’aube', rel: 'D’après l’anime' },
      ],
      note: 'L’ordre proposé peut différer de l’ordre de publication. Expliquez votre choix.',
      caption: 'Exemple tiré des œuvres fictives de The Tide Ledger.',
    },
    zone: {
      text: 'Un club peut comparer les parcours',
      more: 'et partager un guide avec les nouveaux venus.',
      note: 'Utilisez un Realm pour la discussion. Une Zone peut présenter le guide et son ordre de lecture.',
    },
    closing: 'Citez la version qui justifie une correction.',
  },

  creators: {
    hero: {
      headline: 'Créditez l’artiste du sprite.',
      lead: 'Le gardien du phare apparaît sur un écran titre et dans un jeu. Partez de l’illustration, puis vérifiez la version utilisée par le jeu.',
    },
    rights: {
      label: 'Ressources graphiques',
      headline: 'Remontez à la source de l’image.',
      items: [
        { title: 'Illustration', body: 'Identifiez l’illustration ou la planche de sprites d’origine.' },
        { title: 'Créateur', body: 'Conservez le nom et le rôle indiqués avec l’œuvre.' },
        { title: 'Version', body: 'Vérifiez le format et la taille du fichier utilisé dans cette version.' },
        { title: 'Conditions', body: 'Cherchez les conditions citées pour le fichier exact que vous souhaitez utiliser.' },
      ],
    },
    ledger: {
      label: 'Planche de sprites',
      headline: 'Comparez la grille au fichier.',
      rows: [
        { label: 'Le gardien du phare' },
        { label: '128 × 64 px', op: 'Planche' },
        { label: '4 × 2', op: 'Grille' },
        { label: '32 × 32 px', op: 'Case' },
        { label: '8 cases', op: 'Total', total: true },
        { label: '6 images dans le cycle de marche' },
      ],
      note: 'Une planche de huit cases peut contenir une animation de six images. Deux cases peuvent servir à des poses d’une autre scène.',
      reserve: 'Une révision plus grande qui garde la même grille peut changer la taille des cases.',
      caption: 'Exemple d’illustration de The Tide Ledger.',
    },
    name: {
      label: 'Contributions',
      headline: 'Suivez un nom à travers plusieurs œuvres.',
      lead: 'Un même artiste peut illustrer une couverture et concevoir un personnage pour l’adaptation. Chaque attribution doit préciser son rôle.',
      tiles: [
        { to: 'games', name: 'Jeu', role: 'Création de sprites' },
        { to: 'books', name: 'Roman', role: 'Illustration de couverture' },
        { name: 'Bande originale', role: 'Illustration de pochette' },
        { to: 'anime', name: 'Série animée', role: 'Conception de personnages' },
      ],
      caption: 'Contributions possibles d’un même artiste.',
    },
    home: {
      label: 'Versions',
      headline: 'Laissez une référence utile au prochain artiste.',
      lead: 'Donnez un titre à l’illustration, nommez son auteur et liez la version utilisée dans le jeu.',
      more: 'Si une version ultérieure modifie la grille, notez les nouvelles dimensions avec cette version et gardez la source antérieure.',
    },
    rules: {
      text: 'Un aperçu aide à identifier l’illustration.',
      more: 'Le fichier a ses propres conditions.',
      note: 'Consultez la source du fichier lui-même. L’aperçu d’une galerie peut avoir d’autres conditions.',
    },
    closing: 'Comparez l’illustration au fichier que vous possédez.',
  },
};

export default {
  id: 'games',
  base: '/games/',
  name: 'Jeux',
  theme: { kind: 'games' },
  next: 'software',
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Jeux par édition et plateforme',
        description:
          'Essayez le tableau des éditions d’un jeu d’aventure fictif. Associez une langue à une plateforme, puis vérifiez le contenu de cette édition.',
      },
    },
    {
      slug: 'releases',
      label: 'Éditions',
      meta: {
        title: 'Choisir une édition jouable sur votre appareil',
        description:
          'Vérifiez la région, la plateforme, la langue et les chapitres d’une même édition avant de chercher un correctif.',
      },
    },
    {
      slug: 'store',
      label: 'Contenus additionnels',
      meta: {
        title: 'Vérifier le contenu d’un coffret de jeu',
        description:
          'Voyez ce qui accompagne le jeu de base, si une extension exige un autre pack et quelle version nécessite un pack de langue.',
      },
    },
    {
      slug: 'library',
      label: 'Bibliothèque de jeux',
      meta: {
        title: 'Trouver le bon exemplaire d’un jeu',
        description:
          'Distinguez un achat en bibliothèque des installations locales, sauvegardes et mods dans Launcher.',
      },
    },
    {
      slug: 'reviews',
      label: 'Critiques',
      meta: {
        title: 'Évaluer la version jouée',
        description:
          'Indiquez la plateforme et la version de votre critique pour qu’un autre joueur puisse vérifier si une modification le concerne.',
      },
    },
    {
      slug: 'guides',
      label: 'Guides',
      meta: {
        title: 'Écrire un guide pour une version précise du jeu',
        description:
          'Identifiez la scène, l’édition et les contenus facultatifs avant de donner un indice ou de proposer une correction.',
      },
    },
    {
      slug: 'creators',
      label: 'Créateurs',
      meta: {
        title: 'Créditer les illustrations d’un jeu',
        description:
          'Suivez un sprite de la scène à son créateur, à la version du fichier et à sa source.',
      },
    },
  ],
  strings,
} satisfies MiniSite<GamesStrings>;
