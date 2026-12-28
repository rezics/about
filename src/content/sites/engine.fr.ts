import type { MiniSite } from '../schema';
import type { EngineStrings } from './engine';

export default {
  id: 'engine',
  base: '/engine/',
  name: 'Fonctionnement',
  next: 'universal-index',
  pages: [
    {
      slug: '',
      label: 'Vue d’ensemble',
      meta: {
        title: 'Comment fonctionne REZICS',
        description: 'Suivez la piste d’un chapitre manquant du livre de poche au club de lecture. Explorez le Catalogue, comparez les sources et choisissez un espace pour écrire.',
      },
    },
  ],
  strings: {
    hero: {
      headline: ['D’un indice', 'à l’autre.'],
      lede: 'Un même roman peut avoir deux fins. Découvrez comment REZICS relie les éditions, les chapitres et leurs lecteurs.',
      example: 'Vous terminez un roman sur un quai désert. Votre ami se souvient de quelqu’un qui descend du train. Vous avez lu le même livre.',
    },
    config: {
      label: 'Le dernier train',
      headline: 'Ouvrez les deux exemplaires.',
      lead: 'Cherchez le livre dans REZICS. Sous Éditions, comparez les chapitres du feuilleton en ligne et du livre de poche de votre ami.',
      items: [
        { title: 'Feuilleton en ligne', body: 'À minuit, le chef de gare verrouille la grille. Le tableau des horaires est vide.' },
        { title: 'Livre de poche', body: 'Un train entre en gare juste après minuit. Un passager descend.' },
        { title: 'Vérifier l’ordre', body: 'Le livre de poche reprend les douze chapitres, suivis d’un épilogue intitulé « Le passager ».' },
        { title: 'Vérifier la source', body: 'Votre ami trouve l’épilogue à la page 217. Le sommaire confirme son titre et sa position.' },
        { title: 'Rapporter la découverte', body: 'Citez le livre de poche et la page dans votre réponse. Un autre lecteur peut maintenant vérifier la fin dans son exemplaire.' },
      ],
      note: 'Une lacune dans le Catalogue peut aussi signifier que personne n’a encore ajouté le chapitre. Vérifiez le livre avant de conclure.',
    },
    statement: ['Un chapitre peut avoir sa page dans REZICS', 'même s’il existe uniquement sur papier.'],
    modules: {
      label: 'Fonctionnement',
      headline: 'Suivez le passager.',
      lead: 'L’épilogue donne à votre club une nouvelle fin à débattre. Il inspire aussi une autre histoire à un auteur.',
      roles: {
        'universal-index': 'Trouver l’édition avec l’épilogue',
        community: 'Demander qui a vu le passager',
        zones: 'Créer un guide pour le club',
        create: 'Écrire une autre fin',
        trust: 'Vérifier les sources',
      },
    },
    picker: {
      label: 'Espaces de travail',
      headline: 'Partez de votre propre question.',
      lead: 'Choisissez une tâche pour ouvrir son guide. REZICS est en développement. Les livres et les romans hébergés sont prioritaires pour la première version.',
      legend: 'Guides des espaces de travail',
      listTitle: 'Explorer {kind}',
      link: 'Découvrir {kind}',
      note: 'Ajoutez un espace de travail à vos favoris pour commencer par là la prochaine fois. Pour partager une création, utilisez le lien du travail terminé.',
    },
    parts: {
      label: 'Au-delà des livres',
      headline: 'Un indice peut mener à un autre domaine.',
      lead: 'Imaginez retrouver la gare dans un film ou entendre son signal de départ dans un jeu. Voici des questions auxquelles un index plus large pourrait vous aider à répondre.',
      toggle: 'Explorer d’autres liens',
      example: 'Par exemple',
      examples: {
        identity: 'Un romancier écrit aussi un jeu. Quelles contributions lui reviennent ?',
        names: 'Quel nom le traducteur a-t-il donné à la gare ?',
        editions: 'Quel tirage inclut la carte sur les pages de garde ?',
        credits: 'Qui a composé la mélodie et qui l’a interprétée ?',
        relations: 'Quelle adaptation emprunte sa scène finale au livre de poche ?',
        facets: 'Quels romans policiers traduits se passent dans des trains de nuit ?',
        ratings: 'Le club a-t-il noté l’histoire ou la traduction ?',
        discussion: 'Quels lecteurs ont remarqué un deuxième passager ?',
        wiki: 'Quel passage donne son nom à la gare ?',
        lists: 'Liriez-vous l’épilogue avant ou après le film ?',
        progress: 'Où vous êtes-vous arrêté dans le feuilleton avant de passer au papier ?',
        follow: 'Préférez-vous les actualités de l’auteur ou les discussions sur le livre ?',
        offers: 'Quelle édition propose telle librairie ?',
        specs: 'L’adaptation interactive fonctionne-t-elle sur votre appareil ?',
        schedule: 'Quand le club de lecture se réunit-il pour discuter du dernier chapitre ?',
      },
    },
    closing: 'Trouvez un point de départ.',
  },
} satisfies MiniSite<EngineStrings>;
