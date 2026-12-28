import type { MiniSite } from '../schema';
import type { CommunityStrings } from './community';

const strings: CommunityStrings = {
  contentsLabel: 'Contenu de cette page',
  hero: {
    headline: ['Quelqu’un d’autre', 'a lu cette page.'],
    lede: 'Parlez d’un passage que vous aimez et rencontrez celles et ceux avec qui lire le prochain livre.',
    example: 'Votre club croit le dernier train vide. Un lecteur aperçoit un passager. Réunissez les deux éditions dans la même discussion.',
  },
  person: {
    label: 'Réponses',
    headline: 'Répondez à la phrase qui vous a fait changer d’avis.',
    lead: 'Au milieu du fil, un lecteur signale un détail qui vous a échappé. Gardez cet échange à portée de main.',
    facts: [
      { title: 'Lire le message initial', body: 'Ouvrez la publication à laquelle il répond. Elle parle peut-être du feuilleton alors que vous avez le livre de poche.' },
      { title: 'Choisir une réponse', body: 'Choisissez à qui répondre et vérifiez que vous en avez le droit.' },
      { title: 'Citer le passage', body: 'Sélectionnez une ligne et choisissez Citer dans la réponse. La citation renvoie à la version que vous avez lue.' },
      { title: 'Donner la page', body: 'Indiquez aussi votre édition pour que quelqu’un d’autre puisse vérifier le texte.' },
      { title: 'Garder votre place', body: 'Dans Détails de la publication, marquez votre arrêt. Reprendre la lecture vous ramène à cette publication.' },
    ],
  },
  lead: {
    label: 'Discussion',
    headline: 'Choisissez où poser votre question.',
    lead: 'Un Realm est une communauté avec ses propres membres et règles. Vous pouvez aussi lancer une discussion dans Global, le forum général. Essayez les deux destinations ci-dessous.',
    specimen: {
      toggleLabel: 'Choisissez un forum pour cet exemple de discussion',
      toggle: ['Global', 'Night Train Club'],
      you: 'Interrogez les lecteurs de tout REZICS. Ouvrez Discussions pour retrouver le fil dans le forum général.',
      realm: 'Interrogez le club dans son Realm. Ses règles s’appliquent et certains lecteurs devront peut-être d’abord le rejoindre.',
      follow: 'Suivre la discussion',
      post: '« Page 217, qui descend du train ? »',
      caption: 'Simple exemple. Choisir un forum ici ne publie pas la question.',
    },
    facts: [
      { title: 'Partir du livre', body: 'Ouvrez Discussion et vérifiez la destination. La page d’un livre peut afficher des fils de plusieurs communautés.' },
      { title: 'Relier les deux éditions', body: 'Ajoutez les fiches concernées aux Subjects du premier message. Les lecteurs pourront rejoindre la même discussion depuis plusieurs endroits.' },
      { title: 'Préserver la fin', body: 'Signalez les révélations avant de publier. Gardez la surprise hors du titre.' },
      { title: 'Garder un brouillon', body: 'Si vous devez vérifier le livre de poche, enregistrez votre brouillon et relisez les règles du club à votre retour.' },
    ],
    note: 'Un lien dans une réponse donne du contexte. Pour modifier les fiches qui mènent au fil, changez les Subjects liés au premier message si cette option est disponible.',
  },
  realm: {
    label: 'Realms',
    headline: 'Trouvez des gens qui lisent comme vous.',
    lead: 'Un club lit un chapitre par semaine. Un autre compare les traductions après avoir terminé le livre. Chacun peut fixer ses propres règles sur les révélations.',
    facts: [
      { title: 'Visiter d’abord', body: 'Dans l’annuaire des Realms, ouvrez la page À propos du groupe et lisez ses discussions récentes.' },
      { title: 'Rejoindre', body: 'Vérifiez si le groupe est ouvert. Si une demande est en attente, vérifiez votre adhésion avant de réessayer.' },
      { title: 'Chercher le roman', body: 'Si le club dispose d’une encyclopédie, ouvrez Œuvres et choisissez le livre pour trouver les discussions associées.' },
      { title: 'Poser une question', body: 'Lancez un fil dans le Realm. Sélectionnez le livre même s’il manque sur les étagères du club.' },
      { title: 'Partager un ordre de lecture', body: 'Placez deux fois le même livre dans une collection, avec un point d’arrêt distinct pour chaque rencontre.' },
      { title: 'Créer un groupe', body: 'Créez un Realm pour gérer les adhésions et la modération. Une simple discussion peut commencer dans Global.' },
    ],
  },
  leave: {
    statement: 'Quitter un club peut fermer l’accès à ses fils.',
    sub: 'Consultez Abonnements dans Bibliothèque si vous voulez aussi arrêter les mises à jour.',
  },
  ratings: {
    label: 'Critiques',
    headline: 'Une note répond à une question.',
    lead: [
      'Vous avez adoré le roman et trouvé les dialogues difficiles à suivre. Répondez à deux questions pour distinguer ces avis.',
      'Une critique vous permet d’expliquer chaque note. Choisissez Global ou un Realm dont vous êtes membre. Vous pouvez aussi publier une critique seule.',
    ],
    figures: [
      { value: '8', unit: 'au total', body: 'Votre note pour le roman. Modifier une autre réponse plus tard laisse cette note intacte.' },
      { value: '6', unit: 'pour les dialogues', body: 'Votre réponse à une autre question du club sur la façon de parler des personnages.' },
      { value: '5', unit: 'votes valides', body: 'Le minimum requis pour calculer la moyenne d’une œuvre sur une question donnée dans un groupe précis.' },
    ],
    note: 'Ces notes sont des exemples. Une réponse privée à une question commune peut compter anonymement. Afficher dans la critique rend la note choisie visible aux lecteurs de la critique.',
  },
  follow: {
    label: 'Abonnements',
    headline: 'Choisissez ce qui vous donne envie de revenir.',
    lead: 'Suivez l’auteur pour ses publications, le roman pour ses discussions ou le club pour son activité. Modifiez vos choix dans Bibliothèque, sous Abonnements.',
    facts: [
      { title: 'Un auteur', body: 'Vérifiez l’identifiant avant de suivre quelqu’un dont le nom vous est familier.' },
      { title: 'Le livre', body: 'Découvrez les avis d’autres lecteurs, même ceux que vous ne suivez pas individuellement.' },
      { title: 'Le club', body: 'Suivez l’activité d’un Realm. Ses fils réservés aux membres exigent toujours un droit d’accès.' },
      { title: 'Un guide', body: 'Suivez une collection sans modifier votre progression de lecture.' },
      { title: 'Un site', body: 'Suivez la Zone pour retrouver les pages du club dans la barre latérale.' },
      { title: 'Une réponse', body: 'Retrouvez une réponse directe dans votre boîte de réception et ouvrez ce message précis dans le fil.' },
    ],
  },
  feed: {
    label: 'Flux',
    headline: 'Faites une place aux auteurs que vous suivez.',
    lead: 'Gardez un flux d’actualités des auteurs à côté de vos découvertes habituelles. Épinglez un favori dans la barre latérale ou faites-en le premier onglet de l’accueil.',
    facts: [
      { title: 'Vérifier les sources', body: 'Dans Flux, choisissez Auteurs. Sources répertorie les auteurs. Activité affiche leurs parutions.' },
      { title: 'Réorganiser l’accueil', body: 'Utilisez Modifier les onglets d’accueil pour placer un flux en tête à votre prochaine visite.' },
      { title: 'Lire dans l’ordre', body: 'Dans Actualités des auteurs, choisissez Les plus anciens et marquez votre arrêt dans une série.' },
      { title: 'Essayer un changement', body: 'Régler le flux permet de réserver un onglet à un thème. Essayez la modification pendant une session avant de l’enregistrer.' },
    ],
  },
  recognition: {
    label: 'Boîte de réception',
    headline: 'Le club a trouvé un autre exemplaire.',
    lead: 'Une réponse vous ramène au passage. Marquez la notification comme lue une fois la lecture terminée. La première version prévoit des notifications dans l’application pour les réponses, les mentions et les décisions de modération.',
  },
  family: { closing: 'Donnez un lieu de rencontre à votre groupe de lecture.' },
};

export default {
  id: 'community',
  base: '/engine/community/',
  name: 'Communautés',
  theme: { module: 'community' },
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Les communautés de REZICS',
        description: 'Choisissez un forum, rejoignez un Realm, comparez les notes ou créez un groupe de lecture. Suivez des auteurs et des livres, puis choisissez les actualités à afficher sur l’accueil.',
      },
    },
  ],
  strings,
} satisfies MiniSite<CommunityStrings>;
