import type { MiniSite } from '../schema';
import type { BooksStrings } from './books';

const strings: BooksStrings = {
  common: {
    contents: 'Contenu de cette page',
    nextPage: 'Page suivante',
    nextSite: 'Dans tout l’index',
    closing: {
      title: 'Suivez un livre du brouillon au lecteur.',
      body: 'Partez d’un titre ou d’un ISBN. Comparez le sommaire à celui de votre exemplaire.',
    },
  },

  landing: {
    hero: {
      headline: 'Retrouvez le chapitre déplacé.',
      lede: 'Vous connaissez la scène du feuilleton. Un ami a le livre de poche. Comparez les deux éditions pour retrouver le même passage.',
      alt: 'Une rangée de feuilles vert foncé se déploie autour d’une bande vert clair, comme un marque-page.',
    },
    editions: {
      label: 'Deux éditions',
      headline: 'Sur papier, la lettre arrive plus tard.',
      lead: 'Dans le feuilleton, une lettre arrive avant la traversée. Dans le livre de poche, elle arrive sur l’autre rive. Les deux lecteurs se souviennent du bon chapitre.',
      caption: 'Un exemple tiré du roman fictif The Tide Ledger.',
      link: 'Comparer les éditions',
      alt: 'Des feuilles vertes de tailles différentes sont empilées, alignées en bas à gauche. L’une est bleu clair.',
    },
    progress: {
      label: 'Lire ensemble',
      headline: 'Donnez un point de départ à votre ami.',
      lead: 'Le titre du chapitre vous rapproche du passage. L’édition et la page vous mènent à la ligne exacte.',
      steps: [
        { title: 'Choisir le livre', body: 'Cherchez le titre ou l’ISBN dans Livres. Vérifiez l’auteur si plusieurs œuvres portent le même titre.' },
        { title: 'Comparer les sommaires', body: 'Ouvrez Éditions, choisissez le feuilleton et le livre de poche, puis comparez les chapitres dans l’ordre du sommaire.' },
        { title: 'Trouver la lettre', body: 'Suivez son entrée dans chaque édition. Si le texte est disponible, ouvrez-le dans le lecteur.' },
        { title: 'Citer le livre de poche', body: 'Donnez le titre, l’édition et la page de votre exemplaire. Cette référence reste utile même si le texte du chapitre est absent en ligne.' },
        { title: 'Garder votre place', body: 'Enregistrez l’édition dans Ma bibliothèque. Reprendre vous ramène à votre session de lecture dans cette langue.' },
      ],
    },
    reading: {
      text: 'Un chapitre a sa place dans l’index',
      sub: 'avant même qu’on puisse le lire en ligne.',
    },
    writing: {
      label: 'Studio',
      headline: 'Écrivez la prochaine traversée.',
      body: [
        'Créez un manuscrit privé. Enregistrez un chapitre, donnez-lui un titre dans le plan et prévisualisez ce que verront vos lecteurs.',
        'Vous voulez laisser le lecteur décider s’il ouvre la lettre ? Essayez les deux chemins dans un livre-jeu avant de publier.',
      ],
      link: 'Écrire un feuilleton dans Studio',
      alt: 'Une longue bande de papier vert foncé est pliée en pages, puis s’étend à plat. Un petit papier vert clair repose sur le pli.',
    },
    pages: {
      label: 'Livres',
      headline: 'Du titre au chapitre publié.',
      rows: [
        { slug: 'work', line: 'Retrouver le livre derrière un titre traduit' },
        { slug: 'wiki', line: 'Citer une page de votre exemplaire' },
        { slug: 'editions', line: 'Repérer un chapitre déplacé' },
        { slug: 'library', line: 'Revenir à un passage enregistré' },
        { slug: 'serial', line: 'Essayer un choix dans un brouillon' },
        { slug: 'publish', line: 'Publier un chapitre à la fois' },
      ],
    },
    parts: {
      label: 'Dans Livres',
      headline: 'Les liens du catalogue.',
      lead: 'Suivez une attribution, comparez une source ou tenez votre propre carnet de lecture.',
    },
    connections: {
      label: 'Adaptations',
      headline: 'Suivez l’histoire au-delà du livre.',
      lead: 'La première version privilégie les livres. Ces exemples montrent où les mêmes indices pourraient ensuite mener.',
      tiles: [
        { kind: 'anime', line: 'Identifier une chanson dans l’adaptation' },
        { kind: 'manga', line: 'Retrouver un chapitre omis dans la saison' },
        { kind: 'visual-novels', line: 'Vérifier la traduction d’un parcours' },
        { kind: 'games', line: 'Retrouver l’édition du jeu qui ajoute un chapitre' },
      ],
    },
  },

  work: {
    hero: {
      headline: 'Partez du titre dont vous vous souvenez.',
      lede: 'Une œuvre réunit ses éditions. Partez de là pour explorer une histoire, puis choisissez la publication qui correspond à votre exemplaire.',
    },
    example: {
      title: 'The Tide Ledger',
      original: 'Un roman épistolaire',
      author: 'Mira Vale',
      caption: 'Exemple fictif. Un ami possède le livre de poche et vous vous souvenez du feuilleton en ligne.',
    },
    sections: {
      label: 'Le catalogue',
      headline: 'Retrouvez un passage à partir d’un indice.',
      lead: 'Vous vous souvenez d’une enveloppe cachetée. Votre ami connaît le nom du traducteur.',
      rows: [
        {
          title: 'Titre',
          body: 'Vérifiez l’auteur en plus du titre.',
          example: 'Deux livres portent ce titre. Un seul mentionne Mira Vale.',
        },
        {
          title: 'Série',
          body: 'Repérez les autres œuvres de la série et leur ordre.',
          example: 'L’histoire du port ouvre la série.',
        },
        {
          title: 'Édition',
          body: 'Comparez la langue, l’éditeur et le format.',
          example: 'La page de titre du livre de poche cite le traducteur.',
        },
        {
          title: 'Sommaire',
          body: 'Lisez les titres de chaque édition.',
          example: 'Dans le livre de poche, « The Letter » suit « Crossing ».',
        },
        {
          title: 'Chapitre',
          body: 'Ouvrez la fiche et cherchez un lien de lecture.',
          example: 'Le feuilleton donne le texte. Le chapitre imprimé renvoie à une page.',
        },
        {
          title: 'Attribution',
          body: 'Suivez la graphie de cette édition.',
          example: 'Le traducteur signe la postface d’un pseudonyme.',
        },
        {
          title: 'Source',
          body: 'Vérifiez les sources de l’attribution.',
          example: 'Une note de l’éditeur identifie le pseudonyme.',
        },
        {
          title: 'Collection',
          body: 'Proposez un ordre de lecture à votre groupe.',
          example: 'Commencez par « The Letter » pour suivre l’ordre initial du feuilleton.',
        },
      ],
    },
    action: {
      label: 'Trois points d’entrée',
      headline: 'Partez de ce que vous avez.',
      lead: 'Une fiche du catalogue et un exemplaire à lire répondent à des questions différentes.',
      rows: [
        { title: 'Un ISBN', body: 'Cherchez l’édition correspondante et vérifiez sa langue.' },
        { title: 'Un titre', body: 'Choisissez l’œuvre et ouvrez Éditions pour comparer les publications.' },
        { title: 'Un livre ouvert', body: 'Utilisez Reprendre pour revenir à votre session de lecture.' },
      ],
      caption: 'Avec le seul exemplaire papier, vous pouvez déjà vérifier une attribution ou citer un passage.',
    },
    ratings: {
      label: 'Critiques',
      headline: 'Indiquez l’édition que vous avez lue.',
      lead: 'Une critique de la traduction aide à choisir entre plusieurs éditions de poche.',
      rows: [
        { title: 'Sujet', body: 'Choisissez l’édition si une traduction précise compte.' },
        { title: 'Public', body: 'Vérifiez si une note représente un seul Realm ou un groupe plus large.' },
        { title: 'Portée', body: 'Un premier tome difficile peut ouvrir une série que vous adorez.' },
      ],
    },
    edit: {
      label: 'Corrections',
      headline: 'Adressez la correction au bon lecteur.',
      rows: [
        { title: 'Votre étagère', body: 'Modifiez le statut ou l’exemplaire dans Ma bibliothèque.' },
        { title: 'Informations partagées', body: 'Consultez Sources et proposez une correction de la fiche du catalogue.' },
      ],
    },
    languages: {
      text: 'Un titre familier',
      sub: 'peut mener à une autre langue.',
      note: 'Le titre recherché est peut-être le seul élément traduit. Vérifiez la langue de l’édition avant de commencer.',
    },
    finaleLead: 'Signalez dans le wiki un écart relevé dans votre exemplaire.',
  },

  wiki: {
    hero: {
      headline: 'Votre exemplaire est une source.',
      lede: 'Le catalogue indique une autre année de publication. Vérifiez le tirage que vous avez en main avant de proposer une modification.',
      alt: 'Des fentes de différentes longueurs sont découpées dans une feuille vert foncé. Les morceaux sont rangés sur un carton bleu clair.',
    },
    flow: {
      label: 'Une correction',
      headline: 'Retrouvez l’année dans les mentions d’édition.',
      steps: [
        { title: 'Identifier l’édition', body: 'Comparez l’éditeur, la langue et l’ISBN à ceux de votre exemplaire.' },
        {
          title: 'Examiner la source',
          body: 'Ouvrez Détails et choisissez Pourquoi cette valeur pour voir les sources de la date.',
        },
        {
          title: 'Proposer la modification',
          body: 'Citez les mentions d’édition. Si elles indiquent seulement l’année, laissez le mois et le jour en blanc.',
        },
        {
          title: 'Suivre le résultat',
          body: 'Examinez la comparaison avant l’envoi. Ouvrez Historique pour suivre la proposition.',
        },
      ],
    },
    position: {
      label: 'Références aux chapitres',
      headline: 'Découvrez ce que révèle une source.',
      lead: 'Essayez un chapitre dans ce guide de lecture fictif. Les notes ci-dessous s’arrêtent au chapitre choisi.',
      control: 'Lu jusqu’au',
      positions: [
        { label: 'Chapitre 1', chapter: 1 },
        { label: 'Chapitre 3', chapter: 3 },
        { label: 'Chapitre 9', chapter: 9 },
        { label: 'Chapitre 16', chapter: 16 },
        { label: 'Chapitre 22', chapter: 22 },
        { label: 'Tout', chapter: 30 },
      ],
      groups: { people: 'Personnages', events: 'Événements' },
      source: 'Chapitre {n}',
      aliases: 'Autre nom · ',
      entries: [
        { group: 'people', name: 'Mira', aliases: 'M.', chapter: 1, note: 'La narratrice a grandi dans une ville portuaire.' },
        { group: 'people', name: 'Ada', chapter: 1, note: 'La sœur de Mira travaille à la librairie.' },
        { group: 'people', name: 'Le nouveau voisin', chapter: 3, note: 'Un inconnu s’installe dans la maison d’en face.' },
        { group: 'people', name: 'Le peintre', chapter: 16, note: 'Un client de l’auberge du port se souvient des deux sœurs.' },
        { group: 'events', name: 'La librairie rouvre', chapter: 1, note: 'Ada accroche une nouvelle enseigne.' },
        { group: 'events', name: 'Le banquet du port', chapter: 9, note: 'Mira parle à son voisin pour la première fois.' },
        { group: 'events', name: 'La lettre arrive', chapter: 16, note: 'Une lettre révèle pourquoi le peintre est revenu.' },
        { group: 'events', name: 'Un navire part', chapter: 22, note: 'Ada annonce son départ.' },
      ],
      later: 'Dès le chapitre {n}',
      status: 'Notes visibles jusqu’au chapitre {n}.',
      statusAll: 'Toutes les notes sont visibles.',
      rail: 'Exemple de guide pour un roman en 30 chapitres.',
      rules: [
        'Comparez le chapitre 9 au chapitre 16 pour voir quand la lettre apparaît.',
        'Une source sur le banquet ne vous dira pas pourquoi le peintre est revenu.',
        'Citez le chapitre qui justifie chaque affirmation, même si un personnage est apparu plus tôt.',
        'Modifier cet exemple ne change pas votre historique de lecture.',
      ],
    },
    text: {
      text: 'Un numéro de page est utile',
      sub: 'quand le lecteur suivant connaît l’édition.',
      facts: [
        { title: 'Œuvre', body: 'Indiquez le titre et l’auteur.' },
        { title: 'Édition', body: 'Précisez la langue, le format et l’éditeur.' },
        { title: 'Chapitre', body: 'Indiquez son titre et sa position s’il figure deux fois.' },
        { title: 'Passage', body: 'Notez la page ou sélectionnez le texte publié exact que vous avez utilisé.' },
      ],
    },
    zone: {
      label: 'Suivre une référence',
      headline: 'Un chapitre peut répondre à plusieurs questions.',
      lead: 'Pour un groupe de lecture, une citation peut mener à un personnage, à un lieu ou à un événement.',
      tiles: [
        { name: 'The Tide Ledger', line: 'Le roman' },
        { name: 'Ada' },
        { name: 'Le port' },
        { name: 'Le banquet' },
        { name: 'La lettre' },
        { name: 'Les sœurs' },
      ],
      caption: 'Exemples d’entrées pour un guide du livre fictif.',
    },
    review: {
      label: 'Sources',
      headline: 'Vérifiez ce que la page établit vraiment.',
      lead: 'Les mentions d’édition peuvent confirmer une date tout en laissant planer un doute sur le traducteur.',
      states: [
        { title: 'Même tirage', body: 'Utilisez la page qui identifie l’édition.' },
        { title: 'Autre tirage', body: 'Vérifiez si les deux dates peuvent être exactes.' },
        { title: 'Deux noms', body: 'Cherchez une mention qui rattache un pseudonyme à la même personne.' },
        { title: 'Source absente', body: 'Laissez la case vide en attendant qu’un autre lecteur puisse vérifier.' },
      ],
      rules: [
        'Vérifiez les sources existantes avant de proposer un remplacement.',
        'Expliquez la différence entre les deux tirages.',
        'Conservez la graphie originale du nom dans la citation.',
        'Une communauté peut choisir une autre valeur bien documentée pour ses lecteurs.',
        'Une proposition acceptée peut encore attendre sa sélection pour affichage.',
      ],
    },
    finaleLead: 'Comparez les deux éditions dans l’ordre du sommaire.',
  },

  editions: {
    hero: {
      headline: 'Ouvrez les deux sommaires.',
      lede: 'Le même chapitre peut apparaître plus tôt, plus tard ou deux fois. Comparez ses positions avant de conclure à un changement éditorial.',
      alt: 'Des feuilles vertes de tailles différentes sont empilées, alignées en bas à gauche. L’une est bleu clair.',
    },
    releases: {
      label: 'Trouver les éditions',
      headline: 'Partez de l’exemplaire que vous connaissez.',
      lead: 'Depuis une œuvre, ouvrez Éditions. Choisissez deux ou trois publications, sélectionnez Comparer et ouvrez Chapitres.',
      kinds: [
        { title: 'Livre de poche', body: 'Vérifiez l’ISBN, l’éditeur et la langue dans les mentions d’édition.' },
        { title: 'Feuilleton en ligne', body: 'Vérifiez la série et l’auteur. Cherchez un lien de lecture sur le chapitre publié.' },
        { title: 'Traduction', body: 'Vérifiez le nom du traducteur et la langue du texte.' },
        { title: 'Édition intégrale', body: 'Repérez les œuvres incluses et les éventuels chapitres ajoutés sur papier.' },
      ],
    },
    translations: {
      label: 'Contributions',
      headline: 'Suivez la piste du traducteur.',
      rows: [
        { title: 'Page de titre', body: 'Recopiez le nom tel qu’il apparaît, même s’il s’agit d’un pseudonyme.' },
        { title: 'Langue', body: 'Vérifiez la langue du texte à l’intérieur du livre.' },
        { title: 'Source', body: 'Cherchez des indices sur l’édition utilisée par le traducteur.' },
        { title: 'Autres œuvres', body: 'Retrouvez les autres livres du traducteur à partir de cette mention.' },
      ],
      stateLabel: 'Parcours dans le catalogue',
      states: ['Livre', 'Édition', 'Attribution', 'Personne'],
      notes: [
        'Un titre traduit peut apparaître avant qu’une édition traduite existe.',
        'Un éditeur peut publier une nouvelle traduction sous un ancien titre.',
        'Une réimpression peut conserver la traduction antérieure et ajouter une préface.',
        'Vérifiez les mentions d’édition de votre exemplaire avant de corriger une attribution.',
      ],
    },
    sameWork: {
      label: 'Comparaison',
      headline: 'Lisez les deux listes avant de déclarer un chapitre manquant.',
      lead: 'Choisissez Ordre du sommaire. Si un chapitre n’a pas d’équivalent visible, chargez davantage d’entrées du côté le plus court.',
      rows: [
        { title: 'Même titre', body: 'Vérifiez la fiche correspondante. Deux chapitres peuvent porter le même nom.' },
        { title: 'Nouveau titre', body: 'Un traducteur peut renommer un chapitre familier.' },
        { title: 'Nouvelle position', body: 'Retrouvez le même chapitre plus tôt ou plus tard dans le livre.' },
        { title: 'Chapitre répété', body: 'Gardez les deux positions. Une lettre peut ouvrir le livre et réapparaître dans la scène finale.' },
        { title: 'Chapitre supplémentaire', body: 'Une édition imprimée peut inclure un épilogue absent du feuilleton.' },
        { title: 'Aucune correspondance visible', body: 'Vérifiez le reste du sommaire et un exemplaire du livre avant de conclure.' },
      ],
      caption: 'Si un chapitre manque au catalogue, citez le sommaire pour proposer son ajout.',
    },
    orders: {
      label: 'Exemple',
      headline: 'La lettre traverse les eaux.',
      lead: 'Suivez « The Letter » dans deux éditions d’un roman fictif.',
      rows: ['Feuilleton en ligne', 'Livre de poche'],
      tiles: ['The Port', 'The Letter', 'Crossing', 'Landfall'],
      reading: [0, 2, 1, 3],
      notes: [
        { title: 'Dans le feuilleton', body: 'Le lecteur connaît le contenu de la lettre avant le départ du bateau.' },
        { title: 'Sur papier', body: 'Le lecteur découvre le secret après la traversée.' },
        { title: 'En discussion', body: 'Un groupe peut souhaiter suivre l’ordre initial. Expliquez votre choix dans une collection.' },
        { title: 'Dans une citation', body: 'Donnez l’édition, le chapitre et la page pour qu’un ami retrouve le passage.' },
      ],
    },
    isbn: {
      text: 'Partez d’un ISBN.',
      sub: 'Vérifiez le livre trouvé.',
      note: 'Un ISBN peut mener à une édition. Comparez l’éditeur, la langue et le sommaire à votre exemplaire avant de l’ajouter à Ma bibliothèque.',
    },
    finaleLead: 'Distinguez le livre de poche de votre session de lecture.',
  },

  library: {
    hero: {
      headline: 'Revenez à votre édition.',
      lede: 'Ma bibliothèque conserve votre lien avec un livre. Reprendre vous ramène à l’édition et à la langue de votre lecture.',
      alt: 'Trois bandes vert foncé de longueurs différentes sont alignées. Un petit papier vert clair se trouve près de la plus courte.',
    },
    reads: {
      label: 'Sessions de lecture',
      headline: 'Relisez la même histoire.',
      lead: 'Une relecture ouvre une session distincte. La terminer laisse la précédente intacte.',
      rows: [
        { title: 'Première lecture', body: 'Un livre de poche emprunté, en pause à la traversée.', share: 0.62 },
        { title: 'Deuxième lecture', body: 'Traduction numérique terminée.', share: 1 },
        { title: 'Troisième lecture', body: 'Retour au port en langue originale.', share: 0.24 },
      ],
      caption: 'Trois lectures possibles du même roman. Chaque bande indique où ce lecteur s’est arrêté.',
    },
    move: {
      label: 'Enregistrer une édition',
      headline: 'Gardez le livre qu’un ami vous a envoyé.',
      steps: [
        { title: 'Vérifier le lien', body: 'Comparez la langue, le format et le traducteur à ceux de l’exemplaire de votre ami.' },
        { title: 'Ajouter à la bibliothèque', body: 'Connectez-vous si nécessaire. Vérifiez le compte indiqué à côté de Ma bibliothèque.' },
        { title: 'Choisir un statut', body: 'Sélectionnez À lire, vérifiez la visibilité et confirmez.' },
        { title: 'Vérifier l’étagère', body: 'Ouvrez Ma bibliothèque et cherchez l’édition. Consultez sa fiche d’étagère pour plus de détails.' },
      ],
      retention: 'Enregistrer l’édition permet de la retrouver. La session de lecture commence séparément.',
    },
    continue: {
      text: 'Relisez une ligne.',
      sub: 'Gardez votre place.',
      note: 'Ouvrez Signets du compte dans Reprendre pour consulter un passage sans perdre votre position actuelle.',
    },
    shelf: {
      label: 'Sur l’étagère',
      headline: 'Un livre peut rester sur votre étagère après le don de votre exemplaire.',
      rows: [
        { title: 'Exemplaires', body: 'Enregistrez séparément le livre de poche et le livre numérique.' },
        { title: 'Prêts et emprunts', body: 'Un livre de poche prêté peut côtoyer l’exemplaire numérique que vous utilisez encore.' },
        { title: 'Étiquettes', body: 'Notez une envie de lecture sur une étiquette privée avant même d’avoir un exemplaire.' },
        { title: 'Abonnements', body: 'Suivez un auteur pour voir ses nouvelles publications dans les flux.' },
        { title: 'Collections', body: 'Ordonnez les éditions que votre groupe devrait lire et expliquez pourquoi.' },
      ],
    },
    privacy: {
      label: 'Partage',
      headline: 'Choisissez quoi partager.',
      rows: [
        { title: 'Exemplaires', body: 'Vos exemplaires restent privés quand vous partagez un statut de lecture.' },
        { title: 'Progression', body: 'Votre position exacte et l’historique des sessions restent privés.' },
        { title: 'Critique', body: 'Une critique publiée a son propre public.' },
        { title: 'Anciens exemplaires', body: 'Supprimer un exemplaire conserve vos notes, vos étiquettes et votre progression.' },
      ],
    },
    finaleLead: 'Prenez la plume pour le prochain chapitre.',
  },

  serial: {
    hero: {
      headline: 'Écrivez le prochain chapitre dans Studio.',
      lede: 'Commencez par un manuscrit privé. La fiche du catalogue peut attendre.',
      alt: 'Une longue bande de papier vert foncé est pliée en pages, puis s’étend à plat. Un petit papier vert clair repose sur le pli.',
    },
    safe: {
      label: 'Un plan privé',
      headline: 'Choisissez ce qui figurera dans le livre.',
      rows: [
        { title: 'Nouveau livre', body: 'Saisissez un titre et une introduction, vérifiez la licence et créez le livre privé.' },
        { title: 'Nouveau chapitre', body: 'Écrivez la scène sur le quai et enregistrez un brouillon.' },
        { title: 'Vérifier l’ajout au plan', body: 'Vérifiez le texte et choisissez un titre pour le sommaire.' },
        { title: 'Aperçu', body: 'Relisez le passage. Le plan reste inchangé tant que vous n’y sélectionnez pas la nouvelle version enregistrée.' },
      ],
    },
    mirror: {
      label: 'Deux vues',
      headline: 'Continuez d’écrire pendant que vos lecteurs vous rattrapent.',
      rows: [
        { title: 'Enregistrer une correction', body: 'Une modification du chapitre trois reste dans votre brouillon.' },
        { title: 'Vérifier le plan', body: 'Sélectionnez le texte corrigé pour une prochaine publication.' },
        { title: 'Publier le chapitre douze', body: 'Utilisez l’option de chapitre unique pour laisser intacte la version publique du chapitre trois.' },
        { title: 'Lire le résultat', body: 'Ouvrez l’instantané publié et suivez le lien du chapitre dans le lecteur.' },
      ],
      notes: [
        'Vérifiez la nouvelle scène à sa place dans le livre.',
        'Comparez le chapitre publié à la correction avant de le remplacer.',
        'Utilisez Historique des versions pour reprendre une version antérieure dans un brouillon de travail.',
      ],
    },
    ai: {
      label: 'Livres-jeux',
      headline: 'Donnez le choix au lecteur.',
      rows: [
        { title: 'Choix du lecteur', body: 'Sur le quai, le lecteur peut ouvrir une lettre ou la laisser cachetée.' },
        { title: 'Mémoriser cette option', body: 'Conservez la décision pour une scène ultérieure.' },
        { title: 'Passage conditionnel', body: 'À l’arrivée, affichez une autre phrase si le lecteur a ouvert la lettre.' },
      ],
      notes: ['Essayez les deux chemins dans Tester le brouillon. Revenez au choix et changez votre réponse.', 'Après avoir modifié une règle, rejouez la scène et enregistrez la version souhaitée dans le plan.'],
    },
    world: {
      label: 'Traduction',
      headline: 'Transférez une décision dans une autre langue.',
      lead: 'Traduisez un chapitre à partir d’un brouillon source pour reprendre ses choix et ses règles.',
      items: [
        'Complétez les lignes qui restent à traduire.',
        'Vérifiez le chapitre de destination de chaque choix, surtout lorsque les titres se répètent.',
        'Enregistrez la traduction et joignez-la sous Langues du texte du chapitre.',
        'Vérifiez chaque langue avant de publier le livre-jeu.',
      ],
    },
    backup: {
      text: 'Partagez l’introduction',
      sub: 'pendant que le premier chapitre reste privé.',
      note: 'Publiez l’introduction et partagez son lien. Revenez dans Studio quand les chapitres seront prêts.',
    },
    finaleLead: 'Choisissez la version exacte que vos lecteurs ouvriront.',
  },

  publish: {
    hero: {
      headline: 'Publiez un chapitre à la fois.',
      lede: 'Le chapitre douze est prêt. Le chapitre trois contient une correction que vous souhaitez différer. Studio vous permet de vérifier uniquement l’ajout.',
    },
    buy: {
      label: 'Mise à jour du feuilleton',
      headline: 'Ajoutez le chapitre douze.',
      steps: [
        { title: 'Préparer le plan', body: 'Enregistrez le chapitre et ajoutez cette version à votre plan privé.' },
        { title: 'Choisir un seul chapitre', body: 'Ouvrez Vérifier un chapitre avant publication et choisissez Ajouter un chapitre public.' },
        { title: 'Vérifier la version', body: 'Sélectionnez le chapitre enregistré, relisez le texte et vérifiez les autres langues.' },
        { title: 'Confirmer la position', body: 'Vérifiez l’élément parent et la position. Relisez la modification avant de confirmer la publication.' },
      ],
      caption: 'Pour une première publication, diffusez d’abord l’introduction. Sélectionnez ensuite les chapitres à montrer aux lecteurs.',
    },
    statement: {
      label: 'Publication complète',
      headline: 'Remplacer le sommaire modifie le livre entier.',
      rows: [
        { title: 'Sélection', body: 'Incluez dans la nouvelle publication tous les chapitres que vous souhaitez garder publics.' },
        { title: 'Versions', body: 'Examinez le texte. Sélectionner tout le plan pourrait inclure la correction du chapitre trois.' },
        { title: 'Ordre', body: 'Vérifiez les parties et la séquence des chapitres, y compris les titres répétés.' },
        { title: 'Langues', body: 'Relisez chaque traduction jointe.' },
        { title: 'Livre-jeu', body: 'Choisissez un chapitre initial et incluez les destinations accessibles par vos choix.' },
      ],
      note: 'Ouvrez la publication dans le lecteur pour vérifier le résultat. Un brouillon de travail peut encore différer de ce que voient les lecteurs.',
    },
    distributed: {
      label: 'Modifications ultérieures',
      headline: 'Limitez la modification au nécessaire.',
      rows: [
        { title: 'Corriger un passage', body: 'Remplacez une révision publique pour conserver son titre et sa position.' },
        { title: 'Déplacer un chapitre', body: 'Vérifiez le nouveau sommaire proposé.' },
        { title: 'Mettre à jour l’introduction', body: 'Publiez une mise à jour de l’introduction pour laisser les chapitres en place.' },
        { title: 'Partager un chapitre', body: 'Ouvrez-le depuis l’instantané publié et partagez ce lien de lecture.' },
      ],
      policy: [
        { title: 'Réutiliser une publication', body: 'Sélectionnez la révision exacte. La mention de l’auteur reste en place.' },
        { title: 'Vérifier l’autorisation', body: 'L’auteur d’une publication privée peut retirer plus tard l’accès à ce texte.' },
      ],
    },
    community: {
      text: 'Un essai peut servir de préface',
      sub: 'et de chapitre quatre dans un autre livre.',
      note: 'Chaque éditeur choisit où placer la publication et quelle version utiliser. Modifier un livre préserve le choix de l’autre éditeur.',
    },
    finaleLead: 'Suivez un indice de l’adaptation à l’écran jusqu’à l’enregistrement.',
  },
};

export default {
  id: 'books',
  base: '/books/',
  name: 'Livres',
  theme: { kind: 'books' },
  next: 'anime',
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Livres et romans hébergés',
        description:
          'Comparez un livre de poche à un feuilleton, ouvrez un chapitre dans le lecteur et découvrez comment un auteur publie la suite dans Studio.',
      },
    },
    {
      slug: 'work',
      label: 'Œuvre',
      meta: {
        title: 'Trouver un livre par titre ou ISBN',
        description:
          'Utilisez l’auteur, la série et le traducteur pour distinguer les titres et trouver l’édition voulue.',
      },
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: {
        title: 'Corriger une fiche de livre dans le wiki',
        description:
          'Vérifiez une information dans votre exemplaire et citez l’édition et la page pour permettre à un autre lecteur de vérifier la correction.',
      },
    },
    {
      slug: 'editions',
      label: 'Éditions',
      meta: {
        title: 'Comparer deux sommaires',
        description:
          'Suivez un chapitre du feuilleton au livre de poche, même si l’éditeur l’a déplacé ou repris deux fois.',
      },
    },
    {
      slug: 'library',
      label: 'Ma bibliothèque',
      meta: {
        title: 'Retrouver une édition dans Ma bibliothèque',
        description:
          'Quand vous reprenez un livre, distinguez l’exemplaire emprunté, la session de lecture et le signet d’un passage.',
      },
    },
    {
      slug: 'serial',
      label: 'Séries',
      meta: {
        title: 'Écrire un feuilleton ou un livre-jeu dans Studio',
        description:
          'Préparez un chapitre, testez un choix et sélectionnez un brouillon enregistré pour le plan privé.',
      },
    },
    {
      slug: 'publish',
      label: 'Publication',
      meta: {
        title: 'Publier un chapitre dans Studio',
        description:
          'Publiez un seul chapitre ou remplacez le sommaire d’un livre, puis ouvrez le résultat comme le ferait un lecteur.',
      },
    },
  ],
  strings,
} satisfies MiniSite<BooksStrings>;
