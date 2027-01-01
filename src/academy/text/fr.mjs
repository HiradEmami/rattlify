// L’ordre des trois choix est important. Les indices des réponses sont dans ../model.js.
// Les exemples eux-mêmes restent dans le langage du programme.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Académie Rattlify',
  description:
    'Composez un parcours de leçons, partagez un devoir Rattle avec votre classe et imprimez les exercices ou un bilan.',
  open: 'Planifier un cours',
  intro: 'Choisissez un parcours, adaptez-le et donnez un seul lien à votre classe.',
  studentIntro: 'Lisez chaque leçon et résolvez les deux exercices. Rapportez votre bilan en classe.',
  home: 'Retour à Rattlify',
  language: 'Langue',
  theme: 'Basculer entre mode clair et sombre',
  help: 'Guide de classe',
  close: 'Fermer',
  noScript:
    'Activez JavaScript pour créer un devoir ou vérifier les réponses. Vous pouvez tout de même lire ces leçons.',
  badLink: 'Ce lien de devoir est incomplet ou invalide. Demandez un nouveau lien. Voici un parcours de départ.',
  guide: [
    [
      'Pour les enseignants',
      'Choisissez un parcours, puis ajoutez, retirez ou déplacez des leçons. Ajoutez la page aux favoris pour garder votre plan. Partagez le lien du devoir avec votre classe ou imprimez une fiche. Le corrigé dispose de son propre bouton d’impression.',
    ],
    [
      'Pour les élèves',
      'Ouvrez votre lien et lisez la leçon dans un nouvel onglet. Résolvez les exercices dans l’ordre de votre choix. Un indice apparaît après chaque erreur. Vous pouvez réessayer et relire chaque explication.',
    ],
    [
      'Rendre son travail',
      'Ouvrez votre bilan pour l’imprimer ou l’enregistrer en fichier texte. Remettez-le vous-même à votre enseignant. L’Académie n’a ni boîte de réception ni liste de classe. Tout le monde peut voir le corrigé : utilisez ces exercices pour vous entraîner.',
    ],
    [
      'Partager un ordinateur',
      'Le même parcours dans le même ordre retrouve la même progression dans ce navigateur si le stockage est actif. Enregistrez votre bilan et réinitialisez le devoir avant de céder l’ordinateur.',
    ],
  ],
  playlists: 'Parcours de leçons',
  topics: {
    contracts: 'Premiers contrats',
    arithmetic: 'Arithmétique sûre',
    loops: 'Raisonner sur les boucles',
    data: 'Données modifiées',
  },
  custom: 'Parcours personnalisé',
  assignment: 'Votre devoir',
  summary: (lessons, minutes) =>
    plural('fr', lessons, {
      one: lessons === 1 ? '1 leçon' : lessons + ' leçons',
      many: lessons + ' leçons',
      other: lessons + ' leçons',
    }) +
    ' · ' +
    2 * lessons +
    ' exercices · ~' +
    minutes +
    ' min',
  minutes: (n) => n + ' min',
  planning: 'Les durées incluent la lecture et environ quatre minutes par paire d’exercices.',
  add: 'Ajouter une leçon',
  earlier: (name) => 'Déplacer ' + name + ' plus tôt',
  later: (name) => 'Déplacer ' + name + ' plus tard',
  remove: (name) => 'Retirer ' + name,
  moved: (name, n) => name + ' est maintenant la leçon ' + n + '.',
  removed: (name) => name + ' retirée.',
  added: (name) => name + ' ajoutée.',
  preview: 'Vue élève',
  teacher: 'Vue enseignant',
  share: 'Partager le devoir',
  shareNote:
    'Envoyez ce lien à votre classe. Il conserve l’ordre des leçons. La progression reste dans le navigateur de chaque élève.',
  offline:
    'Ce lien ouvre le site public. Pour travailler hors ligne, ouvrez l’Académie depuis une copie locale de Rattlify et ajoutez la partie commençant par # à son adresse.',
  copy: 'Copier le lien',
  copied: 'Lien copié',
  fallback: 'Sélectionnez et copiez le lien à la main.',
  worksheet: 'Imprimer la fiche',
  sheetTitle: 'Fiche d’exercices',
  key: 'Corrigé',
  printKey: 'Imprimer le corrigé',
  who: 'Nom',
  date: 'Date',
  paperInstructions: 'Écrivez le nombre, entourez une réponse et expliquez votre raisonnement.',
  working: 'Raisonnement',
  disclaimer:
    'L’Académie vérifie les réponses par rapport à un corrigé fixe. Les exemples se suivent à la main. Aucun compilateur ne tourne ici.',
  read: 'Lire la leçon',
  readNewTab: 'Lire la leçon dans un nouvel onglet',
  progress: (n, total) => n + ' sur ' + total + ' exercices résolus',
  part: (n, total) => 'Leçon ' + n + ' sur ' + total,
  steps: ['1. Suivre', '2. Expliquer'],
  solved: 'Résolu',
  answer: 'Votre nombre',
  check: 'Vérifier',
  invalid: 'Saisissez un entier de 1 à 8 chiffres.',
  wrong: 'Réessayez.',
  correct: 'Exact !',
  next: 'Exercice suivant',
  report: 'Bilan de fin',
  printReport: 'Imprimer le bilan',
  download: 'Enregistrer en texte',
  complete: 'Devoir terminé',
  underway: 'En cours',
  first: (n) => n + ' réussi(s) du premier coup',
  tries: (n) =>
    plural('fr', n, { one: n === 1 ? '1 essai' : n + ' essais', many: n + ' essais', other: n + ' essais' }),
  reportNote:
    'Ce bilan enregistre l’entraînement dans ce navigateur. Enregistrez-le ou imprimez-le pour votre enseignant. Rien n’est envoyé automatiquement.',
  reset: 'Réinitialiser',
  confirm:
    'Effacer tous les essais de ce devoir dans ce navigateur ? Enregistrez d’abord votre bilan. Vos autres devoirs resteront intacts.',
  cancel: 'Garder mon travail',
  storage:
    'Ce navigateur n’a pas pu enregistrer la progression. Gardez l’onglet ouvert et enregistrez votre bilan avant de partir.',
  clearWarning:
    'Cet onglet a été réinitialisé. Le stockage du navigateur est bloqué, une ancienne progression pourrait donc réapparaître.',
  local:
    'La progression reste dans ce navigateur. Sur un ordinateur partagé, réinitialisez après avoir enregistré votre bilan.',

  // Une trace numérique et une question de raisonnement par leçon.
  exercises: {
    'first-contract': {
      goal: 'Suivre une branche et lire sa promesse.',
      trace: 'Quel nombre cette expression renvoie-t-elle ?',
      hint: '14 est-il plus petit que 9 ? Suivez la branche qui correspond à cette réponse.',
      result: '14 est plus grand que 9, donc la branche else renvoie x, soit 14.',
      ask: 'Quelle promesse décrit le résultat pour toute paire d’entrées ?',
      choices: [
        'Elle renvoie toujours x.',
        'Elle renvoie la plus grande valeur, ou leur valeur commune en cas d’égalité.',
        'Elle renvoie la plus petite valeur.',
      ],
      clue: 'Échangez les entrées, puis essayez deux nombres égaux. Quelle promesse résiste aux deux tests ?',
      why: 'Quand x est plus petit, la branche choisit y. Sinon x est au moins aussi grand que y, donc le résultat est toujours un maximum.',
    },
    requires: {
      goal: 'Trouver le dernier indice sûr.',
      trace: 'Les indices commencent à zéro. Quel est le plus grand indice qu’un appelant vérifié peut fournir ici ?',
      hint: 'Comptez les éléments, puis observez attentivement l’inégalité stricte.',
      result: 'La longueur est 4. Les indices autorisés sont 0, 1, 2 et 3.',
      ask: 'Un nouvel indice vient d’un utilisateur. Qui doit établir la précondition ?',
      choices: [
        'La fonction peut attendre d’avoir lu l’élément.',
        'Le contrat la testera à l’exécution.',
        'L’appelant doit établir la borne avant l’appel.',
      ],
      clue: 'La fonction peut s’appuyer sur la borne dès son démarrage.',
      why: 'Un appelant vérifié peut placer l’appel dans une branche qui teste l’indice. La condition de branche fournit alors le fait nécessaire.',
    },
    'weak-contracts': {
      goal: 'Trouver un cas manqué par la promesse.',
      trace:
        'La boutique doit accepter les commandes inférieures ou égales au plafond. Un bug change « inférieur ou égal » en « inférieur ». Quel montant le révèle ?',
      hint: 'Au-dessus du plafond, les deux versions refusent. En dessous, les deux acceptent.',
      result:
        'Seule l’égalité sépare les deux règles. Une commande de 80 devrait passer et la nouvelle règle la refuse.',
      ask: 'La flèche signifie « implique ». Quelle promesse supplémentaire exclut une boutique qui refuse toutes les commandes ?',
      choices: [
        'Toute commande dans le plafond doit être acceptée.',
        'Toute commande acceptée doit respecter le plafond.',
        'Toute commande au-dessus du plafond doit être refusée.',
      ],
      clue: 'Imaginez que accepted soit toujours false. Quelle phrase cette boutique enfreindrait-elle ?',
      why: 'La règle d’origine ne contraint que les commandes acceptées. L’implication inverse exige aussi l’acceptation dès que le montant convient.',
    },
    'every-plus': {
      goal: 'Remonter depuis la limite d’un type.',
      trace: 'Quelle est la plus grande valeur initiale de points qui laisse place au bonus dans un u8 ?',
      hint: 'Soustrayez le bonus de la plus grande valeur que le type peut contenir.',
      result: '238 + 17 atteint exactement 255. Un point de plus ferait passer la somme à 256.',
      ask: 'Quelle condition accepte chaque score de départ sûr et exclut chaque score risqué ?',
      choices: ['points est inférieur à 238.', 'points est au plus 238.', 'points est au plus 255.'],
      clue: 'Testez votre règle pour 238 et 239.',
      why: 'La première condition rejette un score sûr à la limite. La dernière accepte des scores qui déborderaient.',
    },
    'three-answers': {
      goal: 'Choisir comment gérer le dépassement.',
      trace: 'Le bouclage d’un u8 repart à 0 après 255. Quel nombre revient ?',
      hint: 'Un u8 a 256 valeurs possibles. Soustrayez un tour complet de la somme.',
      result: '249 + 12 vaut 261. Le bouclage retire 256 et laisse 5.',
      ask: 'Un enseignant veut signaler un score qui ne tient pas. Quelle stratégie convient ?',
      choices: [
        'Utiliser checked_add et signaler None.',
        'Utiliser wrapping_add et garder le résultat.',
        'Ignorer le bonus à chaque fois.',
      ],
      clue: 'L’enseignant doit distinguer un dépassement d’un petit score valide.',
      why: 'checked_add renvoie Some avec la somme quand elle tient, et None avertit l’enseignant qu’il faut intervenir.',
    },
    'average-practice': {
      goal: 'Récupérer une unité perdue dans une moyenne.',
      trace: 'La division entière arrondit vers le bas. Que renvoie réellement l’expression ?',
      hint: 'Arrondissez chaque division vers le bas avant d’additionner.',
      result: 'Les moitiés s’arrondissent à 4 et 6. Leur somme vaut 10, un de moins que la vraie moyenne 11.',
      ask: 'Pour des entiers naturels, quand faut-il ajouter 1 à cette expression pour obtenir la moyenne arrondie vers le bas ?',
      choices: [
        'Dès que l’une des entrées est paire.',
        'Dès qu’exactement une entrée est impaire.',
        'Dès que les deux entrées sont impaires.',
      ],
      clue: 'Une seule moitié perdue disparaît déjà à l’arrondi. Que deviennent deux moitiés ?',
      why: 'Chaque entrée impaire perd une demi-unité. Deux entrées impaires perdent une unité entière que la moyenne arrondie doit conserver.',
    },
    'why-invariants': {
      goal: 'Repérer ce qui reste fixe.',
      trace:
        'Une boucle déplace une pièce du plateau vers la boîte à chaque tour. Combien de pièces restent sur le plateau après cinq tours ?',
      hint: 'Le plateau commence avec 12 pièces et en perd une à chaque tour.',
      result: 'Le plateau contient 12 − 5 = 7 pièces et la boîte en contient 5.',
      ask: 'Quel fait reste vrai au départ et après chaque tour ?',
      choices: [
        'Le plateau est vide.',
        'La boîte contient plus de zéro pièce.',
        'Le plateau et la boîte contiennent ensemble 12 pièces.',
      ],
      clue: 'Vérifiez d’abord au départ. Essayez ensuite juste après avoir déplacé une seule pièce.',
      why: 'Un nombre baisse de 1 pendant que l’autre monte de 1. Leur somme reste 12, du début jusqu’à la fin.',
    },
    'count-loop': {
      goal: 'Suivre un compteur le long d’une liste.',
      trace: 'Démarrez count à 0. Que vaut count juste après avoir traité les trois premières mesures ?',
      hint: 'Une mesure de 10 est pile à la limite. Passe-t-elle un test strictement supérieur ?',
      result: 'Seul 11 passe parmi 11, 10 et 4. Le compteur vaut 1, avec deux autres valeurs valides encore à venir.',
      ask: 'Que pouvez-vous ajouter au compteur courant pour obtenir le total final à chaque étape ?',
      choices: [
        'Le nombre de valeurs non lues supérieures à 10.',
        'Le nombre de valeurs non lues.',
        'Le nombre de valeurs déjà lues.',
      ],
      clue: 'Essayez tout au début quand les valeurs non lues contiennent 10 et 4.',
      why: 'Chaque valeur correspondante passe une fois des valeurs non lues à count. Lire une valeur inférieure ou égale ne change aucune des deux parts.',
    },
    'while-measure': {
      goal: 'Montrer pourquoi une boucle s’arrête.',
      trace: 'Combien de tours restent juste après la quatrième incrémentation ?',
      hint: 'La boucle s’arrête quand i atteint 9. Trouvez la distance depuis sa valeur actuelle.',
      result: 'Après quatre tours, i vaut 4. Il faut encore 9 − 4 = 5 tours pour atteindre 9.',
      ask: 'Quel entier naturel diminue à chaque tour ?',
      choices: ['i', 'n − i', 'n + i'],
      clue: 'Gardez n fixe et imaginez augmenter i de un.',
      why: 'La distance restante commence à 9 et perd 1 à chaque tour. À 0, la condition de boucle est fausse.',
    },
    'old-new-now': {
      goal: 'Vérifier que les données intactes survivent.',
      trace: 'Les indices commencent à zéro. Après cette unique écriture, quelle valeur est à l’indice 2 ?',
      hint: 'L’écriture vise l’élément du milieu. Regardez le dernier élément de l’ancienne liste.',
      result: 'La liste devient [8, 4, 3]. La valeur à l’indice 2 reste 3.',
      ask: 'Pour cette entrée, quelle promesse exclut aussi d’écraser le premier et le dernier élément ?',
      choices: [
        'La nouvelle liste a une longueur de 3.',
        'Le nouvel élément du milieu vaut 4.',
        'La nouvelle liste est exactement [8, 4, 3].',
      ],
      clue: 'Un programme écrivant [0, 4, 0] tiendrait-il votre promesse ?',
      why: 'Une description exacte de la nouvelle liste protège les deux positions intactes autant que celle qui change.',
    },
    'mut-contracts': {
      goal: 'Lire une opération de pile à rebours.',
      trace: 'L’opérateur ++ concatène deux listes. Quel nombre pop doit-elle renvoyer ?',
      hint: 'Quel élément se trouve tout à la fin de l’ancienne liste ?',
      result: 'Le résultat occupe la dernière position de l’ancienne liste, donc ce doit être 6.',
      ask: 'Quelle liste doit rester après pop ?',
      choices: ['[8, 4]', '[4, 8]', '[4, 8, 6]'],
      clue: 'Ajoutez l’élément renvoyé à la fin de la liste choisie. Retrouvez-vous l’ordre et la longueur d’origine ?',
      why: 'Concaténer [4, 8] et [6] redonne exactement l’ancienne liste. L’équation fixe l’ordre des éléments restants.',
    },
    'invariants-models': {
      goal: 'Utiliser la règle d’ordre d’un type.',
      trace: 'La largeur d’un intervalle est high moins low. Quelle est la largeur de cet intervalle ?',
      hint: 'Mesurez l’écart entre les bornes. Des bornes égales donneraient zéro.',
      result: '18 − 5 vaut 13. La règle d’ordre empêche cette soustraction de descendre sous zéro.',
      ask: 'Une méthode laisse low à 5. Quelle nouvelle valeur de high violerait la règle ?',
      choices: ['4', '5', '7'],
      clue: 'La règle permet aux bornes d’être égales. Que se passe-t-il si high passe sous low ?',
      why: 'Un high de 4 exigerait 5 ≤ 4. Tout code qui crée ou modifie un intervalle doit préserver la règle d’ordre.',
    },
  },
};
