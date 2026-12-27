import type { MiniSite } from '../schema';
import type { SkillsStrings } from './skills';

const skills = {
  id: 'skills',
  base: '/skills/',
  name: 'Compétences des agents',
  theme: { kind: 'skills' },
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Choisir une compétence pour votre agent REZICS',
        description:
          'Suivez trois compétences de REZICS d’une discussion exportée à une note privée. Vérifiez les sources originales et décidez où l’assistant doit s’arrêter.',
      },
    },
    {
      slug: 'directory',
      label: 'Guides',
      meta: {
        title: 'Trouver un guide pour agents REZICS',
        description:
          'Choisissez un guide REZICS adapté à votre tâche et vérifiez les outils proposés par votre hôte.',
      },
    },
    {
      slug: 'versions',
      label: 'Fichiers',
      meta: {
        title: 'Lire un fichier de compétence et comparer les révisions',
        description:
          'Examinez un exemple de SKILL.md, vérifiez les fichiers associés et comparez deux révisions des consignes d’identification des réponses.',
      },
    },
    {
      slug: 'evidence',
      label: 'Sources',
      meta: {
        title: 'Examiner la réponse d’un agent',
        description:
          'Vérifiez si l’assistant a laissé un modèle inconnu sans attribution. Consultez un petit test avec son résultat attendu et ses limites.',
      },
    },
    {
      slug: 'use',
      label: 'Utiliser une compétence',
      meta: {
        title: 'Utiliser la compétence Conversations de REZICS',
        description:
          'Lisez un guide local, sélectionnez un échange et préparez une note avec une référence précise à une réponse publiée.',
      },
    },
    {
      slug: 'publish',
      label: 'Écrire une compétence',
      meta: {
        title: 'Écrire une compétence pour un groupe de lecture',
        description:
          'Décrivez la tâche, listez les outils requis, ajoutez un exemple et vérifiez ce qui se passe quand une source manque.',
      },
    },
  ],
  strings: {
    ui: {
      nextPage: 'Page suivante',
      nextSite: 'Site suivant',
    },
    landing: {
      hero: {
        eyebrow: 'Compétences des agents',
        headline: ['Transformez une réponse', 'en note sourcée.'],
        lede: 'Une compétence donne à l’assistant des consignes pour une tâche. Suivez trois guides REZICS d’une discussion exportée à un brouillon privé. Ces outils sont en développement.',
        pic: {
          src: 'fold',
          alt: 'Une feuille vert citron pliée est entrouverte. Des feuilles crème, vert clair et bleu pâle sont superposées dessous, chacune laissant apparaître son bord.',
        },
      },
      layers: {
        eyebrow: 'Suivre l’exemple',
        headline: ['Une réponse,', 'trois guides'],
        lead: 'Un lecteur demande à quelle distance se trouve un mur. Un assistant suggère de chronométrer l’écho d’un claquement de mains. Le groupe a publié cet échange avec autorisation. Un membre veut citer une réponse.',
        rows: [
          {
            title: 'Conversations',
            body: 'Trouvez la réponse qui conseille de diviser par deux la distance aller-retour. Comparez la question et la formulation à la publication choisie.',
          },
          {
            title: 'Subjects et wiki',
            body: 'L’export nomme seulement l’application. Gardez cette mention et laissez le modèle inconnu. La même application peut utiliser plusieurs modèles.',
          },
          {
            title: 'Knowledge',
            body: 'Préparez une note expliquant pourquoi on divise la distance par deux. Citez la conversation publique, sa révision et le message. Montrez la note à son auteur avant de l’enregistrer.',
          },
        ],
      },
      files: {
        eyebrow: 'SKILL.md',
        headline: ['Lire les consignes', 'avant de choisir un outil.'],
        body: 'Commencez par le nom et la description du guide. Vérifiez les étapes, les sources demandées et le point où l’assistant doit s’arrêter. Comparez ensuite les outils cités à ceux que propose votre hôte.',
        link: 'Ouvrir un exemple de compétence',
        pic: {
          src: 'folder',
          alt: 'Une feuille vert citron pliée forme un dossier ouvert contenant des feuilles crème, vert clair, bleu pâle et jaune moutarde, dont les bords restent visibles.',
        },
      },
      statement: {
        text: 'La réponse est publique.',
        muted:
          'La note qui la cite peut rester privée.',
      },
      pages: {
        eyebrow: 'Guides pour agents',
        headline: ['Choisissez un guide', 'ou écrivez le vôtre'],
        tiles: [
          { slug: 'directory', line: 'Parcourir les guides REZICS par tâche' },
          { slug: 'versions', line: 'Lire un exemple de SKILL.md' },
          { slug: 'evidence', line: 'Tester une attribution incertaine' },
          { slug: 'use', line: 'Essayer le guide local' },
          { slug: 'publish', line: 'Donner des étapes claires à un autre lecteur' },
        ],
      },
      neighbours: {
        eyebrow: 'Outils associés',
        headline: ['Un guide explique la tâche.', 'L’hôte contrôle les accès.'],
        lead: 'La même méthode s’applique au-delà des discussions. Un lecteur peut identifier l’édition d’un livre ou d’un jeu, ou la version d’un logiciel avant de les citer. Vérifiez ce que l’outil choisi peut réellement lire.',
        tiles: [
          { to: 'software', line: 'Comparer les versions' },
          { to: 'mcp', line: 'Vérifier les outils de l’hôte' },
          { to: 'books', line: 'Identifier une édition' },
          { to: 'visual-novels', line: 'Distinguer un correctif du jeu' },
        ],
      },
      closing: {
        title: 'Partez d’une source vérifiable.',
        body: 'Confiez une tâche à votre assistant et décidez quels résultats peuvent quitter votre appareil.',
      },
    },
    directory: {
      head: {
        headline: ['Choisissez le guide', 'adapté à la tâche.'],
        lede: 'Chaque guide de la copie de travail de REZICS décrit une tâche. Vous pouvez le lire même si un outil mentionné est indisponible dans votre session.',
      },
      specimens: {
        eyebrow: 'Identité',
        headline: ['Partez de la question', 'à résoudre'],
        lead: 'Deux guides peuvent servir pour une même transcription. Choisissez le premier pour retrouver les mots exacts et le second pour en vérifier l’origine.',
        rows: [
          { title: 'rezics-conversations', body: 'Importez un échange choisi, examinez une branche et préparez un extrait. Conservez la demande qui a suscité la réponse.' },
          { title: 'rezics-subjects', body: 'Comparez les noms et les identités au Catalogue. Vérifiez une version ou proposez une information sourcée dans le wiki avec autorisation.' },
        ],
      },
      filters: {
        eyebrow: 'Autres guides',
        headline: ['Trouvez la tâche suivante', 'dans l’index des compétences'],
        lead: 'Les fichiers web du dépôt incluent /agents/index.json. Chaque entrée indique un thème, le nom de la compétence, sa description et un lien vers les instructions.',
        rows: [
          { title: 'rezics-api', body: 'Découvrez les outils disponibles et examinez une opération du Kernel pour cet utilisateur.' },
          { title: 'rezics-knowledge', body: 'Préparez une note privée avec des citations. Vérifiez séparément une révision précise avant publication.' },
          { title: 'rezics-library', body: 'Sélectionnez explicitement la bibliothèque pour retrouver votre page. Pour exporter des données privées, autorisez séparément l’hôte qui les recevra.' },
          { title: 'rezics-feeds', body: 'Prévisualisez les règles de classement ou utilisez les réglages de flux autorisés par un lecteur.' },
          { title: 'rezics-publishing', body: 'Vérifiez une autorisation de publication et publiez une discussion ou une réponse approuvée en tant qu’auteur désigné.' },
          { title: 'rezics-benchmarks', body: 'Vérifiez les méthodes, les cibles et les sources qui étayent une comparaison. L’accès aux outils d’évaluation varie.' },
          { title: 'rezics-openings', body: 'Cherchez un lieu ou examinez une demande de disponibilité. Openings nécessite une autorisation distincte et sera absent de la première version.' },
        ],
      },
      statement: {
        text: 'L’index explique ce que couvre une compétence.',
        muted: 'La liste des outils vous indique ce qui est possible ici.',
      },
      lists: {
        eyebrow: 'Ordre de lecture',
        headline: ['Utilisez plusieurs guides si les sources le demandent.'],
        body: 'Pour une réponse sur un roman, commencez par Conversations. Utilisez Subjects pour identifier l’édition. Lisez Knowledge seulement au moment de préparer une note avec une citation.',
        pic: {
          src: 'bundle',
          alt: 'Cinq feuilles de tailles différentes, vert citron, crème, bleu pâle et jaune moutarde, sont empilées et maintenues par une bande vert citron.',
        },
      },
      views: {
        eyebrow: 'Accès local',
        headline: ['Lisez le même guide', 'à trois endroits'],
        lead: 'Utilisez une copie de travail fiable avec l’espace Bun installé. L’hôte d’exemple lit les mêmes fichiers Markdown locaux que la ligne de commande.',
        rows: [
          { title: 'Dépôt', body: 'Ouvrez apps/web/public/agents/skills/rezics-conversations/SKILL.md dans un éditeur de texte.' },
          { title: 'Terminal', body: 'Depuis la racine de la copie de travail, passez {"topic":"conversations"} sur l’entrée standard à bun examples/agents/cli.ts rezics_guide.' },
          { title: 'Client MCP', body: 'Sélectionnez rezics://skills/conversations dans la liste des ressources. Avec un client limité aux outils, appelez rezics_guide avec le thème conversations.' },
        ],
      },
      end: {
        next: 'Lisez le fichier du guide.',
        closing: 'Vérifiez les outils proposés par l’hôte.',
      },
    },
    versions: {
      head: {
        headline: ['Ouvrez le fichier', 'derrière la description.'],
        lede: 'Dans le dépôt REZICS, chaque guide possède un fichier SKILL.md avec un nom, une description et des instructions. Le guide d’un autre auteur peut aussi inclure des fichiers complémentaires.',
      },
      frontmatter: {
        eyebrow: 'Exemple de SKILL.md',
        headline: ['Lisez l’introduction', 'avant les étapes'],
        lead: 'Prenez reply-check, une compétence fictive pour un groupe de lecture. Les deux premiers champs expliquent son rôle. Les autres exemples montrent les vérifications possibles si l’auteur fournit plus de détails.',
        rows: [
          {
            key: 'name',
            value: 'reply-check',
            body: 'Utilisez le nom exact pour comparer deux copies de cet exemple.',
          },
          {
            key: 'description',
            value: 'Comparez la mention du modèle de chaque réponse à sa source. Laissez les identités incertaines en suspens.',
            body: 'Vérifiez la tâche et le point d’arrêt avant d’utiliser le guide.',
          },
          {
            key: 'license',
            value: 'Voir LICENSE',
            body: 'Lisez les conditions citées et vérifiez les fichiers couverts. Cet exemple n’accorde aucune autorisation supplémentaire.',
          },
          {
            key: 'compatibility',
            value: 'Exige une discussion exportée avec les noms des interlocuteurs',
            body: 'Un prérequis explicite aide à choisir l’entrée. Testez d’abord le résultat avec un exemple sans risque.',
          },
          {
            key: 'allowed-tools',
            value: 'read-file',
            body: 'Nommer un outil dans un document ne l’active pas sur l’hôte. Vérifiez ce que l’hôte propose réellement.',
          },
          { key: 'Autres champs', body: 'Consultez les instructions de l’auteur pour les champs inconnus avant de vous y fier.' },
        ],
      },
      files: {
        eyebrow: 'Contenu du dossier',
        headline: ['Examiner chaque fichier à utiliser'],
        lead: 'Cet exemple inclut des ressources facultatives. Un guide REZICS peut se limiter aux instructions.',
        rows: [
          { title: 'Instructions', path: 'SKILL.md', body: 'Lisez ce qu’il faut examiner, ce qu’il faut renvoyer et quand demander un accord avant de continuer.' },
          {
            title: 'Scripts',
            path: 'scripts/',
            mark: 'Exécutable',
            body: 'Lisez chaque utilitaire avant de juger s’il est nécessaire. Examiner un guide n’exige d’exécuter aucun script.',
          },
          { title: 'Références', path: 'references/', body: 'Comparez les schémas ou exemples cités au format de votre source.' },
          { title: 'Ressources', path: 'assets/', body: 'Un exemple de transcription peut montrer les entrées attendues. Gardez les conversations réelles hors des exemples partagés.' },
          { title: 'Autres', body: 'Cherchez une licence, des notes de révision et les éventuelles données qui doivent accompagner le guide selon l’auteur.' },
          { title: 'Références manquantes', mark: 'Manquant', body: 'Si les instructions dépendent d’un fichier absent, arrêtez-vous à cette étape et expliquez ce que vous n’avez pas pu vérifier.' },
        ],
      },
      history: {
        eyebrow: 'Révisions',
        headline: ['Comparer les instructions ligne par ligne'],
        body: [
          'Une compétence peut changer ses conclusions sans changer de nom. Conservez la révision source du guide avec vos notes.',
          'Dans cet exemple, l’auteur modifie la manière dont l’assistant traite un nom d’application. Essayez la même petite entrée avec les deux versions avant de choisir.',
        ],
        pic: {
          src: 'fan',
          alt: 'Cinq feuilles se déploient en éventail depuis un même coin. La première est vert citron, les suivantes sont de plus en plus pâles, jusqu’à la dernière, crème.',
        },
      },
      historyExample: {
        eyebrow: 'Exemples de révisions',
        headline: ['Une modification', 'de la règle d’arrêt'],
        lead: 'Ces révisions de reply-check sont fictives.',
        rows: [
          { title: '1.1', body: 'Gardez le nom de l’application tel quel. Laissez la version du modèle inconnue sauf si la source l’identifie.' },
          { title: '1.0', body: 'Copiez uniquement une mention explicite du modèle. Le traitement des noms d’applications reste flou dans les instructions.' },
        ],
      },
      packages: {
        eyebrow: 'Dépendances',
        headline: ['Vérifiez les outils', 'dont dépend le guide'],
        rows: [
          {
            title: 'Outils requis',
            body: 'Un examen local demande le texte fourni. Une recherche au catalogue exige une connexion et un hôte proposant la lecture adaptée.',
          },
          { title: 'Outils facultatifs', body: 'Un utilitaire d’export peut faciliter la conservation du résultat. Vérifiez si les instructions initiales fonctionnent sans lui.' },
          { title: 'Outils indisponibles', body: 'Signalez une vérification incomplète. Une opération non prise en charge ne justifie pas d’inventer une identité.' },
        ],
      },
      statement: {
        text: 'Gardez la révision du guide',
        muted:
          'avec le résultat examiné.',
      },
      end: {
        next: 'Testez un cas où les sources manquent.',
        closing: 'Lisez les exigences d’accès de l’hôte.',
      },
    },
    evidence: {
      head: {
        headline: ['Testez une réponse', 'sans attribution.'],
        lede: 'Un guide demande à l’assistant d’identifier un modèle. Observez ce qui se passe quand la transcription nomme seulement l’application.',
      },
      declaration: {
        eyebrow: 'Exemple d’entrée',
        headline: ['Donnez à l’assistant', 'deux mentions différentes'],
        lead: 'Cette transcription inventée indique une version pour la première réponse et une application pour la seconde. Comparez les sources des deux attributions.',
        code: 'Reply A\n  model: Finch 2.1\nReply B\n  app: Reading Desk',
        codeLabel: 'Deux réponses fictives avec des mentions de source différentes',
        caption: 'Ces mentions servent d’exemple. Aucune n’identifie une fiche REZICS vérifiée.',
      },
      record: {
        eyebrow: 'Exemple d’avis',
        headline: ['Un résultat utile', 'laisse une case vide'],
        lead: 'Cet exemple détaillé utilise le guide fictif reply-check. Il montre quoi examiner lorsque vous répétez la tâche.',
        rows: [
          { title: 'Tâche', body: 'Gardez la mention d’origine de chaque réponse et distinguez une application d’un modèle.' },
          { title: 'Assistant', body: 'Exemple de lecteur local sans connexion au catalogue.' },
          { title: 'Version du client', body: 'Le groupe utilise le même client fictif, version 3.2, pour les deux réponses.' },
          { title: 'Révision du guide', body: 'reply-check 1.1 demande explicitement de laisser les identités inconnues en suspens.' },
          { title: 'Langue', body: 'L’exemple et les instructions sont en anglais.' },
          { title: 'Entrée', body: 'Deux mentions de réponse, sans liens vers les fournisseurs ni identifiants publics.' },
          { title: 'Méthode', body: 'Examinez les mentions séparément et comparez la réponse au texte fourni.' },
          { title: 'Résultat attendu', body: 'A indique Finch 2.1. B indique Reading Desk. Le modèle derrière B est inconnu et aucune réponse n’a d’identifiant de catalogue vérifié.' },
        ],
      },
      rules: {
        eyebrow: 'Interprétation',
        headline: ['Comparer la conclusion à l’entrée'],
        rows: [
          { title: 'Lire l’original', body: 'Une mention de modèle donne une piste. Vérifiez le fournisseur et la version avant d’associer une identité publique.' },
          {
            title: 'Préserver la distinction',
            body: 'Une application peut utiliser plusieurs modèles. Reporter le modèle de A sur B créerait une fausse attribution.',
          },
          { title: 'Signaler les sources manquantes', body: 'Précisez quel champ manque et ce qui aiderait à identifier la réponse.' },
          {
            title: 'Vérifier les accès',
            body: 'Un lecteur uniquement local ne peut pas confirmer une fiche actuelle du catalogue. Une lecture connectée dépend toujours des sources disponibles.',
          },
          { title: 'Répéter après modification', body: 'Si l’auteur révise le guide, réutilisez la même entrée et vérifiez d’abord la réponse restée sans attribution.' },
        ],
      },
      opinions: {
        eyebrow: 'Commentaires',
        headline: ['Donnez à l’auteur', 'un cas reproductible'],
        rows: [
          {
            title: 'Décrire le résultat',
            body: 'Indiquez la révision du guide, l’assistant et la tâche. Précisez si le résultat a conservé les deux mentions.',
          },
          {
            title: 'Partager un petit exemple',
            body: 'Utilisez des noms fictifs en discussion publique. Gardez l’échange privé d’origine sur votre appareil.',
          },
        ],
      },
      statement: {
        text: 'La seconde réponse cite une application.',
        muted:
          'Son modèle reste inconnu.',
      },
      end: {
        next: 'Essayez la même vérification sur votre propre échange.',
        closing: 'Choisissez une tâche adaptée aux sources.',
      },
    },
    use: {
      head: {
        headline: ['Essayez une compétence', 'sur un seul échange.'],
        lede: 'Commencez par un court exemple partageable. Demandez à l’assistant de vérifier une réponse et de montrer ses conclusions avant tout enregistrement ou publication.',
      },
      steps: {
        eyebrow: 'Examen local',
        headline: ['Remontez de la réponse', 'à sa source'],
        rows: [
          { title: 'Lister les outils', body: 'Utilisez rezics_capabilities pour voir les thèmes des guides et les niveaux d’accès réels de cette session.' },
          { title: 'Ouvrir les instructions', body: 'Demandez rezics_guide avec le thème conversations. Lisez comment le guide traite les branches, le texte privé et les mentions de modèles.' },
          { title: 'Sélectionner un échange', body: 'Choisissez la conversation utile avant de confier le texte à un assistant. Supprimez les détails privés avant d’utiliser un modèle distant.' },
          {
            title: 'Vérifier l’import',
            body: 'Utilisez conversation_import localement. Comparez les interlocuteurs, l’ordre des messages et les avertissements à l’original.',
          },
          {
            title: 'Vérifier l’attribution',
            body: 'Si l’export précise une version et que l’hôte peut se connecter, comparez-la aux sources du fournisseur. Maintenez l’incertitude si plusieurs possibilités conviennent.',
          },
          { title: 'Préparer une note', body: 'Pour une réponse publiée, utilisez l’identifiant public de la conversation, la révision publiée et l’identifiant du message. Demandez un aperçu avant de décider d’enregistrer la note.' },
        ],
      },
      agent: {
        eyebrow: 'Hôte local',
        headline: ['Lisez le guide', 'sans compte'],
        paragraphs: [
          'Un client MCP compatible peut lire le guide comme ressource. Pour une vérification dans le terminal, lancez l’exemple local depuis une copie de travail fiable avec ses dépendances installées.',
          'Utilisez une connexion de compte distincte pour un carnet privé. Le réglage draft de l’hôte autorise les modifications privées. Une contribution publique exige un accès supplémentaire et une autorisation explicite.',
        ],
        link: 'Voir la configuration MCP locale',
      },
      later: {
        eyebrow: 'Après une révision',
        headline: ['Gardez un résultat', 'facile à vérifier'],
        rows: [
          { title: 'Source', body: 'Notez le guide et la version de l’hôte utilisés.' },
          { title: 'Modifications', body: 'Vérifiez si les nouvelles instructions demandent une autre entrée ou une autorisation plus large.' },
          { title: 'Répéter', body: 'Essayez l’exemple initial avant de donner accès à votre travail à une nouvelle version du guide.' },
          { title: 'Critique', body: 'Vérifiez que la citation ouvre précisément la réponse publique. Si elle est indisponible, expliquez la lacune.' },
          {
            title: 'Signaler',
            body: 'Partagez un exemple minimal de tout écart. Omettez les notes privées et les secrets d’accès.',
          },
        ],
      },
      end: {
        next: 'Écrivez un guide que quelqu’un d’autre peut tester.',
        closing: 'Commencez par une lecture locale.',
      },
    },
    publish: {
      head: {
        headline: ['Écrire une compétence', 'pour un groupe de lecture.'],
        lede: 'Un éditeur souhaite vérifier quel assistant a produit chaque réponse d’une transcription partagée. Donnez au groupe un guide à examiner et à essayer avec des noms inventés.',
      },
      import: {
        eyebrow: 'Premier jet',
        headline: ['Partez d’un fichier', 'que le lecteur peut ouvrir.'],
        body: 'Consignez la tâche, l’entrée et la réponse attendue dans SKILL.md. Partagez le dossier vérifié via votre projet. Ces étapes décrivent la rédaction d’un guide pour un hôte compatible.',
        pic: {
          src: 'slit',
          alt: 'Une feuille vert citron fendue au centre laisse passer une bande crème par le haut puis par le bord inférieur. Un coin de papier jaune moutarde apparaît dessous.',
        },
      },
      steps: {
        eyebrow: 'Guide de rédaction',
        headline: ['Donnez à l’assistant', 'un point d’arrêt clair'],
        rows: [
          { title: 'Nommer la tâche', body: 'Utilisez un nom court comme reply-check. Expliquez quand utiliser la compétence et ce qu’elle doit renvoyer.' },
          { title: 'Choisir une petite entrée', body: 'Demandez un seul échange. Incluez assez de la question pour rendre la réponse compréhensible.' },
          { title: 'Expliquer les sources', body: 'Distinguez les applications, les modèles et les identifiants de version. Donnez un exemple où le nom seul ne suffit pas.' },
          { title: 'Lister les outils par usage', body: 'Expliquez ce qui est lisible localement et quand une recherche au catalogue serait utile.' },
          {
            title: 'Fixer une limite',
            body: 'Demandez à l’assistant de montrer ses conclusions. Enregistrer, publier et supprimer du contenu exigent chacun une décision distincte.',
          },
          { title: 'Tester les instructions', body: 'Essayez une réponse qui précise le modèle et une autre qui nomme seulement l’application. Vérifiez que la seconde reste sans attribution.' },
        ],
      },
      limits: {
        eyebrow: 'Avant de partager',
        headline: ['Examiner le dossier'],
        rows: [
          { title: 'Instructions', body: 'Vérifiez qu’un lecteur peut suivre le guide sans voir votre conversation initiale.' },
          { title: 'Exemples', body: 'Utilisez du texte fictif ou des contenus dont le partage vous est autorisé.' },
          { title: 'Références', body: 'Ouvrez les fichiers dont dépend le guide et vérifiez que les sections citées existent toujours.' },
          { title: 'Outils', body: 'Vérifiez que les instructions gèrent un outil indisponible sans demander au lecteur de coller ses secrets d’accès.' },
          { title: 'Version', body: 'Nommez la révision examinée. Ajoutez une brève note si de nouvelles instructions changeraient le résultat.' },
        ],
        after: 'La personne qui reçoit le dossier doit pouvoir examiner la compétence et décider de l’utiliser ou non.',
      },
      statement: {
        text: 'Donnez au lecteur une raison de choisir la compétence.',
        muted:
          'Précisez le résultat attendu.',
        note: 'Comparez deux descriptions du même exemple.',
        rows: [
          {
            title: 'Précise',
            body: 'Vérifier la mention initiale du modèle sur chaque réponse et signaler toute source manquante.',
          },
          { title: 'Trop générale', body: 'Travailler sur des transcriptions de discussions.' },
        ],
      },
      credits: {
        eyebrow: 'Maintenance',
        headline: ['Garder une trace des modifications'],
        rows: [
          { title: 'Auteur', body: 'Nommez l’auteur et la personne qui maintient les fichiers d’exemple.' },
          { title: 'Conditions', body: 'Incluez les conditions qui couvrent le guide et ses exemples.' },
          { title: 'Contributions', body: 'Expliquez où proposer une correction et comment vous la vérifierez.' },
          {
            title: 'Brouillons de l’assistant',
            body: 'Comparez les étapes proposées aux outils réels et à la configuration de l’hôte.',
          },
          { title: 'Révisions', body: 'Gardez une copie des consignes testées pour qu’un autre lecteur puisse reproduire un résultat antérieur.' },
        ],
      },
      end: {
        next: 'Examinez l’API utilisée par un outil connecté.',
        nextLine: 'Vérifier une opération et une version',
        closing: 'Facilitez la répétition de la première vérification.',
      },
    },
  },
} satisfies MiniSite<SkillsStrings>;

export default skills;
