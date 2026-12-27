import type { MiniSite } from '../schema';
import type { IndexStrings } from './universal-index';

export default {
  id: 'universal-index',
  base: '/engine/universal-index/',
  name: 'Catalogue',
  theme: { module: 'universal-index' },
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Le Catalogue REZICS',
        description: 'Suivez un livre à travers ses titres, traductions et éditions. Comparez deux sommaires et citez le passage de votre exemplaire.',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: 'Fonctionnement',
      headline: 'Retrouvez le livre derrière un titre.',
      lede: 'Un ami recommande un roman sous son nom japonais. Vous en possédez déjà la traduction. Le Catalogue fait le lien.',
      alt: 'Un coin se soulève parmi les nombreux carrés de papier disposés sur une feuille sombre.',
    },
    names: {
      label: 'Titres',
      headline: 'Trois couvertures, un roman.',
      lead: 'Le titre dont se souvient votre ami figure sur une seule couverture. Partez de ce titre, puis vérifiez l’auteur et parcourez les éditions.',
      names: [
        { name: '00:01', lang: 'zh-Hant', label: 'Titre de l’édition taïwanaise' },
        { name: '午前零時の駅', lang: 'ja', label: 'Titre original japonais' },
        { name: 'The Last Train', lang: 'en', label: 'Titre anglais' },
      ],
      caption: 'Exemple fictif. Un titre identique peut aussi mener à un tout autre livre.',
    },
    people: {
      label: 'Crédits',
      headline: 'Lisez les petits caractères.',
      lead: 'Trois noms figurent sur la page de titre. Suivez la mention qui concerne la partie du livre qui a retenu votre attention.',
      rows: [
        { title: 'L’auteur', body: 'Ouvrez la fiche du romancier pour chercher le livre qui a précédé celui-ci.' },
        { title: 'Le traducteur', body: 'L’édition anglaise cite un pseudonyme. La mention peut garder cette graphie et renvoyer aux autres travaux du traducteur.' },
        { title: 'L’illustrateur', body: 'La carte des pages de garde est propre à ce tirage. Vérifiez qui l’a dessinée avant de l’attribuer à l’auteur.' },
      ],
      characters: 'Un nom dans le récit mène ailleurs. Ouvrez Personnages depuis le livre pour trouver le chef de gare.',
    },
    layers: {
      label: 'Bibliothèque',
      headline: 'Choisissez l’exemplaire lu.',
      lead: 'Une critique de la fin, une citation page 217 et une note sur le prêt de votre livre de poche à votre sœur ont chacune leur place.',
      alt: 'Des feuilles anthracite, grises et vertes se chevauchent, un coin se recourbe vers le haut.',
      items: [
        { title: 'L’œuvre', body: 'Ouvrez le roman pour suivre les discussions sur le récit ou écrire une critique.' },
        { title: 'L’édition', body: 'Choisissez la langue, l’éditeur et le format. C’est la fiche à citer pour la page 217.' },
        { title: 'Votre exemplaire', body: 'Gardez séparément le livre de poche et le livre numérique dans la bibliothèque. Les détails de vos exemplaires restent privés.' },
      ],
      aside: 'Le Catalogue peut décrire un chapitre même si REZICS n’a aucun texte à proposer. Cherchez un lien de lecture sur l’édition voulue.',
    },
    relations: {
      label: 'Œuvres liées',
      headline: 'Un autre chemin vers la gare.',
      lead: 'Imaginez un lecteur qui rencontre le passager à l’écran. Ces exemples montrent où un lien pourrait le mener quand le Catalogue s’étendra au-delà des livres.',
      items: [
        { id: 'shinyaku', rel: 'Suite', name: 'First Light', line: 'Le passager revient à l’aube.', kind: 'books' },
        { id: 'souyaku', rel: 'Préquelle', name: 'Before Midnight', line: 'Le premier service du chef de gare.', kind: 'books' },
        { id: 'manga', rel: 'Adaptation', name: 'Manga', line: 'Un nouvel artiste dessine la gare depuis l’autre côté.', kind: 'manga' },
        { id: 'anime', rel: 'Adaptation', name: 'Anime', line: 'L’épilogue ouvre le premier épisode.', kind: 'anime' },
        { id: 'railgun', rel: 'Œuvre dérivée', name: 'The Ticket Office', line: 'Un guichetier entend le train sans jamais le voir.', kind: 'manga' },
        { id: 'vn', rel: 'Adaptation', name: 'Roman visuel', line: 'Le joueur peut monter dans le train.', kind: 'visual-novels' },
      ],
      note: 'Ces œuvres sont fictives. La première version publique privilégie la découverte de livres, de séries et d’éditions.',
    },
    values: {
      label: 'Comparer',
      headline: 'Cherchez le chapitre supplémentaire.',
      lead: 'Le livre de poche se termine par un épilogue intitulé « Le passager ». Le feuilleton en ligne s’arrête au chapitre douze. Ouvrez Éditions sur l’œuvre et comparez les listes de chapitres.',
      items: [
        { title: 'Essayer un autre ordre', body: 'Vérifiez l’ordre du sommaire. Une édition peut reprendre l’épilogue en prologue.' },
        { title: 'Vérifier les deux positions', body: 'Un chapitre peut apparaître deux fois dans une édition. Ouvrez l’occurrence dont vous vous souvenez.' },
        { title: 'Aller au-delà de la première page', body: 'Chargez davantage de chapitres avant de conclure que l’épilogue manque. Vérifiez ensuite le sommaire imprimé.' },
      ],
    },
    merge: {
      label: 'Citer',
      headline: 'Montrez à un ami où chercher.',
      lead: 'Un lecteur qui possède le même livre de poche peut vérifier la page 217 sans copie numérique. Donnez-lui les détails nécessaires.',
      items: [
        { title: 'Trouver l’édition', body: 'Dans Citer, saisissez l’ISBN ou collez le lien public de la fiche. Vérifiez l’éditeur et la date.' },
        { title: 'Ajouter un emplacement', body: 'Saisissez « Le passager, p. 217 » à côté de l’édition et ajoutez la citation.' },
        { title: 'Ajouter un second passage', body: 'Utilisez à nouveau Citer pour la scène précédente sur le même quai. Donnez-lui son propre numéro de page.' },
        { title: 'Vérifier la liste', body: 'Avant l’export, comparez chaque fiche modifiée à votre livre.' },
        { title: 'Partager le résultat', body: 'Copiez une citation dans le texte et la bibliographie correspondante. Les deux passages peuvent renvoyer à une seule source.' },
      ],
    },
    closing: 'Découvrez ce que deux éditions ont en commun.',
  },
} satisfies MiniSite<IndexStrings>;
