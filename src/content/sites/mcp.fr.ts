import type { MiniSite } from '../schema';
import type { McpStrings } from './mcp';

const strings: McpStrings = {
  next: { page: 'Page suivante', site: 'Site suivant' },

  pictures: {
    hero: 'Plusieurs feuilles ocre sont reliées par une ficelle passée dans des trous ronds. Une feuille bleu clair et une feuille vert pâle y sont aussi attachées.',
    records: 'Une feuille ocre porte de petites étiquettes vierges, reliées par une ficelle à des trous ronds sur le bord. Un trou reste vide.',
    identity: 'Une feuille divisée en quatre parties légèrement espacées : deux ocre, une bleu canard et une bleu clair.',
    versions: 'Cinq feuilles de même taille sont alignées, de la plus foncée à la plus claire. La dernière est blanche.',
    zone: 'Une feuille ocre pliée forme un petit paravent en relief, avec quelques morceaux de papier posés à côté.',
  },

  pageLines: {
    directory: 'Trouver les outils de cette session',
    evidence: 'Lire un exemple de compte rendu',
    versions: 'Comparer deux configurations d’hôte',
    community: 'Partager un exemple reproductible',
    maintainers: 'Documenter un changement d’accès',
  },

  landing: {
    hero: {
      label: 'Model Context Protocol',
      headline: 'Vérifiez les outils de votre assistant.',
      lede: 'Un assistant local peut lire une discussion exportée. Connectez-le à REZICS pour vérifier qui a créé le modèle. Découvrez les outils proposés par chaque configuration en développement.',
    },
    record: {
      label: 'Comparer les accès',
      headline: 'D’une discussion locale au créateur du modèle',
      body: 'Imaginez deux réponses à la même question. Votre export indique une version de modèle pour l’une et seulement le nom de l’application pour l’autre. Demandez à l’assistant de vérifier les deux sans rien enregistrer.',
      fields: [
        { title: 'Lire l’export', body: 'Utilisez conversation_import sur un échange choisi. Conservez les noms des interlocuteurs et les éventuelles mentions de modèles. Même local, un outil peut transmettre son résultat au modèle via le client.' },
        { title: 'Examiner la session', body: 'Appelez rezics_capabilities pour voir les guides, les outils et les niveaux d’accès proposés par l’hôte.' },
        { title: 'Chercher la version', body: 'Sur un hôte connecté, utilisez subject_search et subject_inspect pour comparer la version et le développeur indiqués au catalogue.' },
        { title: 'Laisser une case vide', body: 'Si la seconde réponse mentionne seulement l’application, conservez ce nom et laissez le modèle inconnu.' },
        { title: 'S’arrêter avant l’enregistrement', body: 'Montrez les résultats au lecteur. Enregistrer une note exige une destination privée et l’accès draft. La publication requiert une approbation distincte.' },
      ],
      link: 'Lire un exemple de compte rendu de tâche',
    },
    statement: {
      text: 'Une même application peut utiliser plusieurs modèles.',
      sub: 'Une seule réponse indique ici une version.',
    },
    pages: {
      label: 'Guide MCP',
      headline: 'Vérifier l’hôte, puis le résultat',
    },
    neighbours: {
      label: 'Derrière les outils',
      headline: 'Suivre la requête',
      body: 'L’hôte choisit les outils à proposer. Un guide décrit leur utilisation et le service connecté vérifie la requête.',
      tiles: [
        { kind: 'software', line: 'Comparer les versions du client' },
        { kind: 'apis', line: 'Examiner une opération du Kernel' },
        { kind: 'skills', line: 'Lire le guide Conversations' },
      ],
      developers: { name: 'Développeurs', line: 'Configurer l’hôte local avec Bun', href: '/developers/mcp-server/' },
    },
    closing: {
      title: 'Donnez à l’assistant uniquement les accès nécessaires.',
      body: 'Commencez par une tâche locale et vérifiez le résultat avant de connecter un carnet ou d’autoriser la publication.',
    },
  },

  directory: {
    hero: {
      headline: 'Trouvez les outils de cette session.',
      lede: 'Deux personnes peuvent exécuter le même code et voir des outils différents. Vérifiez les réglages de l’hôte et la session actuelle avant d’attribuer une absence à un défaut logiciel.',
    },
    records: {
      label: 'Configuration',
      headline: 'Identifier ce que votre client a lancé',
      body: 'L’exemple REZICS utilise un processus local. Il peut fournir les guides d’une copie de travail et se connecter à une installation distincte si le responsable en configure une.',
      items: [
        { title: 'Source', body: 'Partez d’une copie de travail fiable de REZICS avec les dépendances de son espace Bun. Notez la révision pour qu’un collègue puisse examiner le même code.' },
        { title: 'Commande', body: 'Utilisez bun avec les arguments ["examples/agents/cli.ts","mcp"] depuis la racine de la copie de travail.' },
        { title: 'Connexion', body: 'Sans origine de Kernel, le processus peut fonctionner localement. Le responsable peut définir REZICS_ORIGIN pour activer les lectures connectées.' },
        { title: 'Liste des outils', body: 'Demandez au client de lister les outils de cette session. Chaque outil répertorié a un schéma d’entrée. Un guide peut décrire d’autres outils.' },
      ],
    },
    filters: {
      label: 'Découverte',
      headline: 'Choisir le bon type d’aide',
      body: 'Un client compatible peut lire les instructions comme ressource ou les demander via un outil. Vérifiez quelle option votre client prend en charge.',
      rows: [
        { title: 'tools/list', body: 'Lisez les noms et les schémas d’entrée proposés par l’hôte.' },
        { title: 'rezics_capabilities', body: 'Appelez avec un objet vide pour voir les niveaux d’accès et les thèmes des guides.' },
        { title: 'resources/list', body: 'Cherchez les URI des guides disponibles et choisissez-en une pour resources/read.' },
        { title: 'rezics_guide', body: 'Pour un client limité aux outils, utilisez le thème conversations pour obtenir le guide d’import des discussions.' },
      ],
      caption: 'Un guide local reste lisible même si l’hôte omet les outils correspondants. ',
      note: 'Vérifiez à nouveau la liste des outils avant d’agir.',
    },
    traversal: {
      label: 'Accès',
      headline: 'Choisir la connexion minimale utile',
      facts: [
        { title: 'Local uniquement', body: 'Préparez un extrait ou lisez le guide sans configurer de compte ni de service.' },
        { title: 'Lecture connectée', body: 'Utilisez l’origine du Kernel de l’installation pour consulter un Subject public. Les lectures privées exigent le compte choisi et son jeton dans l’hôte.' },
        { title: 'Modifications', body: 'Activez l’accès draft ou publish uniquement si la tâche l’exige. Vérifiez la destination et la modification exacte avant tout envoi.' },
      ],
    },
    parts: {
      label: 'Notes du projet',
      headline: 'Laisser une trace qu’un autre lecteur peut suivre',
      body: 'Pour comparer deux comptes rendus sur un serveur, partez de ces questions. Elles aident à distinguer deux projets de deux configurations du même code.',
      notes: {
        identity: 'Confirmez le dépôt source et la commande de l’hôte.',
        editions: 'Comparez les révisions exactes de chaque exécution.',
        specs: 'Lisez le schéma d’entrée de l’outil testé.',
        credits: 'Identifiez qui maintient l’hôte et qui a configuré cette session.',
        ratings: 'Vérifiez ce que la personne chargée de l’examen cherchait à accomplir.',
        discussion: 'Retrouvez le compte rendu initial et les corrections ultérieures.',
        lists: 'Regroupez le client, l’hôte et le guide dans les notes du projet.',
        follow: 'Relisez les notes de version de l’équipe de maintenance lorsqu’un outil change.',
      },
    },
    statement: {
      text: 'Le guide peut citer un outil utile.',
      sub: 'La session vous indique si vous pouvez l’appeler.',
      note: 'Un hôte peut limiter sa liste par thème. Le service connecté peut aussi refuser l’accès à une fiche précise.',
    },
    next: 'Lisez un exemple de compte rendu d’une session locale.',
    closing: 'Vérifiez ce que propose votre propre session.',
  },

  evidence: {
    hero: {
      headline: 'Décrivez la tâche qui a réussi.',
      lede: 'Un assistant a importé deux réponses et conservé les noms des interlocuteurs. Que peut-on conclure avec certitude de ce résultat ?',
    },
    specimen: {
      label: 'Exemple de compte rendu',
      headline: 'Un échange lu localement',
      fields: {
        server: { label: 'Serveur', value: 'Hôte d’exemple de REZICS', note: 'Le testeur a utilisé une copie de travail locale avec les outils Conversations activés.' },
        client: { label: 'Client', value: 'Éditeur d’exemple 3.2', note: 'Ce client fictif communiquait par l’entrée et la sortie standard.' },
        task: { label: 'Tâche', value: 'Importer une discussion avec deux réponses', note: 'Le testeur a fourni un court exemple avec deux noms d’interlocuteurs.' },
        language: { label: 'Langue', value: 'Anglais', note: 'Le test couvrait seulement les noms de cet exemple.' },
        result: { label: 'Résultat', value: 'Importé', note: 'Le lecteur pouvait distinguer les deux réponses.' },
        date: { label: 'Date', value: '2026/10/12', note: 'Une version ultérieure demande une nouvelle vérification.' },
        submitter: { label: 'Testeur', value: 'Un membre du club de lecture', note: 'Le membre a comparé l’ordre des messages importés à celui de l’exemple.' },
        review: { label: 'Vérification', value: 'Local uniquement', note: 'Le membre s’est arrêté avant tout enregistrement.' },
      },
      caption: 'Compte rendu de test fictif. La date et le client illustrent une configuration. Ce test ne garantit aucune compatibilité.',
    },
    compare: {
      label: 'Portée',
      headline: 'Distinguer les observations des questions ouvertes',
      says: {
        heading: 'Observations de cet exemple',
        items: [
          'Le client a lancé l’hôte local.',
          'La session proposait conversation_import.',
          'L’import a conservé les deux noms d’interlocuteurs.',
          'Le lecteur a vérifié l’ordre par rapport à l’exemple.',
        ],
      },
      not: {
        heading: 'Questions ouvertes',
        items: [
          'Un autre format d’export fonctionnerait-il ?',
          'Quel modèle a généré chaque réponse ?',
          'Un service connecté accepterait-il un brouillon ?',
          'Comment un autre client afficherait-il le résultat ?',
        ],
      },
    },
    states: {
      label: 'Résultats',
      headline: 'Interpréter un second compte rendu',
      body: 'Un autre testeur peut obtenir une réponse différente. Gardez les deux configurations visibles pendant la comparaison des résultats.',
      names: { ok: 'Terminé', fail: 'Échec', disputed: 'Contesté', none: 'Non testé' },
      items: {
        ok: 'Le testeur a vu les interlocuteurs attendus dans le bon ordre.',
        fail: 'La même vérification a renvoyé une erreur ou un autre résultat. Gardez les étapes initiales pour un nouvel essai.',
        disputed: 'Deux récits divergent. Comparez l’export, le client, la révision de l’hôte et les outils avant de conclure.',
        none: 'Personne n’a fourni de résultat pour cette configuration. Une affirmation dans un guide ne peut pas combler cette lacune.',
      },
    },
    statement: {
      text: 'Importer une discussion préserve son contenu.',
      sub: 'Attribuer une réponse demande plus de preuves.',
    },
    layers: {
      label: 'Sources',
      headline: 'Relier chaque affirmation à la bonne source',
      chapters: [
        { title: 'Guide', body: 'La compétence Conversations décrit les entrées acceptées et la vérification d’un import.' },
        { title: 'Liste des outils', body: 'Le client indique si cet hôte propose l’outil d’import.' },
        { title: 'Résultat', body: 'La conversation, les interlocuteurs et les avertissements renvoyés montrent ce que l’outil a lu dans l’exemple.' },
        { title: 'Critique', body: 'Comparez le texte reçu à l’original avant de vous fier à un nom d’interlocuteur ou de modèle.' },
      ],
    },
    client: {
      label: 'Répéter la vérification',
      headline: 'Commencer par un petit exemple',
      body: [
        'Choisissez le même client et la même révision de l’hôte. Utilisez un court échange partageable et supprimez les détails personnels avant de faire intervenir un modèle distant.',
        'Si le résultat diffère, notez quelle étape a changé et quelle entrée a produit le résultat. Excluez les secrets d’accès et les transcriptions privées de tout compte rendu.',
      ],
    },
    next: 'Découvrez ce qui change quand l’hôte se connecte.',
    closing: 'Gardez la source avec votre conclusion.',
  },

  versions: {
    hero: {
      headline: 'Comparez deux listes d’outils.',
      lede: 'Un outil absent peut indiquer que le client a lancé une autre version. Quelqu’un a aussi pu modifier les accès de l’hôte. Testez un changement à la fois.',
    },
    start: {
      label: 'Configuration',
      headline: 'Garder la même version du logiciel',
      body: 'Lancez deux fois la même copie de travail REZICS. Gardez le premier hôte en local. Donnez au second une origine de Kernel et un accès en lecture, sans compte. Gardez les thèmes par défaut dans les deux sessions.',
      note: 'La comparaison ci-dessous montre certains outils de l’exemple de développement. Elle n’envoie aucune requête réseau.',
    },
    diff: {
      label: 'Outils',
      headline: 'Ce qui change à la connexion',
      body: 'Les deux hôtes peuvent importer une discussion locale. Seul l’hôte connecté propose la recherche publique de Subject.',
      columns: ['Outil', 'Local', 'Connecté'],
      rows: [
        { tool: 'rezics_guide', before: 'Présent', after: 'Présent' },
        { tool: 'conversation_import', before: 'Présent', after: 'Présent' },
        { tool: 'subject_search', before: 'Absent', after: 'Présent' },
        { tool: 'subject_inspect', before: 'Absent', after: 'Présent' },
        { tool: 'knowledge_create', before: 'Absent', after: 'Absent' },
      ],
      consequence: 'Aucune configuration ne peut enregistrer une note privée. Il faut un compte connecté et une autorisation distincte de modifier les brouillons.',
      caption: 'Sélection d’outils de l’exemple REZICS. Les deux hôtes utilisent la même copie de travail, les thèmes par défaut et aucun compte. Seul le second est connecté au Kernel.',
    },
    ledger: {
      label: 'Révisions',
      headline: 'Comparer maintenant deux versions du logiciel',
      body: 'Revenez à la même configuration des deux côtés. Si les outils diffèrent, examinez ces détails avant de changer votre méthode de travail.',
      rows: [
        { title: 'Copie de travail', body: 'Notez le dépôt source et la révision exacte installée sur chaque machine.' },
        { title: 'Client', body: 'Notez l’application, le numéro de compilation et le dossier de travail choisi.' },
        { title: 'Réglages de l’hôte', body: 'Notez les thèmes et le niveau d’accès. Excluez des comptes rendus partagés les données du compte, les origines privées et les jetons.' },
        { title: 'Transport', body: 'L’hôte d’exemple utilise JSON-RPC sur l’entrée et la sortie standard. Confirmez que le client peut le lancer.' },
        { title: 'Guide', body: 'Vérifiez si les instructions proviennent de la même copie de travail que l’outil en cours d’exécution.' },
        { title: 'Schéma d’entrée', body: 'Relisez les champs requis. Un outil peut garder son nom tout en changeant les entrées acceptées.' },
      ],
    },
    follow: {
      label: 'Nouvel essai',
      headline: 'Répéter une tâche',
      body: 'Utilisez une courte transcription fictive et gardez une trace du résultat de chaque version.',
      levels: [
        { title: 'Import', body: 'Comparez le nombre de messages, leur ordre et les avertissements éventuels.' },
        { title: 'Sélection', body: 'Vérifiez quelles réponses restent dans l’extrait choisi et comment le résultat les identifie.' },
        { title: 'Attribution', body: 'Cherchez les mentions de modèle d’origine. Signalez les identités incertaines sans faire de suppositions.' },
        { title: 'Export', body: 'Ouvrez le fichier local obtenu et vérifiez que le texte à conserver y figure.' },
      ],
      channels: 'Un export local réussi ne dit rien du droit de transférer un brouillon.',
    },
    statement: {
      text: 'Gardez les mêmes accès pour comparer les versions.',
      sub: 'Gardez la même version pour comparer les accès.',
      note: 'Incluez les deux détails dans le compte rendu pour qu’un autre lecteur puisse refaire la vérification.',
    },
    next: 'Partagez un cas qu’un autre lecteur peut reproduire.',
    closing: 'Lisez la configuration de l’agent avant de modifier les accès.',
  },

  community: {
    hero: {
      headline: 'Partagez le plus petit exemple utile.',
      lede: 'Deux groupes de lecture divergent sur un import de discussion. L’un a collé une conversation et l’autre a utilisé un fichier exporté. Un court exemple public peut expliquer la différence.',
    },
    score: {
      label: 'Critique',
      headline: 'Expliquer ce que votre groupe a essayé',
      items: [
        { title: 'Question', body: 'Un nouveau membre pourrait-il garder deux réponses alternatives séparées ?' },
        { title: 'Entrée', body: 'Nommez le format et décrivez la structure des messages. Gardez les discussions privées hors de la publication.' },
        { title: 'Versions', body: 'Notez la version du client et la révision exacte de l’hôte. Incluez le nom de l’outil et le niveau d’accès.' },
        { title: 'Résultat', body: 'Décrivez le résultat attendu et celui obtenu. Incluez les avertissements s’ils ne contiennent aucun détail privé.' },
        { title: 'Public', body: 'Identifiez les lecteurs concernés par la différence. Un archiviste peut avoir besoin de détails qu’un lecteur occasionnel ignorerait.' },
      ],
      note: 'Exemple de question pour une évaluation de groupe.',
    },
    discussion: {
      label: 'Discussions',
      headline: 'Permettre de reproduire la divergence',
      body: 'Publiez un court échange inventé avec la même structure de messages. Invitez quelqu’un qui utilise l’autre client à refaire la vérification et à décrire le résultat.',
      agents: 'Un robot doté de son propre compte a un responsable identifié et ses propres autorisations. Une personne qui utilise un assistant en session décide toujours de ce qu’elle partage.',
    },
    list: {
      label: 'Liste du projet',
      headline: 'Regrouper les outils',
      body: 'Dans un guide de lecture, précisez le rôle de chaque composant pour qu’un nouveau membre puisse repérer l’origine possible d’une différence.',
      title: 'Vérification d’un court échange',
      items: [
        { kind: 'mcp', name: 'Hôte REZICS', note: 'Exécute l’import local.' },
        { kind: 'skills', name: 'Guide Conversations', note: 'Explique comment choisir une réponse.' },
        { kind: 'apis', name: 'API du Kernel', note: 'Peut fournir des fiches publiques de modèles une fois connectée.' },
        { kind: 'software', name: 'Éditeur', note: 'Affiche le texte importé pour vérification.' },
      ],
      caption: 'Exemple de liste de projet pour un groupe de lecture.',
    },
    zone: {
      label: 'Zone',
      headline: 'Écrire un petit guide pour les nouveaux venus',
      body: 'Un club peut expliquer sa configuration dans une Zone et renvoyer vers un Realm pour la discussion. Le Realm décide qui peut adhérer ou répondre.',
      routes: 'Commencez par une page d’accueil, l’échange d’exemple et une page sur les différences connues entre les clients.',
    },
    next: 'Écrivez le guide de configuration de votre hôte.',
    closing: 'Vérifiez les accès derrière chaque résultat signalé.',
  },

  maintainers: {
    hero: {
      headline: 'Expliquez ce que propose votre serveur.',
      lede: 'Un nouveau venu doit pouvoir lancer l’hôte, trouver un exemple sans risque et comprendre ce qui changerait avec un compte connecté.',
    },
    steps: {
      label: 'Guide de configuration',
      headline: 'Écrire les quatre premières étapes',
      items: [
        { title: 'Nommer la source', body: 'Identifiez le dépôt, la version prise en charge et le dossier de travail. Précisez les dépendances à installer au préalable.' },
        { title: 'Montrer une lecture locale', body: 'Donnez un exemple sans compte. Sur l’hôte REZICS, le lecteur peut commencer par lister les guides locaux.' },
        { title: 'Décrire la connexion', body: 'Expliquez ce que permet une origine de service et quelles tâches exigent un compte. Gardez la configuration privée dans l’hôte.' },
        { title: 'Montrer où s’arrêter', body: 'Expliquez comment vérifier un résultat et terminer sans rien enregistrer, publier ni supprimer.' },
      ],
    },
    rules: {
      label: 'Critique',
      headline: 'Délimiter les éléments vérifiables',
      can: {
        heading: 'À inclure',
        items: ['Une petite entrée fictive avec un résultat attendu.', 'Le client, la révision de l’hôte et les réglages de thèmes essayés.', 'Une note sur les incertitudes restantes.'],
      },
      cannot: {
        heading: 'À exclure',
        items: ['Les secrets d’accès et les sources privées.', 'Les affirmations de compatibilité avec des clients non testés.', 'Les consignes qui assimilent la présence d’un outil à une autorisation de publier.'],
      },
    },
    licence: {
      label: 'Licences',
      headline: 'Associer les conditions aux bons fichiers',
      body: 'Un hôte peut inclure des guides et dépendre de code maintenu séparément. Identifiez les conditions des composants que vous distribuez réellement.',
      rows: [
        { title: 'Licence', body: 'Renvoyez aux conditions d’origine et à leur version.' },
        { title: 'Éditeur', body: 'Identifiez la source du fichier ou de la déclaration.' },
        { title: 'Date', body: 'Notez la version ou la date vérifiée.' },
        { title: 'Périmètre', body: 'Listez les fichiers et les versions couverts par la déclaration.' },
        { title: 'Sources', body: 'Permettez de remonter de la fiche à la version et à sa source.' },
      ],
    },
    agent: {
      text: 'Un assistant peut aider à reproduire un résultat signalé.',
      sub: 'Vous décidez de ce qui quitte la machine.',
      note: 'Vérifiez l’exemple exact et la destination publique. Un outil local peut renvoyer du texte visible par un modèle distant.',
      link: 'Configurer l’hôte REZICS',
      href: '/developers/mcp-server/',
    },
    next: {
      headline: 'Vérifiez le prochain guide que l’assistant lira.',
      lines: {
        skills: 'Examiner une compétence et ses instructions',
        apis: 'Trouver le contrat installé',
        software: 'Comparer les versions du client',
      },
    },
    closing: 'Permettez à un nouveau lecteur de commencer par une tâche locale.',
  },
};

export default {
  id: 'mcp',
  base: '/mcp/',
  name: 'MCP',
  theme: { kind: 'mcp' },
  next: 'skills',
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Vérifier les possibilités d’une session MCP de REZICS',
        description:
          'Découvrez comment l’hôte Model Context Protocol local peut examiner une conversation et ce qui change une fois connecté au Catalogue.',
      },
    },
    {
      slug: 'directory',
      label: 'Configuration',
      meta: {
        title: 'Trouver les outils d’une session MCP locale',
        description:
          'Lancez l’hôte d’exemple de REZICS, examinez les outils disponibles et lisez un guide avant de décider si une connexion est nécessaire.',
      },
    },
    {
      slug: 'evidence',
      label: 'Preuves',
      meta: {
        title: 'Lire un exemple de compte rendu de tâche MCP',
        description:
          'Vérifiez le client, l’entrée et le résultat d’un import local fictif. Distinguez une lecture réussie de l’identification encore incertaine d’un modèle.',
      },
    },
    {
      slug: 'versions',
      label: 'Versions',
      meta: {
        title: 'Comparer les outils MCP par accès et révision',
        description:
          'Comparez les outils locaux et connectés dans la même copie de travail REZICS. Apprenez à isoler un changement de configuration ou de version.',
      },
    },
    {
      slug: 'community',
      label: 'Communauté',
      meta: {
        title: 'Discuter d’un résultat MCP',
        description:
          'Partagez un petit exemple qu’un autre groupe de lecture pourra reproduire sans accès à une transcription privée.',
      },
    },
    {
      slug: 'maintainers',
      label: 'Responsables',
      meta: {
        title: 'Documenter un serveur MCP',
        description:
          'Expliquez la configuration, les niveaux d’accès et les licences avec un exemple reproductible qu’un nouvel utilisateur peut essayer localement.',
      },
    },
  ],
  strings,
} satisfies MiniSite<McpStrings>;
