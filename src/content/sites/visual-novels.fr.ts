import type { Item, Meta, MiniSite, PartId } from '../schema';
import type { Dim, VnRelease, VnStrings } from './visual-novels';

const meta = (title: string, description: string): Meta => ({ title, description });

const releases: VnRelease[] = [
  { id: 'r1', name: 'Original japonais 1.02', values: { language: 'ja', platform: 'pc', region: 'jp', coverage: 'full' }, translator: 'Aucun', source: 'Aucun', status: 'Officielle' },
  { id: 'r2', name: 'Édition console en chinois', values: { language: 'zh', platform: 'console', region: 'tw', coverage: 'full' }, translator: 'Éditeur', source: 'Original japonais', status: 'Officielle' },
  { id: 'r3', name: 'Patch amateur 1.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'partial' }, coverageNote: 'Route commune et deux routes', translator: 'Quay Circle', source: 'PC 1.02', status: 'Non officielle' },
  { id: 'r4', name: 'Patch amateur 2.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'full' }, translator: 'Quay Circle', source: 'PC 1.02', status: 'Non officielle' },
  { id: 'r5', name: 'Version de démonstration en anglais', values: { language: 'en', platform: 'pc', region: 'any', coverage: 'trial' }, translator: 'Éditeur', source: 'Version d’origine', status: 'Officielle' },
  { id: 'r6', name: 'Version mobile', values: { language: 'ja', platform: 'mobile', region: 'tw', coverage: 'full' }, titleLanguage: 'zh', translator: 'Aucun', source: 'Aucun', status: 'Officielle' },
];

const strings = {
  /** Labels shared by several pages of this site. */
  shared: {
    demo: 'Exemple de données',
    dims: { language: 'Langue', platform: 'Plateforme', region: 'Région', coverage: 'Contenu' } as Record<Dim, string>,
    columns: { name: 'Version', translator: 'Traducteur', source: 'Source', status: 'Statut' },
    options: {
      language: { zh: 'Chinois traditionnel', ja: 'Japonais', en: 'Anglais' },
      platform: { pc: 'Ordinateur', console: 'Console', mobile: 'Mobile' },
      region: { jp: 'Japon', tw: 'Taïwan', any: 'Toutes les régions' },
      coverage: { full: 'Complète', partial: 'Partielle', trial: 'Démo' },
    } as Record<Dim, Record<string, string>>,
    /** Followed by the name of the condition a release fails. */
    fails: 'Manque · ',
    titleOnly: 'Titre en chinois uniquement',
    match: 'Correspondance',
    closed: 'Pas encore lu',
    nextPage: 'Page suivante',
    nextSite: 'Domaine suivant',
    nextSiteLine: 'Comparez les outils proposés par un serveur.',
    /** The closing statement on every page of the site. */
    closing: 'Vérifiez la version à l’origine de la traduction.',
    releases,
  },

  images: {
    routes: 'Une bande de papier violet se divise sur un fond blanc chaud. Une branche bleue se prolonge vers la droite.',
    window: 'Des feuilles violettes, bleues et roses se superposent, traversées par une même ouverture.',
    thread: 'Deux feuilles violettes, l’une claire et l’autre foncée, sont reliées par des trous, comme une traduction et sa source.',
    fold: 'Une bande de papier violet se déplie par étapes, avec une extrémité encore pliée.',
    sites: 'Une même feuille violette forme deux structures distinctes qui partagent une base reliée.',
  },

  landing: {
    hero: {
      headline: 'Lisez chaque parcours dans votre langue.',
      lede: 'Le premier patch s’arrête avant la fin du peintre. Essayez les versions fictives de The Tide Ledger pour en trouver une qui va plus loin.',
    },
    match: {
      label: 'Jeu et patch',
      headline: 'Le numéro d’un patch désigne le patch.',
      body: 'Le patch 2.0 de Quay Circle traduit tous les parcours. Il exige toujours la version 1.02 du jeu PC original. Vérifiez les prérequis du patch avant de le choisir.',
      queriesLabel: 'Texte intégral en chinois traditionnel',
      /** A match: the release's name, then its translator and source. */
      answer: '{name} par {translator}, d’après {source}.',
      none: 'L’édition mobile a un titre chinois. Ses dialogues sont en japonais.',
      caption: 'Exemples de résultats pour le même récit sur trois plateformes.',
    },
    statement: { text: 'Le nom sur la boîte', more: 'peut être le seul élément dans votre langue.' },
    parts: {
      label: 'Points à vérifier',
      headline: 'Vérifiez l’exemplaire que vous comptez lire.',
      body: 'Le catalogue de romans visuels est en développement. Voici les indices qui distinguent les éditions.',
      notes: {
        identity: 'Vérifiez l’œuvre originale derrière le titre traduit.',
        editions: 'Associez la version du jeu au pack de langue.',
        names: 'Comparez le titre sur la boîte à la langue du texte.',
        credits: 'Cherchez le nom de l’équipe dans les notes de traduction.',
        relations: 'Remontez d’un portage ou d’une adaptation à l’œuvre d’origine.',
        facets: 'Regroupez plateforme, langue et part du récit traduite.',
        progress: 'Dans Launcher, un journal de lecture local appartient à une installation.',
        wiki: 'Citez la version et le parcours qui révèlent un détail sur un personnage.',
      } as Partial<Record<PartId, string>>,
    },
    pagesIndex: {
      label: 'Autres pistes',
      headline: 'Après avoir choisi une version.',
      rows: {
        releases: 'Comparer les versions',
        translations: 'Vérifier les parcours couverts par le patch',
        characters: 'Identifier une voix au générique',
        spoilers: 'Écrire un indice sans dévoiler la suite',
        wiki: 'Citer le choix qui a mené à une réplique',
        zones: 'Comparer les guides de deux clubs de lecture',
      } as Record<string, string>,
    },
    neighbours: {
      label: 'Adaptations',
      headline: 'Suivez le peintre au-delà de ce parcours.',
      body: 'Le même personnage suit un autre chemin sur papier et à l’écran. Ces exemples suivent les indices qui les relient.',
      items: [
        { kind: 'books', label: 'Choisir un chemin dans un livre-jeu' },
        { kind: 'anime', label: 'Retrouver l’enregistrement d’une scène' },
        { kind: 'manga', label: 'Lire le chapitre omis dans la saison' },
        { kind: 'games', label: 'Vérifier quelle édition inclut l’extension' },
      ] as { kind: 'books' | 'anime' | 'manga' | 'games'; label: string }[],
    },
  },

  releases: {
    hero: {
      headline: 'Vérifiez le jeu de base.',
      lede: 'Un patch peut traduire toute l’histoire et exiger une ancienne version. Cet exemple compare les éditions du jeu et les packs séparés.',
    },
    matrix: {
      label: 'Exemples de versions',
      headline: 'Trouvez la traduction intégrale sur PC.',
      body: 'La première sélection cherche le texte intégral en chinois traditionnel sur PC. Comparez les deux patchs amateurs à l’original.',
      filtersLabel: 'Trouver une version',
      any: 'Toutes',
      count: '{n} versions sur {total} correspondent',
      note: 'Le patch amateur 2.0 exige la version PC 1.02. Vérifiez votre jeu avant de choisir le patch.',
      caption: 'The Tide Ledger · Éditions et packs fictifs',
    },
    languages: {
      text: 'Le titre dit une chose.',
      more: 'Les dialogues peuvent en dire une autre.',
      body: 'L’édition mobile de cet exemple porte un titre chinois. Le jeu lui-même est en japonais et ne figure donc pas parmi les résultats de texte en chinois.',
    },
    coverage: {
      label: 'Part du récit traduite',
      headline: 'Vérifiez où s’arrête la traduction.',
      body: 'Un patch couvre le début et deux parcours. Un autre inclut la fin du peintre.',
      items: [
        { title: 'Complet', body: 'La traduction couvre tous les parcours de cette édition.' },
        { title: 'Partiel', body: 'Cherchez la liste des parcours traduits avant votre premier choix.' },
        { title: 'Démo', body: 'L’extrait anglais s’arrête après le prologue.' },
      ] as Item[],
    },
    status: {
      label: 'Source',
      headline: 'Lisez les notes de version.',
      body: 'Vérifiez qui a publié le pack et si la version trouvée est encore disponible.',
      items: [
        { title: 'Édition de l’éditeur', body: 'Vérifiez les langues indiquées par l’éditeur pour cette plateforme.' },
        { title: 'Patch amateur', body: 'Cherchez les notes de compatibilité de l’équipe et la version source.' },
        { title: 'Version retirée', body: 'Une ancienne référence peut décrire un pack devenu introuvable.' },
        { title: 'Édition annulée', body: 'Une annonce seule ne confirme pas la sortie d’une version jouable.' },
      ] as Item[],
    },
    follow: {
      label: 'Packs séparés',
      headline: 'Gardez la plateforme et élargissez la recherche de langues.',
      body: 'Le manuel montre comment sélectionner Afficher toutes les langues et ouvrir les packs d’une édition. Une traduction séparée peut manquer à la liste des langues du jeu de base.',
    },
    finale: 'Comparez les deux patchs de Quay Circle.',
  },

  translations: {
    hero: {
      headline: 'Le premier patch laisse une fin en japonais.',
      lede: 'Quay Circle reprend une traduction de The Tide Ledger. Comparez les deux patchs de l’équipe avant de commencer le parcours du peintre.',
    },
    lineage: {
      label: 'Attribution de traduction',
      headline: 'L’édition console vient de l’éditeur.',
      body: 'L’édition de l’éditeur inclut du texte chinois. La traduction PC vient d’une équipe amateur. Une langue commune renseigne peu sur la formulation ou les fichiers nécessaires.',
    },
    record: {
      label: 'Notes du patch',
      headline: 'Allez au-delà du numéro de version.',
      items: [
        { title: 'Équipe', body: 'Quay Circle a traduit l’édition PC.' },
        { title: 'Jeu de base', body: 'Les deux patchs mentionnent la version PC japonaise 1.02.' },
        { title: 'Portée', body: 'Le patch 1.0 traduit le parcours commun et deux parcours de personnages.' },
        { title: 'Révision', body: 'Le patch 2.0 ajoute la fin du peintre. Il utilise toujours l’ancienne version du jeu.' },
      ] as Item[],
    },
    reviews: {
      text: 'Évaluez la traduction',
      more: 'que vous avez lue.',
      body: 'Si une phrase change dans un patch ultérieur, précisez la version dont vous commentez la formulation.',
    },
    several: {
      label: 'Versions',
      headline: 'Deux lecteurs peuvent se souvenir de répliques différentes.',
      body: 'Avant de corriger une citation, comparez le pack de langue et le jeu de base des deux exemplaires. La phrase vient peut-être de la traduction console.',
    },
    teams: {
      label: 'Équipes de traduction',
      headline: 'Donnez au prochain lecteur de quoi vérifier.',
      items: [
        { title: 'Attribution', body: 'Nommez les personnes ou le groupe responsables de cette version.' },
        { title: 'Prérequis', body: 'Indiquez la plateforme et la version du jeu testées.' },
        { title: 'Couverture', body: 'Indiquez les parcours et les bonus traduits.' },
        { title: 'Corrections', body: 'Identifiez le passage et la version concernés par une modification.' },
      ] as Item[],
    },
    finale: 'Suivez un nom traduit jusqu’à la voix au générique.',
  },

  characters: {
    hero: {
      headline: 'Retrouvez la voix derrière un surnom.',
      lede: 'Le capitaine signe une lettre d’un nom et répond à un autre sur le quai. Quel personnage figure dans la distribution ?',
    },
    variants: {
      label: 'Apparitions',
      headline: 'Vérifiez qui parle dans cette scène.',
      body: 'Un nom peut désigner plusieurs personnes. Comparez chaque apparition avant de conclure que deux mentions décrivent le même rôle.',
      items: [
        { title: 'Sur le quai', body: 'Le capitaine prend la lettre des mains du peintre.' },
        { title: 'Dans la traduction', body: 'L’équipage donne un surnom au capitaine.' },
        { title: 'Dans le portage', body: 'Un nouveau comédien double la même scène dans la version console.' },
      ] as Item[],
      caption: 'Exemple tiré de The Tide Ledger. Vérifiez la distribution de la version entendue.',
    },
    names: {
      label: 'Noms',
      headline: 'Gardez les révélations ultérieures hors de la distribution.',
      body: 'Un surnom employé au début peut aider à la première lecture. Un nom révélé dans une fin ultérieure demande un avertissement.',
      columns: { kind: 'Type', language: 'Langue', where: 'Œuvre', spoiler: 'Révélation' },
      rows: [
        { kind: 'Nom réel', language: 'Japonais', where: 'Scène d’ouverture', spoiler: 'Sans révélation' },
        { kind: 'Nom traduit en chinois', language: 'Chinois traditionnel', where: 'Édition console', spoiler: 'Sans révélation' },
        { kind: 'Surnom', language: 'Japonais', where: 'Parcours commun', spoiler: 'Sans révélation' },
      ],
      hidden: { kind: 'Nom véritable', spoiler: 'Révélé au deuxième parcours' },
      caption: 'Exemples de noms regroupés selon le moment où le lecteur les découvre.',
    },
    credits: {
      label: 'Distribution',
      headline: 'Suivez le rôle et l’édition.',
      body: [
        'Comparez le personnage à l’interprète cité dans la distribution. Un portage peut changer de comédien ou ajouter une voix à une scène jusque-là muette.',
        'Une personne peut aussi écrire des scénarios, illustrer un livre ou jouer dans une autre adaptation. Vérifiez son rôle pour chaque œuvre.',
      ],
    },
    query: {
      label: 'Vérification d’une attribution',
      headline: 'Associez la scène au bon personnage.',
      body: 'Supposons que le générique cite un marin à l’écharpe rouge. Un autre personnage sur le quai porte les mêmes couleurs.',
      items: [
        { title: 'Rôle correspondant', body: 'Dans la scène, le marin à l’écharpe rouge remet la lettre.' },
        { title: 'Autre rôle', body: 'Un passager en manteau rouge se tient derrière le marin.' },
      ] as Item[],
      caption: 'Un indice visuel réduit la recherche. Le rôle cité aide à confirmer la correspondance.',
    },
    finale: 'Laissez le lecteur découvrir l’autre nom du capitaine.',
  },

  spoilers: {
    hero: {
      headline: 'Donnez un indice qui s’arrête au choix.',
      lede: 'Un joueur qui cherche le parcours du peintre doit savoir quelle lettre garder. Le nom à l’intérieur peut attendre.',
    },
    fold: {
      label: 'Divulgâchage',
      headline: 'Gardez l’explication pour plus tard.',
      body: 'Proposez un premier indice près du choix. Placez l’explication dans une section distincte avec le parcours et un avertissement clair.',
    },
    route: {
      label: 'Exemple de guide',
      headline: 'Première visite sur le quai.',
      here: 'Vous en êtes ici',
      nodes: [
        { name: 'Prologue', fact: '' },
        { name: 'Route commune', fact: 'Le peintre vous tend une lettre.' },
        { name: 'Choix', fact: '' },
        { name: 'Premier parcours', fact: 'Vous gardez l’enveloppe cachetée.' },
        { name: 'Première fin', fact: '' },
        { name: 'Deuxième parcours', fact: 'Le capitaine signe une lettre.' },
        { name: 'Dernière fin', fact: 'Le peintre revient.' },
      ],
      /** Index of the reader's position in `nodes`. */
      at: 3,
      caption: 'Cet exemple masque les détails au-delà du premier parcours.',
      rules: [
        { title: 'Introduction', body: 'Présentez le peintre sans dévoiler le contenu de la lettre.' },
        { title: 'Choix', body: 'Indiquez au lecteur quelle option ouvre le parcours.' },
        { title: 'Fin', body: 'Prévenez les lecteurs avant d’expliquer la suite.' },
        { title: 'Autres parcours', body: 'Séparez le deuxième parcours. Terminer un chemin laisse les autres ouverts.' },
      ] as Item[],
    },
    votes: {
      label: 'Descriptions',
      headline: 'Une étiquette utile peut aussi gâcher une surprise.',
      body: 'Demandez-vous si un terme aide à choisir l’œuvre et s’il risque de dévoiler l’intrigue trop tôt.',
      columns: { tag: 'Étiquette', fit: 'Utile', spoiler: 'Révélation' },
      rows: [
        { tag: 'Cadre portuaire', fit: 'Oui', spoiler: 'Non' },
        { tag: 'Fins multiples', fit: 'Oui', spoiler: 'Non' },
      ],
      hidden: { fit: 'Oui', spoiler: 'Révéler après le deuxième parcours' },
      caption: 'Choix éditoriaux pour ce guide fictif.',
    },
    filters: {
      label: 'Notes de lecture',
      headline: 'Commencez par la description la plus générale.',
      body: [
        '« Un mystère en bord de mer avec plusieurs fins » indique à un nouveau lecteur le type de récit à attendre.',
        'Réservez les noms au cœur du mystère à une section ultérieure pour les lecteurs qui ont terminé ce parcours.',
      ],
    },
    apart: {
      text: 'Un avertissement peut nommer le parcours',
      more: 'sans en dévoiler l’issue.',
      body: 'Un joueur peut avoir vu une fin et vouloir encore découvrir les autres sans aide.',
    },
    readings: {
      label: 'Groupes de lecture',
      headline: 'Convenez d’un point d’arrêt.',
      body: 'Un premier groupe peut s’arrêter au parcours commun. Un autre peut discuter de toutes les fins. Précisez le périmètre au début de chaque discussion.',
    },
    finale: 'Citez une réplique sans la mettre dans le titre.',
  },

  wiki: {
    hero: {
      headline: 'Donnez au lecteur de quoi retrouver une réplique.',
      lede: 'La réponse du peintre change selon un choix antérieur. Citez la version et le parcours pour permettre à quelqu’un d’autre de vérifier la scène.',
    },
    steps: {
      label: 'Notes sur les sources',
      headline: 'Partez de l’exemplaire lu.',
      items: [
        { title: 'Identifier la version', body: 'Indiquez la plateforme, la version du jeu de base et la langue.' },
        { title: 'Nommer le patch', body: 'Ajoutez l’équipe de traduction et la version si le texte vient d’un pack séparé.' },
        { title: 'Décrire le parcours', body: 'Incluez le choix antérieur qui modifie la réponse.' },
        { title: 'Trouver la scène', body: 'Utilisez un jour, un lieu et le personnage qui parle pour situer la réplique.' },
        { title: 'Vérifier l’affirmation', body: 'Comparez le passage à la citation existante avant de proposer une correction.' },
      ] as Item[],
    },
    locator: {
      label: 'Référence à une source',
      headline: 'La lettre sur le quai.',
      body: 'Un lecteur qui possède la même édition peut suivre ces indices jusqu’à l’échange.',
      fields: [
        { label: 'Jeu', value: 'PC 1.02', code: true },
        { label: 'Traduction', value: 'Quay Circle 2.0', code: true },
        { label: 'Scène', value: 'Troisième jour sur le quai', code: false },
        { label: 'Choix', value: 'Garder la lettre cachetée', code: false },
      ],
      caption: 'Exemple tiré de The Tide Ledger. Un autre choix peut mener à une autre réponse.',
    },
    local: {
      text: 'La réplique est une preuve.',
      more: 'Son sens peut faire débat.',
      body: [
        'Indiquez ce qu’a dit le peintre dans cette version.',
        'Expliquez votre interprétation de la réponse dans une discussion.',
        'Si une autre traduction change le sens, indiquez sa source séparément.',
      ],
    },
    zone: {
      label: 'Wiki',
      headline: 'Proposez une correction qu’un autre lecteur peut vérifier.',
      body: [
        'Consultez les sources existantes dans Détails. Si la fiche cite le mauvais traducteur, comparez les notes de version au nom indiqué.',
        'Citez l’édition concernée dans la proposition. Suivez son évolution dans Historique.',
      ],
    },
    finale: 'Comparez les explications de la même scène dans deux communautés.',
  },

  zones: {
    hero: {
      headline: 'Deux clubs, deux façons d’aborder la même histoire.',
      lede: 'Un groupe lit l’original japonais. Un autre commence par une traduction chinoise. Chaque guide peut présenter le roman dans sa propre langue.',
    },
    mirror: {
      label: 'Deux guides',
      headline: 'La fiche qu’ils partagent.',
      body: 'Les groupes partagent l’identité de l’œuvre et choisissent quelle édition présenter en premier.',
      columns: { field: '', zh: 'Guide chinois', ja: 'Guide japonais' },
      rows: [
        { field: 'Édition', zh: 'Traduction console', ja: 'Original PC' },
        { field: 'Première étape', zh: 'Notes du traducteur', ja: 'Distribution' },
        { field: 'Ordre de lecture', zh: 'Le peintre d’abord', ja: 'Le capitaine d’abord' },
      ],
      /** The row both sites share, set across both columns. */
      shared: { field: 'Œuvre', value: 'The Tide Ledger' },
      caption: 'Exemple de deux groupes de lecture qui présentent la même œuvre.',
    },
    zone: {
      label: 'Zone',
      headline: 'Offrez un point d’entrée au nouveau lecteur.',
      items: [
        { title: 'Introduction', body: 'Précisez le récit et le public du guide.' },
        { title: 'Versions', body: 'Indiquez l’édition utilisée par chaque groupe.' },
        { title: 'Notes de parcours', body: 'Prévenez les lecteurs avant d’aborder les choix ultérieurs.' },
        { title: 'Sources', body: 'Liez les attributions et les notes de version qui fondent vos conseils.' },
        { title: 'Étape suivante', body: 'Renvoyez à la discussion du club si les accès le permettent.' },
      ] as Item[],
    },
    space: {
      label: 'Où aller',
      headline: 'Choisissez le lieu selon la question.',
      items: [
        { title: 'Zone', body: 'Lisez une introduction à un sujet préparée par un éditeur.' },
        { title: 'Realm', body: 'Discutez du parcours avec les membres d’un groupe.' },
        { title: 'Wiki', body: 'Examinez les sources d’une attribution.' },
        { title: 'Bibliothèque', body: 'Gardez une trace personnelle des éditions qui vous intéressent.' },
      ] as Item[],
    },
    community: {
      label: 'Un groupe de lecture',
      headline: 'Partagez ce qui aide le prochain lecteur.',
      items: [
        { title: 'Discussions', body: 'Indiquez les parcours terminés par le groupe.' },
        { title: 'Critique', body: 'Nommez le patch concerné par un avis sur la traduction.' },
        { title: 'Ordre de lecture', body: 'Expliquez pourquoi le parcours du peintre vient en premier.' },
        { title: 'Notes personnelles', body: 'Gardez votre propre liste des fins hors du guide public.' },
      ] as Item[],
    },
    script: {
      text: 'Un lieu peut porter',
      more: 'plusieurs noms.',
      body: 'Gardez la graphie de chaque édition. Un lecteur qui vérifie le texte japonais peut avoir besoin d’un autre indice que celui qui lit la traduction.',
    },
    creators: {
      label: 'Pour les contributeurs',
      headline: 'Reliez le guide à une attribution.',
      body: 'Incluez le nom de l’équipe et les notes de patch exactes que vous avez utilisées. Un autre groupe peut vérifier la référence même s’il recommande une édition différente.',
    },
    finale: 'Vérifiez les versions et la compatibilité dans un autre domaine.',
  },
};

export default {
  id: 'visual-novels',
  base: '/visual-novels/',
  name: 'Romans visuels',
  theme: { kind: 'visual-novels' },
  next: 'mcp',
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: meta(
        'Trouver une traduction pour votre roman visuel',
        'Comparez la langue, la plateforme et la part du récit couverte par les éditions et les patchs d’un roman visuel fictif.',
      ),
    },
    {
      slug: 'releases',
      label: 'Éditions',
      meta: meta(
        'Vérifier la version requise par un patch de langue',
        'Distinguez un titre traduit, une démo et un patch complet pour une version précise du jeu.',
      ),
    },
    {
      slug: 'translations',
      label: 'Traductions',
      meta: meta(
        'Comparer la portée de deux patchs',
        'Vérifiez le traducteur, le jeu de base et les parcours inclus dans chaque révision d’une traduction.',
      ),
    },
    {
      slug: 'characters',
      label: 'Personnages',
      meta: meta(
        'Vérifier l’attribution d’un personnage entre langues',
        'Utilisez la scène et la version pour retrouver un nom traduit ou un comédien de doublage sans dévoiler un autre parcours.',
      ),
    },
    {
      slug: 'spoilers',
      label: 'Divulgâchage',
      meta: meta(
        'Écrire un guide de parcours sans dévoiler la fin',
        'Choisissez ce que vous direz à un nouveau lecteur et où placer un avertissement pour un autre parcours.',
      ),
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: meta(
        'Citer une scène de roman visuel',
        'Donnez au lecteur la version, le patch, le parcours et le choix nécessaires pour vérifier une réplique dans son exemplaire.',
      ),
    },
    {
      slug: 'zones',
      label: 'Communautés',
      meta: meta(
        'Comparer les guides de lecture de deux communautés',
        'Découvrez comment des groupes de langues différentes peuvent présenter le même roman visuel à différents publics.',
      ),
    },
  ],
  strings,
} satisfies MiniSite<VnStrings>;
