import type { MiniSite } from '../schema';
import type { SoftwareStrings } from './software';

const site = {
  id: 'software',
  base: '/software/',
  name: 'Logiciels',
  theme: { kind: 'software' },
  next: 'visual-novels',
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Comparer les versions de logiciels',
        description:
          'Vérifiez une version pour vos appareils, consultez les sources d’une fonctionnalité et distinguez l’application de l’exemplaire sur votre ordinateur.',
      },
    },
    {
      slug: 'catalogue',
      label: 'Éditions',
      meta: {
        title: 'Choisir la bonne version du logiciel',
        description:
          'Comparez les notes, les dates et les plateformes de cinq versions fictives d’un éditeur. Découvrez quels détails concernent l’application.',
      },
    },
    {
      slug: 'compatibility',
      label: 'Compatibilité',
      meta: {
        title: 'Vérifier la compatibilité sur votre appareil',
        description:
          'Suivez un exemple détaillé pour comprendre pourquoi une bêta testée avec succès peut laisser la version stable sans confirmation.',
      },
    },
    {
      slug: 'reviews',
      label: 'Avis',
      meta: {
        title: 'Écrire une critique qui précise la version du logiciel',
        description:
          'Décrivez une tâche éditoriale, la version essayée, son environnement et la partie qu’un autre lecteur peut reproduire.',
      },
    },
    {
      slug: 'updates',
      label: 'Modifications',
      meta: {
        title: 'Lire les notes de version avant la mise à jour',
        description:
          'Suivez les changements entre l’éditeur installé et la mise à jour envisagée. Vérifiez si une extension manque avant de changer de version.',
      },
    },
    {
      slug: 'publishing',
      label: 'Paquets',
      meta: {
        title: 'Préparer la mise à jour d’un paquet',
        description:
          'Vérifiez les dépendances et les sources des licences, conservez la sélection dans un instantané du projet et comparez la version suivante.',
      },
    },
    {
      slug: 'connections',
      label: 'Connexions',
      meta: {
        title: 'Suivre les dépendances logicielles',
        description:
          'Retrouvez la version requise par un pack de traduction et distinguez le contenu inclus, les logiciels requis et les outils facultatifs.',
      },
    },
  ],
  strings: {
    common: { nextPage: 'Page suivante', nextSite: 'Site suivant', sample: 'Proofroom est fictif. Sélectionnez chaque système pour comparer les trois mêmes versions. Les dates indiquent quand un testeur a ouvert un chapitre d’exemple.', go: 'Comparer les versions' },
    pictures: {
      hero: { name: 'hero', alt: 'Des feuilles bleu canard se déploient en éventail, légèrement décalées. La feuille du dessus est bleu clair.' },
      versions: { name: 'versions', alt: 'Trois pochettes bleu canard sont alignées, chacune maintenue par une bande bleu gris.' },
      holes: { name: 'holes', alt: 'Une feuille bleu canard est percée de trous réguliers, à l’exception de quelques emplacements.' },
      slit: { name: 'slit', alt: 'Une feuille bleu canard traverse une fente dans un papier bleu gris.' },
      tabs: { name: 'tabs', alt: 'Deux attaches en papier relient une feuille bleu canard à une feuille jaune moutarde et une feuille vert clair.' },
    },
    states: { compatible: 'Compatible', incompatible: 'Incompatible', unknown: 'Inconnu', stale: 'Obsolète', unavailable: 'Indisponible' },
    channels: { stable: 'Stable', beta: 'Bêta' },
    sample: {
      program: 'Proofroom',
      releases: [
        { version: '4.1', channel: 'beta', date: '2026-10-06', platforms: 'Systèmes A, B et C', note: 'Ajoute une vue partagée pour comparer une traduction à l’original.' },
        { version: '4.0', channel: 'stable', date: '2026-08-25', platforms: 'Systèmes A, B et C', note: 'Ajoute des espaces de travail par projet et abandonne l’ancien format des extensions d’annotation.' },
        { version: '3.2', channel: 'stable', date: '2026-03-17', platforms: 'Systèmes A, B et C', note: 'Ajoute une édition mobile et améliore la recherche dans les longs chapitres.' },
        { version: '3.1', channel: 'stable', date: '2025-11-04', platforms: 'Systèmes A et B' },
        { version: '3.0', channel: 'stable', date: '2025-06-10', platforms: 'Systèmes A et B' },
      ],
      environments: [
        { name: 'Système A · 64 bits', short: 'A, 64 bits' },
        { name: 'Système A · 32 bits', short: 'A, 32 bits' },
        { name: 'Système B · 64 bits', short: 'B, 64 bits' },
        { name: 'Système C, mobile', short: 'C, mobile' },
      ],
      // Columns follow `releases` (4.1, 4.0, 3.2, 3.1, 3.0).
      cells: [
        [['unknown'], ['compatible', '2026-08-29'], ['compatible', '2026-03-20'], ['compatible', '2025-11-09'], ['compatible', '2025-06-14']],
        [['unavailable'], ['unavailable'], ['incompatible', '2026-03-22'], ['compatible', '2025-11-10'], ['stale', '2025-06-15']],
        [['compatible', '2026-10-09'], ['unknown'], ['compatible', '2026-03-20'], ['compatible', '2025-11-12'], ['unknown']],
        [['unknown'], ['compatible', '2026-09-02'], ['stale', '2026-03-25'], ['unavailable'], ['unavailable']],
      ],
    },

    landing: {
      hero: {
        label: 'Logiciels',
        headline: 'Choisissez une version pour votre projet.',
        lede: 'Vos traducteurs ont besoin d’un éditeur stable pour les systèmes A et B en 64 bits. Une seule des trois dernières versions dispose de résultats pour les deux. Explorez un comparateur de logiciels en développement.',
      },
      pages: {
        label: 'Guide des versions',
        headline: 'Vérifier les effets d’une mise à jour',
        lines: {
          catalogue: 'Choisir l’application ou une version précise',
          compatibility: 'Lire les résultats de tests datés',
          reviews: 'Décrire une tâche essayée',
          updates: 'Vérifier les changements après la 3.2',
          publishing: 'Examiner un plan de dépendances',
          connections: 'Retrouver le logiciel requis par un pack',
        },
      },
      compatibility: {
        label: 'Compatibilité',
        headline: 'Un test ne tranche qu’une partie de la question',
        lead: 'Sur ces trois versions, seule la 3.2 est stable et a réussi un test sur les deux systèmes 64 bits. L’équipe peut la garder pendant la vérification de la 4.0 sur le système B. L’extension d’annotation demande encore son propre test.',
        link: 'Lire les comptes rendus de test',
      },
      statement: {
        text: 'Un résultat absent laisse une question ouverte.',
        sub: 'Un autre test permettra d’y répondre.',
      },
      program: {
        label: 'Comparer les fiches',
        headline: 'Examiner les sources côte à côte',
        items: [
          { title: 'Partir de deux fiches', body: 'Dans Comparer, saisissez de chaque côté un nom ou collez un lien public ou un identifiant de fiche. Vérifiez l’éditeur et la version avant de choisir la paire.' },
          { title: 'Choisir le bon niveau', body: 'Comparez les applications pour les licences et services. Choisissez des versions précises pour les numéros, composants et notes de version.' },
          { title: 'Définir les exigences', body: 'Choisissez Comparer les valeurs pour un champ pertinent ou sélectionnez une valeur requise. Laissez les champs sans rapport sur Ignorer.' },
          { title: 'Lire la source', body: 'Choisissez Afficher les sources, puis Pourquoi cette valeur. Une boutique peut indiquer la plateforme. Cherchez la fonctionnalité dans la documentation de la version exacte.' },
          { title: 'Partager la question', body: 'Copier le lien conserve l’ordre, la vue et les exigences. Chaque visite consulte les fiches publiques actuelles. Un collègue peut donc voir une réponse plus récente.' },
          { title: 'Conserver la lecture', body: 'Exportez le texte pour garder les valeurs examinées. Un lien source dans ce fichier peut toujours changer ou devenir indisponible.' },
        ],
      },
      neighbours: {
        label: 'Outils connectés',
        headline: 'Suivre une dépendance dans les deux sens',
        lead: 'Partez d’une extension pour vérifier le programme requis. Partez du programme pour savoir quelles extensions risquent de cesser de fonctionner après une mise à jour.',
        link: 'Suivre les dépendances',
        tiles: [
          { kind: 'games', line: 'Associer un mod à une version de jeu' },
          { kind: 'mcp', line: 'Vérifier les outils d’un assistant' },
          { kind: 'skills', line: 'Lire un guide de tâche' },
          { kind: 'apis', line: 'Comparer les versions d’API' },
        ],
      },
      closing: 'Appliquez la comparaison à votre projet.',
    },

    catalogue: {
      hero: {
        headline: 'Choisissez une version selon son contenu.',
        lede: 'Une équipe de traduction a besoin de son extension d’annotation et d’un accès mobile. Le numéro de version seul ne dit pas si les deux sont disponibles.',
      },
      releases: {
        label: 'Historique des versions',
        headline: 'Cinq versions d’un même éditeur',
        lead: 'L’éditeur fictif Proofroom a ajouté la prise en charge mobile en 3.2. La version 4.0 propose un nouvel espace de travail, mais abandonne le format d’extension de l’équipe. Lisez chaque ligne en entier avant de combiner des informations.',
      },
      list: {
        caption: 'Proofroom est fictif. Le tableau indique les plateformes citées dans chaque annonce de version.',
        columns: ['Version', 'Canal', 'Date', 'Plateformes'],
        points: [
          { title: 'Canal', body: 'L’équipe a besoin d’une version stable. La bêta 4.1 peut présenter une fonctionnalité encore absente d’une version stable.' },
          { title: 'Version', body: 'L’équipe utilisait la 3.2. Lisez les notes de modification à partir de là, y compris les abandons de prise en charge.' },
          { title: 'Plateforme', body: 'Le système A apparaît sur chaque ligne. Vérifiez l’architecture du processeur et la tâche testée avant de choisir une compilation précise.' },
        ],
      },
      statement: {
        text: 'L’éditeur indique une plateforme.',
        sub: 'L’équipe doit encore essayer son extension.',
      },
      identity: {
        label: 'Identité',
        headline: 'Déterminer quelle fiche ouvrir',
        rows: [
          { title: 'Application', body: 'Partez de Proofroom pour le nom du projet, son développeur et sa licence. Un nom similaire dans un autre registre exige ses propres sources.' },
          {
            title: 'Édition',
            body: 'Ouvrez la 3.2 pour vérifier la première édition mobile et ses fichiers disponibles. Une autre compilation peut inclure des composants différents.',
          },
          { title: 'Exemplaire personnel', body: 'Utilisez la bibliothèque pour garder en mémoire la version que vous avez ou souhaitez. Une fiche enregistrée ne dit rien des fichiers installés aujourd’hui.' },
          { title: 'Installation', body: 'Pour les logiciels pris en charge, Launcher gère l’installation sur cet ordinateur. Deux dossiers de travail peuvent pointer vers la même fiche du catalogue.' },
        ],
      },
      browse: {
        label: 'Prérequis',
        headline: 'Vérifier la paire dans Comparer',
        lead: 'Utilisez les liens exacts des versions 3.2 et 4.0. Choisissez Prérequis, puis les champs susceptibles d’affecter le travail de l’équipe.',
        points: [
          { title: 'Comparer les composants', body: 'Vérifiez côte à côte les composants et leurs versions. Si une extension est distribuée séparément, consultez ses propres prérequis.' },
          { title: 'Lire les deux notes', body: 'Utilisez Les deux fiches pour voir les détails communs. Choisissez Valeurs différentes pour cibler les changements. Un champ visible d’un côté peut manquer sur l’autre fiche.' },
          { title: 'Confirmer la décision', body: 'Lisez les notes de version qui étayent chaque affirmation. Testez séparément l’extension avant de transférer le travail de l’équipe.' },
        ],
      },
      closing: 'Retrouvez les sources de la version exacte.',
    },

    compatibility: {
      hero: {
        headline: 'Vérifiez le système que vous utilisez.',
        lede: 'Une page de version indique le système A. Un collègue signale un lancement réussi. Avant de vous y fier, vérifiez s’il a essayé la même compilation sur le même processeur.',
      },
      anatomy: {
        label: 'Un test',
        headline: 'Décrire un résultat reproductible',
        lead: 'Dans cet exemple, un testeur lance l’éditeur fictif Proofroom et ouvre un chapitre d’exemple sur le système A. Chaque résultat ci-dessous porte uniquement sur cette tâche.',
        rows: [
          { title: 'Tâche', body: 'Ouvrez le chapitre fourni et vérifiez que le premier paragraphe apparaît dans l’éditeur.' },
          { title: 'Méthode', body: 'Partez d’un profil vierge. Ouvrez le même document et notez les avertissements avant de réessayer.' },
          { title: 'Environnement', body: 'Notez la version du système, le processeur et les réglages pertinents. Un succès en 64 bits laisse la version 32 bits sans test.' },
          { title: 'Fichier', body: 'Notez la version et la provenance du programme d’installation. Une somme de contrôle, si elle est fournie, permet à un autre testeur de vérifier les octets utilisés.' },
          { title: 'Date', body: 'Une mise à jour du système peut changer le résultat. Ajoutez la date du test à celle de la sortie.' },
          { title: 'Limite', body: 'Le testeur n’a jamais ouvert l’extension d’annotation. Testez-la séparément avant de promettre qu’elle fonctionne.' },
        ],
      },
      states: {
        label: 'Journal des tests',
        headline: 'Interpréter les lacunes du tableau',
        lead: 'Commencez par la ligne du système B. La version la plus récente a réussi le test. La version stable voisine n’a aucun résultat dans cet exemple.',
        body: {
          compatible: 'L’éditeur a ouvert le chapitre d’exemple dans cet environnement à la date indiquée.',
          incompatible: 'Le testeur a pu reproduire un échec avec cette version et cette configuration.',
          unknown: 'L’exemple ne donne aucun résultat pour cette combinaison.',
          stale: 'Le système a changé depuis ce test. Vérifiez-le à nouveau avant de vous fier à l’ancien résultat.',
          unavailable: 'L’exemple ne propose aucune compilation pour cette combinaison.',
        },
        caption: 'Proofroom est fictif. Les dates indiquent les tests du chapitre d’exemple et non les publications.',
        corner: 'Environnement',
      },
      conditions: {
        label: 'Choix d’une version',
        headline: 'Réunir toutes les exigences sur une même version',
        lead: 'L’équipe veut une version stable, 4.0 ou ultérieure, testée avec succès sur le système B en 64 bits.',
        example: 'Deux possibilités arrivent à la dernière vérification.',
        candidates: [
          { title: 'Version bêta 4.1', body: 'Le chapitre s’est ouvert sur le système B. Cette version est encore en bêta.' },
          { title: 'Version stable 4.0', body: 'La version est stable. Un test réussi sur le système A ne répond pas à la question pour le système B.' },
        ],
        result: 'Aucune des deux ne remplit les trois conditions. Testez la 4.0 sur le système B ou gardez la 3.2 si l’équipe peut différer la mise à jour.',
      },
      statement: {
        text: 'Une lacune peut changer votre choix',
        sub: 'sans prouver une défaillance du logiciel.',
        note: 'Conservez les éléments qui justifient la décision. Si l’équipe teste ensuite la 4.0, comparez le résultat aux exigences initiales.',
      },
      closing: 'Comparez les informations de version et suivez leurs sources.',
    },

    reviews: {
      hero: {
        headline: 'Évaluez la version que vous avez utilisée.',
        lede: 'Pour choisir un éditeur pour une longue traduction, il est utile de savoir quelle version a ouvert votre manuscrit et si vos annotations ont survécu.',
      },
      rules: {
        label: 'Cible',
        headline: 'Placer la critique là où elle sera utile',
        facts: [
          { title: 'L’application', body: 'Commentez l’éditeur dans son ensemble si vous suivez le projet depuis des années. Identifiez les versions réellement essayées.' },
          { title: 'Une version', body: 'Choisissez la 3.2 pour parler de son édition mobile. Une note sur cette version peut rester utile après la sortie de la 4.0.' },
          { title: 'Un public', body: 'Un club peut évaluer un outil selon les besoins de ses traducteurs. Vérifiez la question et le public avant de comparer sa note à une note plus générale.' },
        ],
      },
      anatomy: {
        label: 'Exemple',
        headline: 'Une critique utile à un autre traducteur',
        lead: 'Imaginez une personne qui teste l’éditeur fictif Proofroom avec un chapitre d’exercice.',
        points: [
          { title: 'Configuration', body: '« J’ai ouvert Proofroom 3.2 sur un ordinateur sous système A en 64 bits avec l’ancienne extension d’annotation activée. »' },
          { title: 'Tâche', body: '« J’ai commenté deux paragraphes, fermé le chapitre et rouvert le fichier. Les deux commentaires pointaient toujours vers les bonnes lignes. »' },
          { title: 'Avis', body: '« Cela suffisait pour notre relecture sur ordinateur. J’essaierais encore l’édition mobile avant de l’utiliser dans le train. »' },
        ],
      },
      statement: {
        text: 'Le résultat couvre deux commentaires sur ordinateur.',
        sub: 'La question du mobile reste ouverte.',
      },
      picks: {
        label: 'Lire une critique',
        headline: 'Déterminer si elle s’applique à votre travail',
        rows: [
          { title: 'Quelle édition', body: 'Cherchez la version exacte, le canal et la plateforme.' },
          { title: 'Quelle tâche', body: 'Un lancement réussi ne dit rien de l’enregistrement des annotations.' },
          { title: 'Quelle comparaison', body: 'Une critique de la 4.0 peut décrire un changement depuis la 3.2. Vérifiez ce que la personne a essayé deux fois.' },
          { title: 'Quelle question', body: 'Une note de facilité d’utilisation et une mesure de durée répondent à des questions différentes.' },
          { title: 'Quels lecteurs', body: 'Cherchez le groupe et le nombre de notes si disponibles. Une moyenne masquée ne permet pas de conclure que personne n’a voté.' },
        ],
      },
      closing: 'Choisissez une version avant de peser les avis.',
    },

    updates: {
      hero: {
        headline: 'Lisez la suite à partir de votre version installée.',
        lede: 'Une même mise à jour peut ajouter une fonctionnalité et en supprimer une autre. Suivez le sort de l’extension d’annotation utilisée par votre équipe.',
      },
      levels: {
        label: 'Plan de mise à jour',
        headline: 'Comparer la 3.2 à la 4.0',
        lead: 'Exercez-vous avec l’éditeur fictif Proofroom. L’équipe veut des espaces de travail par projet, mais dépend d’une extension conçue pour la 3.2.',
        rows: [
          { title: 'Identifier l’installation', body: 'Vérifiez la version indiquée par l’application. La boutique décrit peut-être déjà la suivante.' },
          { title: 'Repérer le changement', body: 'Lisez les notes de la 4.0 sur le format des extensions. Le nouvel espace de travail semble utile jusqu’à ce qu’on découvre ce que la version supprime.' },
          { title: 'Vérifier la dépendance', body: 'Retrouvez les notes de version de l’extension. Cherchez une version qui accepte le nouveau format et préserve les commentaires existants.' },
          { title: 'Choisir un test', body: 'Ouvrez une copie du chapitre d’exemple avec la combinaison envisagée. Vérifiez les commentaires et leurs positions avant de transférer le projet.' },
        ],
      },
      targets: {
        label: 'Sources',
        headline: 'Distinguer ces dates',
        rows: [
          { title: 'Annonce', body: 'Une mise à jour prévue indique à l’équipe quand commencer les vérifications.' },
          { title: 'Édition', body: 'L’éditeur précise ce qui est sorti sur chaque plateforme.' },
          { title: 'Test', body: 'Un collègue peut confirmer qu’une extension précise s’est chargée sur la machine essayée.' },
          { title: 'Installation', body: 'Chaque membre de l’équipe décide quand modifier son exemplaire. Deux personnes peuvent travailler sur des versions différentes.' },
        ],
      },
      changelog: {
        label: 'Notes de version',
        headline: 'Lire l’historique de l’éditeur',
        lead: 'Partez de la 3.2 et remontez. Les notes de la 4.0 expliquent pourquoi l’équipe doit vérifier l’extension séparément.',
        more: 'La bêta ajoute la vue partagée. Ici, rien n’indique le retour de l’ancien format d’extension.',
        caption: 'Exemples de notes de version de l’éditeur fictif Proofroom.',
        start: 'Version installée',
      },
      statement: {
        text: 'La vue partagée peut attendre.',
        sub: 'L’équipe doit conserver ses annotations.',
      },
      closing: 'Vérifiez la version suivante avec les mêmes exigences.',
    },

    publishing: {
      hero: {
        headline: 'Préparez la mise à jour d’un paquet.',
        lede: 'Une équipe de traduction souhaite remplacer son extension d’annotation. Un plan de dépendances peut montrer la version d’éditeur requise avant toute modification d’installation.',
      },
      record: {
        label: 'Exemple de paquet',
        headline: 'Vérifier le remplacement proposé',
        lead: 'Supposons que Proofroom 4.0 exige un nouveau format d’extension. Une personne chargée de la maintenance propose Margins en remplacement. Lisez ensemble les prérequis et les détails des fichiers fournis par l’éditeur.',
        caption: 'Le logiciel, le paquet, les fichiers et les conditions de cet exemple sont fictifs.',
        fields: [
          { title: 'Paquet', body: 'Margins' },
          { title: 'Édition', body: '2.1' },
          { title: 'Objectif', body: 'Ajouter des commentaires aux paragraphes d’une traduction' },
          { title: 'Hôte requis', body: 'Proofroom 4.0' },
          { title: 'Inclus', body: 'Panneau d’annotation et chapitre d’exemple' },
          { title: 'Facultatif', body: 'Un second dictionnaire' },
          { title: 'Sources de l’éditeur', body: 'Notes de version et liste des fichiers de la 2.1' },
          { title: 'Élément manquant', body: 'Une somme de contrôle pour le dictionnaire' },
          { title: 'Question ouverte', body: 'L’extension peut-elle rouvrir les notes écrites dans l’ancien format ?' },
        ],
      },
      steps: {
        label: 'Plan de dépendances',
        headline: 'Vérifier la sélection avant téléchargement',
        steps: [
          { title: 'Ouvrir le paquet', body: 'Dans le Catalogue, regardez la version choisie. Distinguez ce qu’elle inclut de ce que vous devez obtenir.' },
          { title: 'Résoudre les dépendances', body: 'Dans Plan de dépendances, comparez les versions disponibles aux logiciels que vous possédez. Confirmez vous-même les versions installées.' },
          { title: 'Choisir les compléments', body: 'Sélectionnez les composants facultatifs. Fixez une version exacte si le projet l’exige. Autorisez les alternatives uniquement si vous souhaitez envisager des remplacements.' },
          {
            title: 'Relancer la résolution',
            body: 'Examinez les conflits, dépendances absentes et composants ignorés. Enregistrer le verrouillage des versions conserve les identifiants des paquets et versions choisis.',
          },
          { title: 'Enregistrer un instantané', body: 'Consultez Fichiers et licences si disponible. Téléchargez un instantané du projet pour regrouper la sélection et les sources disponibles sur les fichiers et les licences.' },
        ],
        note: 'La planification est en développement. Elle laisse l’installation intacte. La première version publique exclut la distribution payante.',
      },
      licence: {
        label: 'Fichiers et licences',
        headline: 'Garder les conditions avec chaque composant',
        lead: 'Un dictionnaire peut avoir son propre éditeur et ses conditions même si l’extension inclut un lien vers lui.',
        points: [
          { title: 'Lire chaque licence', body: 'Vérifiez la version exacte, la portée et la source. Notez toute lacune avant de décider comment distribuer le projet.' },
          { title: 'Vérifier les attributions', body: 'Choisissez Vérifier les attributions pour un projet résolu. Comparez chaque mention à la source d’origine et incluez uniquement celles que vous avez vérifiées.' },
          { title: 'Regrouper les fichiers', body: 'Enregistrez la liste des attributions avec l’instantané du projet. Un changement de conditions peut imposer un nouvel examen même si tous les fichiers correspondent.' },
        ],
      },
      lock: {
        label: 'Historique du projet',
        headline: 'Comparer la proposition suivante',
        lead: 'Ouvrez le projet précédent sur le même paquet ou sur une autre de ses versions dans le même contexte de catalogue.',
        points: [
          { title: 'Sélectionner l’instantané précédent', body: 'Utilisez le fichier JSON d’origine. Il reste sur votre appareil.' },
          { title: 'Confirmer les versions locales', body: 'L’instantané conserve la plage de versions requise pour l’environnement d’exécution. Vérifiez ce qui est réellement installé sur l’ordinateur aujourd’hui.' },
          { title: 'Résoudre la nouvelle sélection', body: 'Si le nouvel environnement d’exécution entre en conflit avec l’éditeur, gardez l’ancien relevé et décidez quoi modifier.' },
          { title: 'Examiner les fichiers modifiés', body: 'Comparez les sommes de contrôle si disponibles. Des noms et des tailles identiques ne suffisent pas à confirmer que les fichiers correspondent.' },
        ],
      },
      statement: {
        text: 'Un plan enregistré consigne un choix.',
        sub: 'La machine peut encore utiliser la compilation d’hier.',
        note: 'Après avoir examiné la proposition, testez la nouvelle extension sur une copie du chapitre avant de modifier l’installation de l’équipe.',
      },
      maintenance: {
        label: 'Maintenance',
        headline: 'Laisser des sources utiles pour la prochaine mise à jour',
        rows: [
          { title: 'Versions', body: 'Publiez séparément les changements du paquet et de l’hôte.' },
          { title: 'Dépendances', body: 'Précisez les composants distribués ensemble, les éléments requis et les options.' },
          { title: 'Fichiers', body: 'Nommez les fichiers exacts, ajoutez des sommes de contrôle si possible et identifiez les miroirs.' },
          { title: 'Équipe', body: 'Gardez le créateur, la version et la source avec chaque licence. Complétez les informations manquantes avant de publier les attributions.' },
        ],
      },
      closing: 'Vérifiez le plan complet du paquet.',
    },

    connections: {
      hero: {
        headline: 'Remontez du pack de traduction à son hôte.',
        lede: 'Un pack 3.1 peut exiger la version 1.0 du jeu. Pour savoir s’il convient, trouvez d’abord la version exacte du jeu.',
      },
      relations: {
        label: 'Prérequis',
        headline: 'Partir de la plateforme et de la langue',
        lead: 'Cherchez une traduction incluse sous Éditions du jeu. Si aucune n’apparaît, gardez la plateforme sélectionnée, affichez toutes les langues et examinez les packs de votre édition.',
        rows: [
          { title: 'Logiciels requis', body: 'Une traduction peut exiger une version précise du jeu et un chargeur. Suivez les prérequis du pack pour retrouver les deux.' },
          { title: 'Fichiers inclus', body: 'Si le pack contient déjà une police, identifiez son créateur et ses conditions avant de la redistribuer.' },
          { title: 'Compléments facultatifs', body: 'Un dictionnaire peut aider le lecteur sans être nécessaire au lancement du jeu.' },
          { title: 'Conflits', body: 'Deux correctifs peuvent remplacer le même fichier. Vérifiez les sources pour cette combinaison et cette version.' },
          { title: 'Alternatives', body: 'Une version plus récente du jeu peut déjà inclure la langue. Vérifiez son contenu avant d’ajouter une traduction séparée.' },
        ],
      },
      kinds: {
        label: 'Au-delà du jeu',
        headline: 'Déterminer l’apport de chaque outil',
        rows: [
          {
            kind: 'games',
            line: 'Trouver le jeu correspondant',
            body: 'Vérifiez l’édition, la plateforme et les langues incluses. Un correctif peut avoir son propre numéro de version.',
          },
          {
            kind: 'mcp',
            line: 'Examiner les outils disponibles',
            body: 'Un assistant peut consulter une fiche du catalogue via un hôte si celui-ci propose l’outil.',
          },
          { kind: 'skills', line: 'Lire le guide de la tâche', body: 'Les consignes peuvent préciser quelle version chercher et où s’arrêter si les sources manquent.' },
          { kind: 'apis', line: 'Examiner un contrat', body: 'Un client et l’API qu’il appelle peuvent avoir des historiques de versions différents. Vérifiez les deux avant de changer de version.' },
        ],
      },
      people: {
        label: 'Contributions',
        headline: 'Retrouver les personnes qui ont traduit le jeu',
        lead: 'Un traducteur peut travailler sur plusieurs jeux et un roman. Suivez l’attribution et vérifiez sa source avant de supposer que deux noms désignent la même personne.',
      },
      statement: {
        text: 'Le même traducteur peut relier deux œuvres.',
        sub: 'Un correctif reste associé à une version précise.',
      },
      closing: 'Commencez votre prochaine vérification par l’édition exacte.',
    },
  },
} satisfies MiniSite<SoftwareStrings>;

export default site;
