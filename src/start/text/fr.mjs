// Les textes de la page d’accueil en français. Les noms Rattle, Stampede! et Anthropic restent inchangés.
import { plural } from '../../shared/plural.mjs';

export default {
  // Nom du menu des langues pour les lecteurs d’écran
  language: 'Langue',
  christmas: 'Décorations de Noël',
  projects: {
    mac: 'Créez des apps Mac natives avec Rattle (bêta).',
    heading: 'Projets open source pour Rattle',
    compiler: 'Découvre les versions du compilateur préparées par la communauté.',
    packages: 'Trouve des paquets pour ton projet et gère ses dépendances.',
    editor: 'Repère les preuves à compléter directement dans ton éditeur.',
    exercises: 'Corrige de petits programmes et prouve qu’ils tiennent leurs promesses.',
    more: 'Voir aussi <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Rattlify vous a plu ? Une étoile aidera d’autres personnes à le découvrir.',
    star: 'Ajouter une étoile sur GitHub',
    follow: 'Suivre HiradEmami',
  },

  // Pour l’onglet du navigateur et les moteurs de recherche
  title: 'Découvrir Rattle',
  description:
    'Rattle est un langage de programmation qui ne construit ton programme qu’une fois ses promesses prouvées. Regarde-le franchir un pont avec quatre autres langages, arrête une ruée de nombres ou suis un cours gratuit.',

  // Premier écran : tout doit tenir sans défiler.
  first: {
    // Très grandes lettres, au plus 15 caractères idéalement.
    heading: 'Voici Rattle',
    about: 'Un guide non officiel de Rattle, le langage d’Anthropic pour prouver que le code tient ses promesses.',
    compiler: 'Vérifications et téléchargement du compilateur',
    bridge: 'Commencer par le pont',
    how: 'Comment ça marche ?',
  },

  // Les quatre vignettes qui mènent aux pages.
  tiles: {
    bridge: {
      title: 'Le pont',
      about: 'Cinq langages, une planche absente. Vois chacun réagir.',
      short: 'Pont incomplet',
      go: 'Voir',
    },
    game: {
      title: 'Le jeu',
      about: 'Stampede! Touche les nombres qui enfreignent la règle.',
      short: 'Stampede!',
      go: 'Jouer',
    },
    course: {
      title: 'Le cours',
      about: (n) =>
        plural('fr', n, {
          one: `${n} leçon courte si tu as déjà écrit un peu de code.`,
          other: `${n} leçons courtes si tu as déjà écrit un peu de code.`,
        }),
      short: (n) => plural('fr', n, { one: `${n} leçon`, other: `${n} leçons` }),
    },
    cheatsheet: {
      title: 'Antisèche',
      about: 'Retrouve tout vite, ou imprime en poster ou tapis.',
      short: 'Tout retrouver',
      go: 'Ouvrir',
    },
  },

  // Sous le premier écran
  introduction: {
    heading: 'Comment ça marche ?',
    steps: [
      {
        title: 'Quelqu’un écrit une promesse',
        text: '« Tu obtiens le plus grand des deux nombres. » C’est court, donc un humain peut vérifier qu’on demande la bonne chose.',
      },
      {
        title: 'Quelqu’un écrit le code et la preuve',
        text: 'Ce peut être toi ou une IA. Les deux peuvent être longs, mais personne n’a besoin d’en lire chaque ligne.',
      },
      {
        title: 'L’ordinateur vérifie la preuve',
        text: 'La preuve montre que le code tient sa promesse pour tous les nombres. <span class="nb">Un test n’en essaie que quelques-uns.</span>',
      },
    ],
    example: 'Juste une démo. La preuve est dans un autre fichier.',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle est une expérience : ne bâtis pas encore de vrais produits avec. <strong>Nouveau ici ?</strong> Regarde d’abord <a href="${bridge}">le pont</a>, puis joue au <a href="${game}">jeu</a>, ou résous <a href="${puzzles}">huit énigmes calmes</a>. Le cours et l’antisèche servent à écrire du Rattle toi-même.`,
  },

  footer: 'Ce site n’est pas officiel. Anthropic ne l’a ni fait ni vérifié.',

  // Ce qui change pendant l’utilisation de la page
  script: {
    learn: 'Apprendre',
    goOn: 'Continuer',
    proved: '✓ Prouvé. Tu obtiens ton programme.',
    broken: '✗ La promesse est rompue. Pas de programme.',
    breakIt: 'Casser le code',
    repairIt: 'Réparer le code',
  },
};
