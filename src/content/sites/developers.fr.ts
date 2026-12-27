import type { MiniSite } from '../schema';
import { site as shared } from '../site';
import type { DevelopersStrings } from './developers';

const lines = (...l: string[]) => l.join('\n');

const edition = '01a17a3b-0884-721b-91ef-d7ffd7bb58e4';
const saveLink = (language: string, label: string) => lines(
  `<a href="https://rezics.com/${language}/subjects/${edition}?slot=save"`,
  `   lang="${language}" target="_blank" rel="noopener noreferrer">`,
  `  ${label}`,
  '</a>',
);

const strings: DevelopersStrings = {
  common: {
    nextSite: 'Site suivant',
    more: { label: 'Développeurs', headline: 'Choisir une autre intégration' },
    closing: {
      title: 'Partez de la décision du lecteur.',
      body: 'Vérifiez les champs exacts, les autorisations et le périmètre de la version avant de connecter vos outils.',
    },
  },
  alts: {
    hero: 'Sur un fond blanc chaud, trois bandes de papier arrivent du haut, de la droite et du bas, leurs extrémités glissées sous une même feuille carrée bleu gris foncé.',
    mcp: 'Une feuille bleu gris foncé percée d’une rangée de trous est traversée par une bande bleu clair qui passe alternativement dessus et dessous.',
    apps: 'Quatre feuilles carrées de tailles décroissantes sont empilées. La plus grande est bleu gris foncé, la plus petite, au sommet, bleu clair.',
    wiki: 'Une pile épaisse de feuilles crème et bleu clair est soigneusement alignée, à côté de trois bandes étroites bleu gris foncé.',
    zones: 'Une feuille bleu gris foncé est pliée en petit cadre vertical avec une fenêtre, devant une feuille bleu clair.',
  },

  landing: {
    hero: {
      headline: 'Un lien pour chaque édition.',
      lede: 'Aidez le lecteur à enregistrer l’édition affichée. Il confirme dans REZICS et la boutique ne reçoit aucun rappel. Cette intégration est en développement.',
    },
    ways: {
      label: 'Comparer les liens',
      headline: 'Même édition, langues différentes',
      lead: 'Supposons que vous vendiez le livre de poche français à des lecteurs de deux langues. Dans le guide de développement, choisissez Créer un lien Enregistrer dans REZICS. Comparez la langue, l’éditeur et l’ISBN à votre exemplaire.',
      person: { label: 'Langue du lien', body: 'Changez de langue pour comparer le HTML. Remplacez l’identifiant d’exemple par l’identifiant de Subject vérifié du générateur.' },
      calls: [
        {
          label: 'Anglais',
          sample: { language: 'html', code: saveLink('en', 'Save to REZICS') },
        },
        {
          label: 'Français',
          sample: {
            language: 'html',
            code: saveLink('fr', 'Enregistrer dans REZICS'),
          },
          caption: 'La langue de destination change. Le livre reste en français.',
        },
      ],
      shared: {
        label: 'Exemple d’identifiant d’édition',
        sample: { language: 'text', code: edition },
      },
    },
    pages: {
      label: 'Intégrations',
      headline: 'Choisir le niveau d’accès nécessaire',
      lead: 'Un lien d’enregistrement ne demande aucune inscription. La connexion, les outils pour agents et l’API de développement ont chacun leurs exigences. La première version publique ne prévoit pas d’API générale pour les partenaires.',
      lines: {
        api: 'Lire une édition avec le client typé',
        'mcp-server': 'Connecter un assistant à un hôte local',
        apps: 'Demander le partage d’un statut de lecture',
        'wiki-toolkit': 'Proposer une attribution avec une source',
        zones: 'Publier un guide pour un club de lecture',
        'open-source': 'Exécuter les exemples locaux',
      },
    },
    statement: {
      text: 'Un clic indique que quelqu’un a suivi un lien.',
      sub: 'Le lien ne dit jamais à la boutique si le lecteur a enregistré le livre.',
    },
    rules: {
      label: 'Vérification du lien',
      headline: 'Avant d’ajouter le bouton',
      rows: [
        { title: 'Vérifier l’édition exacte', code: 'subjectId', body: 'Cherchez un titre ou collez l’adresse publique d’un Subject. Utilisez l’UUID de l’édition correspondante. Deux traductions peuvent avoir la même couverture.' },
        { title: 'Choisir l’interface', code: '/en/ · /fr/', body: 'Réglez la langue du lecteur. Prévisualisez le résultat et vérifiez qu’il désigne toujours la même édition.' },
        { title: 'Ouvrir la vérification', code: '?slot=save', body: 'Utilisez un lien ordinaire qui ouvre directement la page. Le lecteur peut se connecter, choisir un statut et sa visibilité, puis confirmer ou partir.' },
        { title: 'Préserver la confidentialité du choix', code: 'rel="noopener noreferrer"', body: 'L’enregistrement n’envoie aucun rappel à la boutique. Si un groupe de lecture a besoin du statut d’un membre, demandez-le séparément via un client enregistré.' },
      ],
    },
    hubs: {
      label: 'Outils pour agents',
      headline: 'Remonter à la source d’un outil',
      lead: 'Retrouvez le guide qui suggère une action, l’hôte qui propose l’outil et l’API qui vérifie l’accès. Chacun peut évoluer indépendamment.',
      items: [
        { kind: 'mcp', line: 'Examiner les outils d’un hôte' },
        { kind: 'skills', line: 'Lire les consignes d’une tâche' },
        { kind: 'apis', line: 'Vérifier une opération précise' },
      ],
    },
  },

  api: {
    hero: {
      headline: 'Consultez l’édition derrière un lien.',
      lede: 'Partez de l’identifiant de Subject d’une édition. Le client typé peut lire cette fiche sur une installation REZICS. Ces contrats de développement décrivent le Kernel, le service qui fait fonctionner le site. L’API générale pour les partenaires est prévue pour plus tard.',
    },
    anatomy: {
      label: 'Découverte',
      headline: 'Consulter d’abord l’opération',
      request: {
        language: 'http',
        code: lines('GET /v1/openapi.json?view=index', 'GET /v1/openapi.json?operationId=subject.get'),
      },
      caption: 'Deux requêtes distinctes vers l’origine du Kernel configurée pour votre installation. Gardez la même identité pour les deux.',
      rows: [
        { code: 'view=index', title: 'Trouver l’opération', body: 'Cherchez dans l’index l’opération qui lit un seul Subject. La version installée et l’utilisateur actuel déterminent ce qui apparaît.' },
        { code: 'operationId=subject.get', title: 'Lire le contrat', body: 'Vérifiez les paramètres et les réponses. Une liste de chemins vide indique une opération inconnue ou inaccessible à cet utilisateur.' },
        { code: 'subject:read', title: 'Vérifier l’accès', body: 'Une opération de l’index peut encore refuser une requête particulière. Vérifiez la cible sous la même identité.' },
        { code: 'GET /v1/subjects/{id}', title: 'Utiliser l’identifiant de l’édition', body: 'Remplacez le paramètre par l’UUID public vérifié. Un livre et son édition de poche ont des identifiants distincts.' },
        { code: 'application/problem+json', title: 'Lire le code d’erreur', body: 'Choisissez la réponse selon le code du problème. Un message traduit peut changer sans que le code change.' },
      ],
    },
    replay: {
      label: 'Vue de l’agent',
      headline: 'Examiner le même contrat avec un assistant',
      lead: 'Un hôte connecté peut proposer deux outils de découverte. Utilisez rezics_operations pour chercher, puis rezics_operation pour consulter l’identifiant exact ou une section. Ces entrées lisent la documentation sans exécuter l’opération.',
      responses: [
        {
          label: 'Rechercher',
          sample: { language: 'json', code: lines('{', '  "query": "subject get",', '  "method": "GET"', '}') },
        },
        {
          label: 'Examiner',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get"', '}') },
        },
        {
          label: 'Vérifier les réponses',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get",', '  "section": ["responses"]', '}') },
        },
      ],
    },
    sdk: {
      label: 'TypeScript',
      headline: 'Lire un seul Subject',
      lead: 'Le dépôt inclut @rezics/client. Depuis votre application, passez l’origine du Kernel et l’UUID choisi à cette fonction. Comparez le Subject reçu à l’édition choisie par le lecteur.',
      sample: {
        language: 'ts',
        code: lines('import {', '  createKernelClient, decodeKernelFailure,', "} from '@rezics/client';", '', 'async function readEdition(origin: string, id: string) {', '  const client = createKernelClient(origin);', '  const result = await client.subjects({ id }).get();', '  if (result.error) throw decodeKernelFailure(result);', '  return result.data.subject;', '}'),
      },
      caption: 'Adapté de l’exemple de client de l’espace de travail. Le code appelant traite l’échec décodé.',
      openapi: 'Le client généré et les documents OpenAPI décrivent les mêmes opérations montées. Consultez le contrat de votre installation si les deux versions diffèrent.',
      code: { path: 'packages/client/README.md' },
    },
    reads: {
      label: 'Reprise',
      headline: 'Choisir la suite selon le résultat',
      rows: [
        { code: 'problem', body: 'Une erreur vérifiée inclut un code et un identifiant de requête. Excluez les détails privés des messages aux utilisateurs.' },
        { code: 'http · malformed · transport', body: 'Une réponse peut arriver sous un autre format, échouer à la validation ou ne jamais arriver. Signalez un résultat indisponible sans inventer de raison.' },
        { code: 'effect_status', body: 'Pour une écriture marquée applied, relisez l’état. Si la réception reste incertaine, conservez l’entrée et la clé initiales pendant la vérification.' },
        { code: 'Retry-After', body: 'Respectez le délai avant de réessayer. Si la révision est périmée, lisez la dernière version et réexaminez la modification.' },
      ],
    },
  },

  mcp: {
    hero: {
      headline: 'Donnez un guide local à un assistant.',
      lede: 'Lancez l’hôte Model Context Protocol de REZICS depuis une copie de travail fiable. Il peut expliquer comment identifier une édition avant toute connexion à un service ou à un compte.',
    },
    adapter: {
      label: 'Outils locaux',
      headline: 'Commencer par une question sur un livre',
      body: [
        'Demandez à l’assistant de trouver le guide qui associe deux traductions aux bonnes éditions. Hors connexion, il peut expliquer les vérifications et lister les champs nécessaires.',
        'Pour chercher un livre réel, l’hôte a besoin d’une origine de Kernel et des outils adaptés. Laissez le choix en suspens si les sources disponibles ne distinguent pas les éditions.',
      ],
    },
    connect: {
      label: 'Configuration',
      headline: 'Connecter un client compatible',
      rows: [
        { title: 'Vérifier l’espace de travail', code: 'bun examples/agents/cli.ts tools', body: 'Depuis la racine du dépôt, une fois les dépendances Bun installées, examinez les outils activés et les schémas d’entrée.' },
        { title: 'Définir le dossier de travail', code: 'bun examples/agents/cli.ts mcp', body: 'Utilisez la racine de la copie de travail. Réglez la commande du client sur bun et les arguments sur ["examples/agents/cli.ts","mcp"]. L’hôte communique par l’entrée et la sortie standard.' },
        { title: 'Examiner la session', code: 'tools/list', body: 'Demandez au client de lister les outils disponibles. Appelez rezics_capabilities avec un objet vide pour obtenir leurs niveaux d’accès et la liste des guides.' },
        { title: 'Lire les consignes', code: 'resources/read', body: 'Choisissez une URI renvoyée par resources/list. Un client limité aux appels d’outils peut utiliser rezics_guide avec le même thème.' },
      ],
    },
    same: {
      label: 'Consultation du contrat',
      headline: 'Comparer un outil connecté à l’API',
      calls: [
        { label: 'Requête du Kernel', sample: { language: 'http', code: 'GET /v1/openapi.json?operationId=subject.get' } },
        {
          label: 'Appel d’outil MCP',
          sample: {
            language: 'json',
            code: lines('{', '  "name": "rezics_operation",', '  "arguments": {', '    "operationId": "subject.get"', '  }', '}'),
          },
          caption: 'Utilisez ces paramètres pour tools/call sur un hôte où la découverte d’API est activée.',
        },
      ],
      shared: {
        label: 'Champs à comparer',
        sample: { language: 'text', code: lines('subject.get', 'GET /v1/subjects/{id}', 'subject:read') },
      },
      caption: 'Cet exemple lit la définition. Pour examiner une édition réelle, utilisez subject_inspect avec son identifiant de Subject vérifié sur un hôte qui propose cet outil.',
    },
    tools: {
      label: 'Référence des outils',
      headline: 'De la transcription à la note avec sources',
      lead: 'Chaque ligne présente le niveau d’accès d’un outil et certains champs d’entrée. Consultez les outils de la session pour le schéma complet. Un hôte peut proposer seulement une partie de ces outils.',
      scopes: 'Niveau d’accès',
      groups: [
        {
          name: 'Identifier un Subject',
          tools: [
            { title: 'Lister les guides et niveaux d’accès disponibles ici.', code: { tool: 'rezics_capabilities', op: 'local', scopes: ['{}'] } },
            { title: 'Trouver un livre par titre et langue.', code: { tool: 'subject_search', op: 'read', scopes: ['text', 'language'] } },
            { title: 'Chercher un champ sur un type précis.', code: { tool: 'subject_describe', op: 'read', scopes: ['typeId', 'propertyId'] } },
            { title: 'Lire les sources actuelles d’une édition.', code: { tool: 'subject_inspect', op: 'read', scopes: ['subjectId'] } },
            { title: 'Vérifier la décision sur une proposition antérieure à l’aide du reçu enregistré.', code: { tool: 'subject_proposal_status', op: 'read', scopes: ['candidate'] } },
          ],
        },
        {
          name: 'Examiner une conversation',
          tools: [
            { title: 'Ne garder que les messages choisis dans un import local.', code: { tool: 'conversation_project', op: 'local', scopes: ['conversation', 'selection'] } },
            { title: 'Enregistrer une copie locale au format choisi.', code: { tool: 'conversation_export', op: 'local', scopes: ['conversation', 'format'] } },
            { title: 'Vérifier un export et examiner les avertissements sur cet appareil.', code: { tool: 'conversation_import', op: 'local', scopes: ['source'] } },
            { title: 'Lire une version publique pour la citer.', code: { tool: 'conversation_get', op: 'read', scopes: ['id', 'revisionId'] } },
            { title: 'Vérifier la sélection exacte d’un brouillon privé.', code: { tool: 'conversation_preview', op: 'private', scopes: ['id', 'expectedRevisionId', 'selection'] } },
            { title: 'Publier la sélection vérifiée uniquement avec l’autorisation de l’auteur.', code: { tool: 'conversation_publish', op: 'publish', scopes: ['id', 'selection', 'previewSha256', 'permissionConfirmed', 'key'] } },
            { title: 'Rouvrir un brouillon privé pour vérification.', code: { tool: 'conversation_draft', op: 'private', scopes: ['id'] } },
            { title: 'Enregistrer la conversation vérifiée en privé.', code: { tool: 'conversation_create', op: 'draft', scopes: ['conversation', 'key'] } },
          ],
        },
        {
          name: 'Écrire une note',
          tools: [
            { title: 'Afficher le texte et les citations localement.', code: { tool: 'knowledge_prepare', op: 'local', scopes: ['content'] } },
            { title: 'Lister les carnets privés d’un Subject.', code: { tool: 'knowledge_notebooks', op: 'private', scopes: ['subjectId'] } },
            { title: 'Enregistrer un brouillon dans le carnet choisi.', code: { tool: 'knowledge_create', op: 'draft', scopes: ['notebookId'] } },
            { title: 'Relire séparément la révision publique si l’auteur la publie.', code: { tool: 'knowledge_get', op: 'read', scopes: ['documentId'] } },
          ],
        },
      ],
    },
    limits: {
      label: 'Autorisations',
      headline: 'Choisir l’accès pour cette session',
      rows: [
        { title: 'Local', body: 'Le guide et les outils d’import fonctionnent sans origine. Un modèle distant peut toujours voir les instructions et les résultats d’outils que vous lui transmettez.' },
        { title: 'Connecté', body: 'REZICS_ORIGIN sélectionne le Kernel. Les lectures privées exigent aussi le compte et son jeton dans l’hôte de confiance. Excluez les secrets d’accès des messages et des arguments des outils.' },
        { title: 'Modifications', body: 'REZICS_AGENT_ACCESS vaut read par défaut. Utilisez draft pour les modifications privées ou publish pour les travaux publics approuvés. Le service vérifie chaque action.' },
      ],
    },
  },

  apps: {
    hero: {
      headline: 'Posez une question sur un seul livre.',
      lede: 'Un groupe de lecture veut savoir qui a terminé l’édition du mois. Les membres peuvent se connecter avec REZICS et décider séparément de partager leur statut.',
    },
    layers: {
      label: 'Choix du lecteur',
      headline: 'Accepter les deux choix',
      body: ['Un membre partage un instantané. Un autre se connecte sans remplir les champs facultatifs. Les deux doivent accéder à la discussion. Aucun de ces choix ne donne au groupe accès à la bibliothèque du membre.'],
    },
    each: {
      label: 'Enregistrement',
      headline: 'Tester un client avec le bon éditeur',
      rows: [
        { title: 'Choisir l’éditeur', body: 'Ouvrez Console de développement dans Compte. Choisissez Applications personnelles ou Gérer les applications de l’organisation. L’enregistrement reste lié à l’éditeur initial.' },
        { title: 'Ajouter le client', body: 'Dans Nouvelle application, sélectionnez la plateforme, enregistrez l’adresse de retour exacte et activez uniquement les champs facultatifs nécessaires. Ajoutez un autre client pour des droits différents.' },
        { title: 'Essayer une connexion locale', body: 'Utilisez l’exemple du guide. Testez avec le compte du propriétaire ou d’un membre actuel de l’organisation éditrice. Vérifiez l’accord et le refus.' },
        { title: 'Demander un examen', body: 'Pour un usage public, soumettez chaque client avec sa page d’accueil, sa politique de confidentialité et sa page d’assistance sur la même origine HTTPS que l’adresse de retour. L’inscription à l’annuaire est facultative.' },
      ],
    },
    authorize: {
      label: 'OpenID Connect',
      headline: 'Lire l’instantané autorisé',
      sample: {
        language: 'http',
        code: lines('GET /connect/.well-known/openid-configuration', 'GET /connect/userinfo'),
      },
      caption: 'Utilisez la découverte pour la connexion. Après autorisation, lisez UserInfo avec le jeton d’accès délivré. Le jeton d’identité ne contient aucun détail facultatif de profil ou de lecture.',
    },
    consent: {
      label: 'Partage',
      headline: 'Prévoir les champs absents',
      rows: [
        { text: 'La connexion identifie un membre dans cette application. Utilisez ensemble l’émetteur et le sujet vérifiés.', code: 'openid · sub' },
        { text: 'Demandez un nom d’affichage ou un identifiant public uniquement si nécessaire.', code: 'profile' },
        { text: 'L’adresse e-mail et son statut de vérification exigent un accord distinct du membre.', code: 'email' },
        { text: 'Pour cette portée, envoyez avec la requête l’UUID en minuscules d’un seul livre ou d’une seule édition enregistrée. Omettez l’identifiant pour les autres requêtes.', code: 'reading_status · subject_id' },
        { text: 'Comparez l’identifiant et le type reçus à votre demande. Traitez l’état comme une valeur opaque. La progression, les notes et l’historique restent privés.', code: 'subject_id · subject_type · state' },
      ],
      note: 'Un membre peut refuser toutes les demandes facultatives et se connecter quand même. Un statut absent signifie que l’application n’a pas de réponse.',
    },
    revoke: {
      label: 'Après la connexion',
      headline: 'Quand l’accès prend fin',
      rows: [
        { title: 'Cinq minutes', body: 'L’application peut récupérer les champs autorisés pendant cinq minutes au maximum. Un instantané ne reflétera jamais les modifications ultérieures du lecteur.' },
        { title: 'Gérer le partage', body: 'Le lecteur peut arrêter plus tôt le partage d’une catégorie. Le service peut encore détenir une copie des informations déjà reçues.' },
        { title: 'Sécurité', body: 'Le lecteur peut déconnecter une application depuis Compte. Les données du compte propre à l’application restent distinctes.' },
        { title: 'Annuaire', body: 'Retirer une fiche change les endroits où le client apparaît. Les connexions existantes restent en place.' },
      ],
    },
  },

  wiki: {
    hero: {
      headline: 'Vérifiez le nom du traducteur.',
      lede: 'Deux éditions peuvent avoir le même titre, la même couverture et le même éditeur. Avant que votre assistant propose une correction, rattachez l’attribution à l’édition exacte et à une source vérifiable par les lecteurs.',
    },
    boundary: {
      label: 'Sources',
      headline: 'Partir de la page de titre',
      body: [
        'Supposons que l’éditeur annonce une nouvelle traduction pour le livre de poche et que le livre relié cite toujours le premier traducteur. Retrouvez les deux fiches et comparez les dates, formats et identifiants.',
        'Demandez l’identifiant du livre de poche, les sources de l’attribution actuelle et les éventuels motifs de doute. Laissez le livre relié intact.',
      ],
    },
    steps: {
      label: 'Subjects et wiki',
      headline: 'Lire le guide, puis vérifier les sources',
      sample: {
        language: 'sh',
        code: lines('echo \'{"topic":"subjects"}\' |', '  bun examples/agents/cli.ts rezics_guide'),
      },
      caption: 'Depuis une copie de travail fiable avec les dépendances installées, cette commande lit le guide Subjects local. Les outils suivants exigent une connexion configurée.',
      rows: [
        { code: 'subject_search', title: 'Trouver l’édition', body: 'Essayez le titre original, sa traduction et les autres noms. Suivez le curseur suivant si la première page ne contient pas tous les résultats.' },
        { code: 'subject_inspect', title: 'Comparer les possibilités', body: 'Comparez chaque identifiant précis aux informations de l’éditeur. Examinez séparément la personne citée pour distinguer les noms similaires.' },
        { code: 'subject_describe', title: 'Consulter la propriété', body: 'Vérifiez les champs et les types de cibles disponibles. Utilisez l’éditeur du catalogue si l’attribution demande des précisions supplémentaires.' },
        { code: 'subject_propose', title: 'Demander avant l’envoi', body: 'Vérifiez l’édition exacte, la propriété, la valeur et la source publique. Une proposition exige une autorisation, l’accès publish et une nouvelle clé.' },
        { code: 'subject_proposal_status', title: 'Conserver le reçu', body: 'Avec le reçu initial, vérifiez la décision sur la proposition, la sélection de la valeur et les sources visibles par le lecteur.' },
      ],
    },
    limits: {
      label: 'Critique',
      headline: 'Trois raisons de faire une pause',
      rows: [
        { title: 'Deux titres correspondent', body: 'Gardez les noms et expliquez l’ambiguïté. Demandez la date de publication ou l’ISBN avant de choisir un identifiant.' },
        { title: 'La source est privée', body: 'Évitez de partager des URL ou fichiers privés. Cherchez une référence publique qui confirme précisément cette attribution.' },
        { title: 'La réponse manque', body: 'Gardez la requête et la clé initiales. Vérifiez le résultat avant de réessayer la même requête.' },
      ],
    },
    statement: {
      text: 'Une proposition peut être acceptée',
      sub: 'avant que les lecteurs voient l’attribution.',
      licence: 'La décision actuelle, la sélection d’une valeur et les sources visibles par ce lecteur se vérifient séparément. Une recherche infructueuse ne tranche aucune de ces questions.',
    },
  },

  zones: {
    hero: {
      headline: 'Donnez un lieu de rencontre à un club de lecture.',
      lede: 'Une Zone peut présenter le club et expliquer l’ordre de lecture. La première version publique vise les pages rédigées par les éditeurs. Les listes dynamiques et les sources du catalogue exigent un accès distinct.',
    },
    theme: {
      label: 'Conception du site',
      headline: 'Commencer par deux pages',
      body: ['Choisissez Page simple dans Mes Zones. Placez un mot de bienvenue sur l’accueil et l’ordre de lecture sur une seconde page. Ajoutez les deux à la navigation. Un visiteur qui ouvre directement l’ordre de lecture doit savoir quel club l’a rédigé.'],
    },
    settings: {
      label: 'Accueil',
      headline: 'Utiliser l’identifiant enregistré de la Zone',
      tokens: {
        language: 'ts',
        code: lines('const home = (id: string) =>', '  `/en/zones/${id}`;'),
      },
      caption: 'Le chemin de l’accueil inclut la langue de l’interface et l’identifiant de la Zone. Fournissez celui d’une Zone enregistrée.',
    },
    slots: {
      label: 'Liens des pages',
      headline: 'Partager directement l’ordre de lecture',
      lead: 'Enregistrez la page avec un chemin comme reading-order. Copiez son lien depuis l’aperçu enregistré et comparez-le au chemin attendu.',
      pkg: {
        language: 'ts',
        code: lines('const readingOrder = (id: string) =>', '  `${home(id)}/reading-order`;'),
      },
      caption: 'Exemple de fonction pour les chemins du site anglais. Utilisez le chemin enregistré s’il diffère.',
    },
    rules: {
      label: 'Responsabilités',
      headline: 'Destinations possibles du guide',
      rows: [
        { title: 'Un livre', body: 'Reliez un Subject pour indiquer l’édition, les détails de publication et les contributions. Un lecteur peut utiliser la même page depuis un autre club.' },
        { title: 'Une collection', body: 'La personne qui la compose contrôle son ordre et sa visibilité. Donner une adresse publique au guide préserve ces contrôles.' },
        { title: 'Un Realm', body: 'Un lien mène les visiteurs à la discussion. La communauté décide qui peut adhérer et publier.' },
        { title: 'Une position de lecture', body: 'Chaque lecteur garde sa place. Le guide du club peut conseiller le chapitre suivant sans savoir qui l’a terminé.' },
        { title: 'Une liste dynamique', body: 'Une installation doit avoir un accès explicite aux sources dynamiques. Un guide statique peut tout de même expliquer l’ordre de lecture.' },
      ],
    },
    review: {
      label: 'Publication',
      headline: 'Tester la première visite sans compte',
      rows: [
        { title: 'Prévisualiser la page enregistrée', body: 'Ouvrez chaque page depuis la navigation et copiez le second lien. Le chemin d’un brouillon n’a pas encore de destination publique.' },
        { title: 'Choisir le public', body: 'Les sites privés exigent un droit d’accès. Les sites non répertoriés accueillent les visiteurs autorisés munis d’un lien direct. Les sites publics peuvent aussi figurer dans l’annuaire.' },
        { title: 'Vérifier les deux liens', body: 'Sans vous connecter, essayez le guide depuis l’accueil et depuis sa propre adresse. Vérifiez que les destinations privées restent privées.' },
        { title: 'Vérifier la prochaine modification', body: 'Enregistrer les modifications d’une Zone publique ou non répertoriée les rend immédiatement visibles. Passez en mode privé avant de préparer des modifications confidentielles.' },
      ],
    },
    statement: {
      text: 'Un lien peut présenter un club.',
      sub: 'L’adhésion reste un choix distinct.',
      note: 'Suivre concerne toute la Zone. L’adhésion aux discussions relève du Realm et l’exemplaire du lecteur reste dans sa bibliothèque.',
    },
  },

  open: {
    hero: {
      headline: 'Lisez le code derrière le guide.',
      lede: 'Le dépôt REZICS inclut le site, les services, le client typé et des exemples fonctionnels. Essayez un guide local pour agents sans compte, puis suivez une requête dans le code.',
      link: 'Parcourir le dépôt',
      href: shared.footer.sourceUrl,
    },
    licences: {
      label: 'Source',
      headline: 'Vérifier le projet et ses conditions',
      rows: [
        { code: { name: 'AGPL-3.0', paths: 'LICENSE' }, line: 'La licence à la racine du projet est la GNU Affero General Public License, version 3.' },
        { code: { name: 'Examples', paths: 'examples/agents/README.md' }, line: 'Lisez les conditions de configuration et d’accès de chaque exemple avant de connecter un service.' },
      ],
    },
    map: {
      label: 'Dépôt',
      headline: 'Suivre une requête dans l’espace de travail',
      rows: [
        { code: 'services/kernel/', licence: 'AGPL-3.0', body: 'Trouvez l’opération qui lit un Subject et vérifie sa visibilité.' },
        { code: 'apps/web/', licence: 'AGPL-3.0', body: 'Découvrez comment une page d’édition lance la vérification avant enregistrement.' },
        { code: 'apps/web/public/agents/', licence: 'AGPL-3.0', body: 'Trouvez l’index des compétences et lisez les consignes de vérification d’une édition.' },
        { code: 'apps/auth/', licence: 'AGPL-3.0', body: 'Examinez l’enregistrement des clients et le partage facultatif dans Console de développement.' },
        { code: 'packages/client/', licence: 'AGPL-3.0', body: 'Suivez une requête typée ou le répartiteur d’outils de l’agent.' },
        { code: 'examples/agents/', licence: 'AGPL-3.0', body: 'Lancez la CLI locale ou l’hôte MCP depuis la racine du dépôt.' },
        { code: 'examples/connect/', licence: 'AGPL-3.0', body: 'Essayez une connexion locale ou ouvrez l’exemple hors ligne de statut de lecture.' },
        { code: 'docs/', licence: 'AGPL-3.0', body: 'Consultez le guide du produit, le périmètre de la première version publique et la référence technique.' },
      ],
    },
    run: {
      label: 'Exemple local',
      headline: 'Lire un guide sans connexion',
      lead: 'Utilisez une copie de travail fiable avec la version spécifiée de Bun et les dépendances de l’espace de travail installées. Laissez l’origine et le compte indéfinis pour travailler localement.',
      blocks: [
        { sample: { language: 'sh', code: lines('bun examples/agents/cli.ts tools', 'echo \'{}\' | bun examples/agents/cli.ts rezics_capabilities') }, caption: 'La première commande affiche les schémas d’entrée. La seconde indique les guides et niveaux d’accès disponibles dans cette session.' },
        {
          sample: {
            language: 'ts',
            code: lines("import { rezicsAgent } from '@rezics/client/agent';", "import { guides } from './cli.ts';", '', 'const host = rezicsAgent({ guides });', "const guide = await host.call('rezics_guide', {", "  topic: 'subjects',", '});', 'console.log(guide);'),
          },
          caption: 'Pour un exemple TypeScript dans le dossier examples/agents, passez les mêmes lecteurs de guides au répartiteur et examinez le résultat.',
        },
      ],
    },
    statement: {
      text: 'Le code montre comment fonctionne un outil.',
      sub: 'L’hôte décide quand il apparaît.',
      note: 'Un service connecté vérifie toujours le lecteur et l’action demandée. Consultez le périmètre de la première version publique avant de supposer qu’une installation la propose.',
    },
  },
};

export default {
  id: 'developers',
  base: '/developers/',
  name: 'Développeurs',
  theme: { field: '#3b4a5a', on: 'paper' },
  next: 'books',
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Créer un lien Enregistrer dans REZICS',
        description: 'Aidez les lecteurs à enregistrer une édition précise, comparez deux langues et déterminez si votre intégration nécessite un client de connexion enregistré.',
      },
    },
    {
      slug: 'api',
      label: 'API et SDK',
      meta: {
        title: 'Lire un Subject avec l’API et le SDK de REZICS',
        description: 'Trouvez subject.get dans l’index OpenAPI d’une installation de développement, examinez ses exigences et lisez l’édition choisie avec le client typé.',
      },
    },
    {
      slug: 'mcp-server',
      label: 'Serveur MCP',
      meta: {
        title: 'Lancer l’hôte MCP local de REZICS',
        description: 'Lancez l’hôte local avec Bun, examinez les outils disponibles pour un assistant et choisissez l’accès adapté à la tâche.',
      },
    },
    {
      slug: 'apps',
      label: 'Applications connectées',
      meta: {
        title: 'Se connecter avec REZICS et partager le statut d’un livre',
        description: 'Enregistrez un client, testez la connexion et respectez le choix du lecteur de partager ou de garder privé un seul statut de lecture.',
      },
    },
    {
      slug: 'wiki-toolkit',
      label: 'Attributions du wiki',
      meta: {
        title: 'Proposer une attribution sourcée dans le wiki',
        description: 'Utilisez le guide Subjects pour distinguer deux éditions, vérifier le nom du traducteur et consulter le reçu d’une proposition.',
      },
    },
    {
      slug: 'zones',
      label: 'Pages de Zone',
      meta: {
        title: 'Partager le guide d’un club de lecture',
        description: 'Créez une Zone de deux pages, partagez son ordre de lecture et vérifiez ce qu’un visiteur peut voir sans rejoindre le club.',
      },
    },
    {
      slug: 'open-source',
      label: 'Code source ouvert',
      meta: {
        title: 'Explorer le code source de REZICS',
        description: 'Retrouvez le site, les services, le client typé et les exemples locaux pour agents dans le dépôt REZICS.',
      },
    },
  ],
  strings,
} satisfies MiniSite<DevelopersStrings>;
