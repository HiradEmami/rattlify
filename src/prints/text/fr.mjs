// La page des posters, tapis de bureau, tapis de souris et feuilles A4, ainsi que les courts textes sur les tirages.
export default {
  title: 'Rattle pour ton mur et ton bureau',
  description:
    'L’antisèche Rattle en poster, tapis de bureau, tapis de souris et feuille de papier. Choisis un style, télécharge et imprime.',
  language: 'Langue',

  top: {
    home: 'Page d’accueil',
    intro:
      'Sors l’antisèche de ton écran. Télécharge le PDF pour une imprimante ou un imprimeur, ou l’image PNG pour une boutique en ligne.',
    how: 'Comment l’imprimer',
    prints: 'Les tirages',
    // Mots courts pour téléphone (<= ~9 lettres par mot)
    labels: { poster: 'Poster', 'desk-mat': 'Tapis bureau', 'mouse-pad': 'Tapis souris', sheet: 'Feuille A4' },
  },

  styles: { bright: 'Clair', dark: 'Sombre', plain: 'Sobre' },

  button: (format, print, size) => `${format}, ${print}, ${size}`,

  poster: {
    title: 'Poster',
    about:
      'Dix des quinze tableaux, ceux qui servent chaque jour. Accroche-le près de ton écran. C’est du A2, soit 42 × 59,4 cm (16,5 × 23,4 pouces). Tu peux aussi l’imprimer plus grand, en A1, il reste net. En A3, les lettres deviennent petites. La version sobre consomme bien moins d’encre.',
    names: { bright: 'poster clair', dark: 'poster sombre', plain: 'poster sobre' },
    pictures: {
      bright: 'Le poster au ciel doré, avec les tableaux posés sur des strates de roche brune.',
      dark: 'Le poster de nuit, avec une lune et des étoiles.',
      plain: 'Le poster en noir sur blanc. Seuls le personnage et le code sont en couleur.',
    },
  },
  'desk-mat': {
    title: 'Tapis de bureau',
    about:
      'Toute l’antisèche sous ton clavier, en 90 × 40 cm (35,4 × 15,7 pouces). Le texte est en haut. Place ton clavier vers le bord avant pour lire presque tout.',
    names: { bright: 'tapis de bureau clair', dark: 'tapis de bureau sombre' },
    pictures: {
      bright: 'Le tapis de bureau clair, avec un clavier et une souris sur sa moitié inférieure.',
      dark: 'Le tapis de bureau sombre, avec un clavier et une souris sur sa moitié inférieure.',
    },
  },
  'mouse-pad': {
    title: 'Tapis de souris',
    about: 'Promesses, marques, noms et logique, sur 23,5 × 19,7 cm (9,25 × 7,75 pouces).',
    names: { bright: 'tapis de souris clair', dark: 'tapis de souris sombre' },
    pictures: {
      bright: 'Le tapis de souris clair : quatre tableaux et le canyon au-dessous.',
      dark: 'Le tapis de souris sombre : quatre tableaux et le canyon au-dessous.',
    },
  },
  sheet: {
    title: 'Feuille de papier',
    about:
      'Toute l’antisèche recto verso sur une seule feuille A4. La version sombre rend mieux à l’écran que sur papier.',
    names: { bright: 'feuille claire', dark: 'feuille sombre', plain: 'feuille sobre' },
    pictures: {
      bright: 'La feuille claire, première page.',
      dark: 'La feuille sombre, première page.',
      plain: 'La feuille sobre, première page.',
    },
    secondPage: 'Deuxième page.',
  },

  how: {
    title: 'Comment l’imprimer',
    home: {
      title: 'À la maison',
      text: 'Télécharge un PDF dans <a href="#sheet">Feuille de papier</a> et imprime-le recto verso. Si ton papier n’est pas A4, choisis « ajuster à la page ». Le poster et le tapis de bureau sont trop grands pour cela : leurs lettres seraient minuscules.',
    },
    copyShop: {
      title: 'Chez un imprimeur',
      text: 'Apporte le PDF du poster et demande du A2 ou du A1. Aux États-Unis, demande 18 × 24 pouces. S’il y a une marge blanche, on peut la couper, et jusqu’à 5&nbsp;mm (0,2&nbsp;pouce) d’image avec. Aucun mot ne se perd.',
    },
    online: {
      title: 'En ligne',
      text: 'Les sites qui impriment tapis de bureau et tapis de souris demandent d’ordinaire une image : téléverse le PNG. Choisis un format proche du nôtre et regarde l’aperçu avant de payer : tous les mots doivent apparaître.',
    },
    colours:
      'Les couleurs sont un peu moins vives sur papier et tissu qu’à l’écran. Si une boutique ne peut pas lire le PDF, donne-lui le PNG.',
  },

  end: {
    unofficial:
      'Ce site n’est pas officiel. Anthropic ne l’a ni fait ni vérifié. Rattle est tout neuf et la syntaxe de ses contrats évolue encore : vérifie la date sur ton tirage.',
    code: (repository, license) =>
      `Les longs extraits de code proviennent du <a href="${repository}">dépôt officiel</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Aller à l’antisèche',
    start: 'Aller à la page d’accueil',
  },

  onThePrints: {
    poster: {
      title: 'Poster Rattle',
      promise: 'Dis ce que ton code promet.<br>Puis prouve-le.',
      finePrint:
        'Non officiel : Anthropic n’a ni fait ni vérifié ce poster. Le code long vient de github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Décembre 2026. Rattle est tout neuf et la syntaxe de ses contrats évolue encore.',
    },
    'mouse-pad': {
      title: 'Tapis de souris Rattle',
      finePrint: 'Non officiel : Anthropic n’a ni fait ni vérifié ce tapis. Décembre 2026.',
    },
    'desk-mat': {
      title: 'Tapis de bureau Rattle',
      finePrint:
        'Non officiel : Anthropic n’a ni fait ni vérifié ce tapis. Le code long vient de github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Décembre 2026. Rattle est tout neuf et la syntaxe de ses contrats évolue encore.',
    },
  },
};
