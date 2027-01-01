export default {
  title: 'Le compilateur Rattle',
  open: 'Le compiler toi-même',
  language: 'Langue',
  home: 'Retour à Rattlify',
  theme: 'Basculer entre mode clair et sombre',
  description:
    'Découvre comment Rattlify a compilé le compilateur Rattle d’Anthropic depuis les sources, reproduis la compilation sous Linux et fabrique ton propre mini-compilateur.',
  intro: 'Le compilateur est écrit en Rattle. Alors qui l’a compilé en premier ?',
  subtitle:
    'Nous avons compilé le compilateur d’Anthropic depuis les sources pour vérifier le cours. Suis la compilation des premiers outils jusqu’à deux exécutables identiques.',
  download: 'Télécharger notre version Linux',
  build: 'Compiler depuis les sources',
  try: 'Créer un mini-compilateur',
  trail: 'Comment il se compile lui-même',
  stage: 'Étape',
  stages: [
    [
      'Partir de Rust',
      'Cargo compile AnTT, un assistant de preuve capable aussi d’exécuter des programmes. Cela nous permet de démarrer sans exécutable Rattle.',
    ],
    [
      'Le premier compilateur',
      'AnTT exécute un petit compilateur écrit en AnTT. Il traduit le code source du compilateur Rattle en un exécutable lent, sans le vérificateur de preuves.',
    ],
    [
      'Le compilateur complet',
      'Le premier exécutable compile à nouveau ce même code source. Cette fois, le résultat inclut le vérificateur de preuves. Rattle se compile désormais lui-même.',
    ],
    [
      'Gagner en vitesse',
      'Le compilateur complet produit une version de développement plus rapide. Elle peut encaisser les optimisations coûteuses de l’étape suivante.',
    ],
    [
      'Activer les optimisations',
      'Le compilateur de développement compile le même code source avec les optimisations O3. Garde ces octets pour la comparaison finale.',
    ],
    [
      'Comparer chaque octet',
      'Le compilateur optimisé recommence la même compilation. Lors de notre exécution, les étapes 4 et 5 ont produit exactement les mêmes octets.',
    ],
  ],
  record: 'Notre journal de compilation',
  jobs: 'Notre exécuteur GitHub à quatre fils n’a pas pu finir en une seule tâche. Nous avons limité le parallélisme et sauvegardé les étapes terminées sur trois tâches. La compilation a pris environ 6 heures et 25 minutes.',
  caution:
    'Les deux copies viennent d’une même exécution. Une autre machine peut produire des octets différents. Cette seule vérification ne suffit pas à établir que le compilateur est juste.',
  sources: ['Journal de compilation', 'Notes de workflow', 'Étapes du bootstrap', 'Hypothèses de confiance'],
  system: 'Ce dont tu auras besoin',
  needs:
    'Utilise Linux x86-64 avec AVX2. Pour la compilation depuis les sources, prévois 32 Gio de RAM et 4 à 6 heures sur 12 cœurs. Prévois un accès réseau et de l’espace disque pour la chaîne d’outils et les fichiers de compilation.',
  tools:
    'Installe Git, GCC, rustup, Bash 4.4 ou plus récent et GNU coreutils 8.31 ou plus récent. Pour l’exemple, installe Bazelisk sous le nom bazel. Le dépôt fige la version de Bazel.',
  warning:
    'Rattle est un aperçu de recherche. Travaille dans un bac à sable avec des exemples de confiance. Ne l’utilise ni en production ni sur du code non fiable.',
  upstream: 'Instructions de compilation du dépôt Rattle',
  install: 'Télécharger Bazelisk',
  commands: [
    [
      'Récupérer les sources exactes',
      'Pars d’un dossier vide. Clone tout le dépôt afin que les dossiers voisins antt et x86-model restent en place. Exécute les trois blocs dans la même session Bash.',
    ],
    [
      'Lancer le bootstrap',
      'Le sous-shell installe la cible pour la chaîne d’outils Rust d’AnTT. La compilation peut rester silencieuse pendant une heure. Attends qu’elle se termine sans erreur. Ton compilateur se trouvera dans build/rattle.',
    ],
    [
      'Prouver un programme et l’exécuter',
      'Reste dans le sous-dossier rattle. Bazel vérifie la logique et la bibliothèque standard à la première exécution. Le programme cat devrait te renvoyer hello.',
    ],
  ],
  copy: 'Copier les commandes',
  copied: 'Copié',
  manual: 'Commandes sélectionnées. Utilise l’action Copier de ton appareil.',
  tiny: 'Créer un mini-compilateur',
  demo: 'Essaie un langage qui ne connaît que les chiffres de 0 à 9, l’addition et la multiplication. Ce modèle pédagogique tourne ici dans ton navigateur. Le vrai compilateur Rattle tourne sous Linux.',
  expression: 'Expression',
  run: 'Compiler',
  compare: 'Essayer une autre',
  invalid: 'Alterne un chiffre et un opérateur. Utilise + ou *, avec au plus 12 chiffres au total.',
  explain: [
    ['Lire la source', 'Découpe-la en chiffres et en opérateurs. Ignore les espaces.'],
    [
      'Regrouper les termes',
      'Multiplie avant d’additionner. Les parenthèses montrent quelles opérations vont ensemble.',
    ],
    ['Émettre les instructions', 'Écris chaque paire d’entrées avant son opérateur. PUSH place un nombre sur la pile.'],
    [
      'Exécuter les instructions',
      'ADD ou MUL prend les deux derniers nombres et remet leur somme ou leur produit sur la pile. Le dernier nombre est la réponse.',
    ],
  ],
  result: 'Résultat',
  extend:
    'Essaie de changer l’ordre des opérateurs. Quelle instruction se déplace ? Pour construire ta propre version, commence par écrire les nombres et les opérateurs sur des cartes séparées, puis range-les dans l’ordre d’exécution.',
  next: 'Voir un vrai compilateur d’expressions en Rattle',
  evidence: 'Vérifier les preuves',
  browse: (n) =>
    `Explore ${n} cas enregistrés du cours, y compris des exemples que les outils doivent refuser. Ouvre un cas pour voir les entrées, le résultat attendu et ce qui s’est réellement passé.`,
  explore: 'Ouvrir l’Explorateur de preuves',
  report: 'Lire le rapport',
};
