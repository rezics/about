import type { MiniSite } from '../schema';
import type { ApisStrings } from './apis';

export default {
  id: 'apis',
  base: '/apis/',
  name: 'API',
  theme: { kind: 'apis' },
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Vérifier la version d’une API avant la mise à jour',
        description:
          'Découvrez l’effet d’un changement d’authentification sur une application d’horaires, puis suivez une opération réelle dans le Kernel de REZICS.',
      },
    },
    {
      slug: 'directory',
      label: 'Découverte',
      meta: {
        title: 'Trouver une opération d’API',
        description:
          'Consultez le contrat REZICS installé pour subject.get. Vérifiez l’identité utilisée, la version et la documentation de la requête.',
      },
    },
    {
      slug: 'versions',
      label: 'Versions',
      meta: {
        title: 'Comparer les versions d’API et les sources',
        description:
          'Un service fictif d’horaires modifie ses conditions d’accès. Déterminez quelle version un panneau de gare peut encore utiliser.',
      },
    },
    {
      slug: 'specs',
      label: 'Spécifications',
      meta: {
        title: 'Lire les exigences et les mesures d’une API',
        description:
          'Vérifiez la méthode, le chemin, les accès et les réponses d’une opération. Découvrez ce qu’un temps de réponse révèle sur une installation.',
      },
    },
    {
      slug: 'connections',
      label: 'Relations',
      meta: {
        title: 'Suivre une API du client au service',
        description:
          'Suivez une recherche de Subject à travers un guide pour agents, l’hôte MCP local, un client typé et le Kernel.',
      },
    },
    {
      slug: 'community',
      label: 'Communauté',
      meta: {
        title: 'Documenter une intégration d’API',
        description:
          'Discutez d’une version précise, évaluez la documentation et listez les dépendances d’un panneau de gare.',
      },
    },
    {
      slug: 'publishing',
      label: 'Corrections',
      meta: {
        title: 'Justifier la correction d’un exemple d’API',
        description:
          'Identifiez la version concernée et citez la spécification qui justifie la modification. Consignez séparément les observations à l’exécution.',
      },
    },
  ],
  strings: {
    example: 'Exemple · ',
    next: { label: 'À suivre', aria: 'Autres guides des API' },
    closingBody: 'REZICS est en développement. La première version publique privilégie les livres et les romans hébergés. L’API générale pour les partenaires est prévue pour plus tard.',
    pictures: {
      hero: 'Sur un fond blanc chaud, plusieurs feuilles bleu clair se chevauchent. Des rangées de trous réguliers bordent les feuilles, au-dessus d’une feuille bleu foncé.',
      request: 'Cinq feuilles bleu clair sont alignées comme des portiques. Une bande gris bleu foncé passe par les fentes de chaque feuille.',
      versions: 'Six feuilles bleu clair sont disposées en éventail et décalées, des tons clairs aux plus foncés. Les trous ronds de leur bord supérieur sont alignés.',
      specs: 'Trois feuilles épaisses bleu clair se chevauchent. Chacune porte un gaufrage carré et vide dans un coin, au-dessus d’un fond gris bleu foncé.',
      connections: 'Une feuille bleu clair est percée d’une rangée de trous. Des bandes ocre, vert pâle et bleu canard partent du bord et passent chacune par un trou.',
    },
    home: {
      hero: {
        headline: 'Vérifiez la version appelée par votre application.',
        lede: 'Un panneau de gare peut lire les départs sans clé. La version suivante de l’API en exige une. Suivez cette mise à jour fictive, puis découvrez comment examiner l’API de développement de REZICS.',
      },
      pages: {
        eyebrow: 'Guide d’intégration',
        headline: 'Du code aux sources d’une requête',
        rows: {
          directory: 'Trouver une opération dans le contrat installé',
          versions: 'Comparer les versions',
          specs: 'Lire les conditions d’accès',
          connections: 'Suivre une recherche de Subject',
          community: 'Expliquer un résultat à votre équipe',
          publishing: 'Corriger un exemple obsolète',
        },
      },
      directory: {
        eyebrow: 'Kernel de REZICS',
        headline: 'Consulter une opération sans l’exécuter',
        lead: 'Sur une installation configurée, ouvrez l’index OpenAPI de l’utilisateur actuel. Cherchez subject.get et examinez sa définition. Même pour une opération répertoriée, le service vérifie l’accès lors de l’appel.',
        link: 'Trouver une opération de Subject',
      },
      statement: {
        lead: 'La gare peut encore utiliser la version deux.',
        rest: 'La version trois exige une clé dont le panneau ne dispose pas.',
      },
      parts: {
        eyebrow: 'Examen des versions',
        headline: 'Points à vérifier avant de changer de version',
        lead: 'Dans notre exemple d’horaires, l’équipe de la gare doit déterminer si un panneau existant peut continuer à lire les départs. Une petite modification de la documentation du fournisseur touche tout le projet.',
        notes: {
          identity: 'Vérifiez que la nouvelle documentation concerne le même fournisseur et le même service d’horaires.',
          editions: 'Gardez côte à côte l’appel v2 existant et l’appel v3 envisagé. Notez la version utilisée aujourd’hui par le panneau.',
          specs: 'Comparez les modes d’authentification pour l’opération de lecture des départs. La nouvelle version exige une clé d’API.',
          credits: 'L’autorité organisatrice des transports publie la spécification. Une autre équipe assure la maintenance du logiciel d’affichage.',
          ratings: 'Une note sur la qualité de la documentation ne permet pas de savoir si l’ancien client fonctionne.',
          discussion: 'Précisez la version exacte lorsque vous demandez à d’autres gares comment elles ont fait la transition.',
          follow: 'Avant de rester en v2, cherchez une date de retrait dans les avis du fournisseur.',
          lists: 'Regroupez le panneau, la bibliothèque cliente et la version de l’API pour que la prochaine personne chargée de la maintenance puisse refaire la vérification.',
        },
      },
      connections: {
        eyebrow: 'Relations',
        headline: 'Suivre une requête réelle',
        lead: 'Un assistant peut choisir un outil à l’aide d’un guide. L’hôte REZICS local propose l’outil, un client envoie la requête et le Kernel décide de ce que le lecteur peut voir.',
        link: 'Suivre la recherche',
      },
      closing: 'Limitez l’intégration aux besoins de votre projet.',
    },
    directory: {
      hero: {
        headline: 'Consultez une seule opération.',
        lede: 'Vous avez l’identifiant REZICS d’une édition et cherchez sa fiche au catalogue. Commencez par le contrat de votre installation. Il peut différer d’un exemple du dépôt.',
      },
      facets: {
        eyebrow: 'Découverte',
        headline: 'Trouver subject.get',
        lead: 'Ces lectures utilisent l’origine du Kernel fournie par le responsable de l’installation. La première version publique ne prévoit pas d’API générale pour les partenaires.',
        rows: [
          { title: 'Partir de l’utilisateur', body: 'Gardez la même identité pour la découverte et la lecture. Un collègue peut avoir d’autres droits.' },
          { title: 'Lire l’index', body: 'GET /v1/openapi.json?view=index liste les opérations visibles sur cette installation pour cet utilisateur.' },
          { title: 'Choisir l’identifiant', body: 'Cherchez subject.get. Vérifiez le chemin et la méthode associés à l’identifiant de l’opération.' },
          { title: 'Demander la définition', body: 'GET /v1/openapi.json?operationId=subject.get limite le contrat à cette opération.' },
          { title: 'Vérifier l’action', body: 'La lecture d’un Subject indique subject:read. Le service vérifie aussi l’accès à la cible.' },
          { title: 'Identifier l’entrée', body: 'GET /v1/subjects/{id} attend l’UUID d’un Subject. Remplacez le paramètre entre accolades, accolades comprises, par l’identifiant de l’édition choisie.' },
          { title: 'Examiner les réponses', body: 'Vérifiez la structure en cas de succès et les erreurs possibles. Votre application doit gérer l’indisponibilité d’une édition.' },
          { title: 'Noter le contexte', body: 'Joignez la version de l’installation et la date à vos conclusions. Excluez les secrets d’accès et les données privées des notes partagées.' },
        ],
      },
      complete: {
        lead: 'Une liste de chemins vide laisse deux possibilités.',
        rest: 'L’opération peut être inconnue ou inaccessible à cet utilisateur.',
        note: 'Vérifiez l’orthographe et la révision installée. Évitez de choisir une opération sans rapport simplement parce que son nom ressemble à celui recherché.',
      },
      identity: {
        eyebrow: 'Outils pour agents',
        headline: 'Demander à un assistant de vérifier la même définition',
        lead: 'Avec un hôte REZICS connecté, commencez par lister les outils disponibles. Les étapes suivantes se limitent à lire le contrat.',
        rows: [
          { title: 'rezics_capabilities', body: 'Cherchez les outils de découverte d’API de cette session. Un guide peut décrire des outils désactivés par l’hôte.' },
          { title: 'rezics_operations', body: 'Cherchez les mots subject et get avec la méthode GET. Utilisez le décalage suivant s’il reste des résultats.' },
          { title: 'rezics_operation', body: 'Fournissez l’identifiant exact de l’opération. Examinez l’action, la visibilité, les codes de réponse et les sections disponibles.' },
          { title: 'section', body: 'Demandez la section responses pour plus de détails. Utilisez les clés reçues pour cibler une partie d’un résultat volumineux.' },
        ],
      },
      views: {
        eyebrow: 'Décision',
        headline: 'Regrouper les quatre réponses',
        lead: 'Avant de lire l’édition, consignez les informations du contrat. Utilisez le client configuré uniquement si les quatre éléments concordent.',
        tiles: [
          { name: 'Opération', line: 'subject.get' },
          { name: 'Méthode', line: 'GET' },
          { name: 'Chemin', line: '/v1/subjects/{id}' },
          { name: 'Action', line: 'subject:read' },
        ],
        caption: 'Champs du contrat de développement de REZICS. L’installation actuelle détermine ce qui est disponible.',
      },
      closing: 'Choisissez un client après avoir vérifié le contrat.',
    },
    versions: {
      hero: {
        headline: 'Une mise à jour des horaires change les droits de lecture.',
        lede: 'Notre gare fictive affiche les départs grâce à la version deux d’une API d’horaires. L’équipe envisage une nouvelle version dont les conditions d’accès diffèrent.',
      },
      closed: {
        lead: 'L’ancien panneau renseigne encore les voyageurs.',
        rest: 'La mise à jour demande de prévoir comment remplir la nouvelle condition.',
      },
      sequence: {
        eyebrow: 'Historique des versions',
        headline: 'Quatre versions du même service d’horaires',
        lead: 'Lisez les avis du fournisseur en parallèle des notes de version. Le panneau effectue des requêtes anonymes. Une seule version disponible les accepte encore ici.',
        tiles: [
          { name: 'v1', rel: 'Retirée', line: 'La lecture anonyme a pris fin le 18 juin.' },
          { name: 'v2', rel: 'Disponible', line: 'Les notes du 12 août autorisent la lecture anonyme.' },
          { name: 'v3', rel: 'Disponible', line: 'La spécification du 1er octobre exige une clé.' },
          { name: 'v4', rel: 'Annoncée', line: 'Un avis du 19 octobre propose la même règle.' },
        ],
        caption: 'Le service, les versions, les dates et les règles d’accès sont fictifs.',
      },
      events: {
        eyebrow: 'Sources',
        headline: 'Associer chaque date au bon événement',
        lead: 'L’équipe découvre une annonce pour la v4 et se demande si la v2 a fermé. Cherchez séparément des sources pour chaque événement.',
        rows: [
          { title: 'Annonce', body: 'Un avis décrit les changements proposés pour la v4.' },
          { title: 'Calendrier', body: 'Une date prévisionnelle indique à l’équipe quand refaire le point. Elle ne confirme pas la sortie de la version.' },
          { title: 'Disponibilité', body: 'Un avis de mise en service de la v3 indique que les clients qui remplissent la nouvelle condition peuvent utiliser l’opération.' },
          { title: 'Report', body: 'Si le fournisseur reporte la v4, conservez les deux avis pour que l’équipe de maintenance puisse retracer le changement.' },
          { title: 'Retrait', body: 'L’avis relatif à la v1 annonce explicitement l’arrêt du service. Cherchez un avis équivalent avant de conclure de même pour la v2.' },
        ],
      },
      follow: {
        eyebrow: 'Décision',
        headline: 'Préparer la suite pour la gare',
        lead: 'Le panneau peut rester en v2 pendant que l’équipe examine les autres options. Dans cet exemple, le fournisseur n’a donné aucune date de fin pour cette version.',
        rows: [
          { title: 'Vérifier les champs requis', body: 'Vérifiez que le nouveau service fournit toujours le numéro de voie et l’heure de départ prévue.' },
          { title: 'Lire les conditions du fournisseur', body: 'Vérifiez quels clients le fournisseur accepte et à quels usages les données sont destinées.' },
          { title: 'Examiner la bibliothèque cliente', body: 'Cherchez une version compatible avec la version envisagée de l’API. Notez les deux numéros de version.' },
          { title: 'Essayer le parcours complet', body: 'Vérifiez la réponse, puis le panneau. Même si la requête aboutit, un départ peut s’afficher sur la mauvaise voie.' },
        ],
        footnote: 'Gardez la date du test avec votre décision. Relisez les avis du fournisseur avant de changer de version.',
      },
      closing: 'Retrouvez la version utilisée par votre client.',
    },
    specs: {
      hero: {
        headline: 'Vérifiez les conditions d’un appel précis.',
        lede: 'Dans une API d’horaires, consulter les départs du jour et modifier les horaires peuvent exiger des droits différents. Vérifiez l’opération et la version exactes avant de comparer les comptes rendus.',
      },
      facts: {
        eyebrow: 'Spécification',
        headline: 'Lire attentivement le document du fournisseur',
        lead: 'Dans cet exemple fictif, la lecture des départs, anonyme en v2, exige une clé d’API en v3.',
        rows: [
          { title: 'Opération', body: 'Confirmez la méthode et le chemin. Une recherche d’arrêt réussie ne dit pas grand-chose sur la capacité du panneau à lire les départs.' },
          { title: 'Accès', body: 'Vérifiez la condition pour cette opération et cette version. Évitez de généraliser à partir du site public du service.' },
          { title: 'Réponse', body: 'Trouvez le champ du numéro de voie et la règle en cas de valeur absente. Décidez de ce que le panneau doit afficher si la voie est inconnue.' },
          { title: 'Source', body: 'Pour chaque affirmation, indiquez la version, la date de publication et la section du document. Un test ultérieur décrit uniquement la configuration essayée.' },
        ],
      },
      measure: {
        lead: 'Le fournisseur décrit le résultat attendu.',
        rest: 'Une mesure consigne le résultat obtenu.',
      },
      fields: {
        eyebrow: 'Mesures',
        headline: 'Rendre un temps de réponse exploitable',
        lead: 'Supposons qu’une gare annonce une durée médiane de 180 millisecondes. Pour la comparer à celle d’une autre gare, retrouvez d’abord la méthode.',
        rows: [
          { title: 'Indicateur', body: 'Durée entre l’envoi de la requête et la réception de la réponse complète.' },
          { title: 'Méthode', body: 'La gare a pris la médiane de 21 requêtes réussies et signalé les échecs séparément.' },
          { title: 'Conditions', body: 'Le test portait sur une gare, sa connexion filaire et la même requête v2 avec un cache déjà alimenté.' },
          { title: 'Unité', body: 'Utilisez partout les millisecondes. Convertissez les résultats exprimés en secondes avant de comparer les valeurs.' },
          { title: 'Date', body: 'Notez la date et la plage horaire. La charge du fournisseur peut varier pendant le service du matin.' },
        ],
        footnote: 'Ces chiffres illustrent la méthode. Ils ne mesurent aucun service réel ni les performances de REZICS.',
      },
      absent: {
        eyebrow: 'Données absentes',
        headline: 'Signaler les valeurs inconnues',
        lead: 'Un numéro de voie absent laisse le voyageur sans réponse. Zéro peut désigner une vraie voie dans une autre gare. Vérifiez comment le fournisseur représente chaque cas avant de choisir une valeur de remplacement.',
      },
      closing: 'Lisez le contrat exact avant d’écrire un client.',
    },
    connections: {
      hero: {
        headline: 'Suivez une recherche à travers quatre outils.',
        lede: 'Un lecteur demande à quelle édition un traducteur a participé. Le guide, l’hôte, le client et le service jouent chacun un rôle dans la réponse.',
      },
      relations: {
        eyebrow: 'Exemple REZICS',
        headline: 'De l’assistant au Catalogue',
        lead: 'Prenez une installation de développement connectée où la lecture des Subjects est activée. Partez d’un lien public vers une édition.',
        rows: [
          { title: 'Compétence', body: 'Le guide Subjects explique comment distinguer une œuvre d’une édition et vérifier une attribution à l’aide d’une source.' },
          {
            title: 'Hôte MCP',
            body: 'L’hôte local peut proposer subject_inspect pour cette session. Cet outil accepte l’identifiant exact du Subject et peut limiter la lecture à une propriété.',
          },
          {
            title: 'Client typé',
            body: 'L’hôte utilise le client Kernel configuré pour envoyer la requête. Une mise à jour du client peut modifier les champs reçus par l’assistant.',
          },
          { title: 'Kernel', body: 'Le service vérifie l’accès avant de renvoyer la fiche. L’assistant doit identifier l’édition et citer la mention qui justifie sa réponse.' },
        ],
      },
      both: {
        lead: 'Un outil peut renvoyer un titre',
        rest: 'alors que l’attribution reste à confirmer.',
      },
      provider: {
        eyebrow: 'Attribution',
        headline: 'Signaler la lacune au bon endroit',
        lead: 'Si l’opération manque, vérifiez les thèmes de l’hôte et le contrat de l’installation. Si la fiche omet une attribution, cherchez une source de l’éditeur avant de la proposer.',
        more: 'Distinguez la version de l’outil de la révision de l’édition. Une mise à jour logicielle et une correction éditoriale peuvent intervenir à des dates différentes.',
      },
      neighbours: {
        eyebrow: 'Étapes suivantes',
        headline: 'Examiner chaque partie de la requête',
        lines: {
          mcp: 'Vérifier les outils de la session',
          skills: 'Lire le guide Subjects',
          software: 'Comparer les versions du client',
        },
        developers: { name: 'Développeurs', line: 'Consulter l’opération du Kernel' },
      },
      closing: 'Commencez par une lecture utile à votre projet.',
    },
    community: {
      hero: {
        headline: 'Rendez votre compte rendu d’intégration utile.',
        lede: 'Une équipe peut trouver le guide des horaires v3 clair tandis qu’une autre peine à mettre à jour un panneau de gare. Lisez la question à laquelle répond chaque avis.',
      },
      rating: {
        eyebrow: 'Exemple d’avis',
        headline: 'Évaluer un guide selon son objectif',
        lead: 'Imaginez qu’une équipe note la clarté d’une spécification fictive d’horaires. Donnez assez de contexte pour que l’équipe suivante puisse juger si cette expérience la concerne.',
        rows: [
          { title: 'Question', body: 'Une personne qui reprend la maintenance peut-elle trouver les conditions de lecture des départs ?' },
          { title: 'Échelle', body: 'Définissez les extrêmes de l’échelle avant de poser la question. Un pourrait indiquer une condition absente et cinq un exemple qui l’explique en détail.' },
          { title: 'Version', body: 'Précisez la révision du guide v3. Un nouvel exemple dans une révision ultérieure pourrait changer la réponse.' },
          { title: 'Groupe', body: 'Les besoins de l’équipe de maintenance de la gare diffèrent de ceux de l’équipe qui publie la spécification.' },
          { title: 'Nombre', body: 'Trois collègues ayant suivi l’exemple ensemble offrent un point de vue plus restreint que plusieurs équipes indépendantes.' },
        ],
      },
      discussion: {
        lead: 'Décrivez le problème là où vous l’avez observé.',
        rest: 'Reliez le correctif à la version qui a résolu le problème.',
      },
      lists: {
        eyebrow: 'Liste du projet',
        headline: 'Donner un point de départ à la relève',
        lead: 'Ce projet type recense les composants d’un panneau de gare et l’assistant utilisé pour vérifier sa documentation. Chaque entrée précise son rôle.',
        tiles: [
          { kind: 'apis', rel: 'API', name: 'Départs v2', line: 'Horaires et numéros de voie' },
          { kind: 'apis', rel: 'API', name: 'Recherche d’arrêts', line: 'Noms et identifiants des gares' },
          { kind: 'software', rel: 'Logiciel', name: 'Client du panneau', line: 'Transforme chaque réponse en ligne' },
          { kind: 'mcp', rel: 'MCP', name: 'Lecteur de guide', line: 'Lit la spécification choisie' },
          { kind: 'skills', rel: 'Compétence', name: 'Vérification des versions', line: 'Compare deux versions' },
        ],
        caption: 'Projet de gare fictif. Aucun service réel n’est connecté.',
      },
      zone: {
        eyebrow: 'Communauté et Zone',
        headline: 'Séparer la discussion du guide',
        lead: 'Un Realm peut accueillir le débat sur la mise à jour. Une Zone peut présenter un petit guide de lecture une fois l’équipe d’accord. La première version publique vise les pages de Zone rédigées par leurs auteurs.',
        link: 'Explorer les Zones',
      },
      closing: 'Donnez assez de détails pour qu’un autre lecteur puisse vérifier.',
    },
    publishing: {
      hero: {
        headline: 'Corrigez une affirmation sur une version précise.',
        lede: 'Un exemple de guide d’intégration affirme que toute gare peut lire les départs anonymement. La phrase décrit bien la v2. Elle induit en erreur les lecteurs de la v3.',
      },
      path: {
        eyebrow: 'Correction',
        headline: 'Délimiter l’affirmation avant de la reformuler',
        rows: [
          { title: 'Trouver le document concerné', body: 'Notez la version exacte du guide et le paragraphe consacré aux départs.' },
          { title: 'Identifier le service', body: 'Comparez le fournisseur, l’opération et la version de l’API avec l’exemple du guide.' },
          { title: 'Trouver une source', body: 'Utilisez la spécification v3 du fournisseur et notez la section qui décrit l’accès.' },
          { title: 'Limiter la modification au nécessaire', body: 'Expliquez que la v2 autorise une lecture anonyme et que la v3 exige une clé. Conservez l’ancien exemple sous la bonne version.' },
          { title: 'Préciser l’incertitude', body: 'L’équipe n’a pas encore d’avis de sortie pour la v4. Distinguez toute condition envisagée des consignes actuelles.' },
          { title: 'Vérifier le résultat', body: 'Relisez le paragraphe corrigé et consultez sa source. Reprenez-le du point de vue de quelqu’un qui débute la maintenance.' },
        ],
      },
      proposal: {
        eyebrow: 'Révision assistée',
        headline: 'Poser une question précise à un assistant',
        lead: 'Demandez d’abord un brouillon. Dans REZICS, proposer une modification au catalogue suppose un Subject disponible, une propriété adaptée et le droit de contribuer. Cet exemple concerne un guide fictif.',
        rows: [
          { title: 'Cible', body: 'Nommez le document exact et sa révision.' },
          { title: 'Changement', body: 'Demandez une phrase corrigée sur l’opération de lecture des départs.' },
          { title: 'Preuves', body: 'Demandez un renvoi à la section précise de la version concernée du guide du fournisseur.' },
          { title: 'Méthode', body: 'Demandez à l’assistant de comparer les deux versions et de préciser laquelle décrivait le texte initial.' },
          { title: 'Incertitude', body: 'En cas de doute sur la version, laissez la question ouverte et demandez une autre source.' },
          { title: 'Approbation', body: 'Relisez le texte définitif et vérifiez sa destination avant d’autoriser toute contribution publique.' },
        ],
      },
      paid: {
        lead: 'Un test réussi peut étayer une observation.',
        rest: 'Les conditions publiées exigent leur propre source.',
      },
      provider: {
        eyebrow: 'Suivi',
        headline: 'Quand le fournisseur révise son guide',
        lead: 'Notez la date de la révision. Une précision ultérieure peut expliquer un ancien résultat sans changer ce que disait le document initial.',
        more: 'Conservez l’ancienne référence avec le compte rendu initial et ajoutez la nouvelle à côté de la correction. Vérifiez qu’elles concernent la même opération.',
      },
      closing: 'Utilisez une source que les lecteurs pourront consulter à nouveau.',
    },
  },
} satisfies MiniSite<ApisStrings>;
