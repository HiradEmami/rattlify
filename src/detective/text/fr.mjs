export default {
  title: 'Détective Rattle',
  description: 'Trois hypothèses expliquent la scène du crime. Fais des tests pour prouver quel bug a causé la panne.',
  play: 'Enquêter',
  cases: 'Dossiers',
  input: 'Entrée',
  expected: 'Attendu',
  observed: 'Observé',
  choose: 'Choisis un test',
  run: 'Lancer le test',
  theories: 'Tes hypothèses',
  forecast: 'Prédictions pour',
  submit: 'Clore l’affaire',
  next: 'Dossier suivant',
  script: {
    tests: 'Tests',
    misses: 'Fausses pistes',
    logged: 'Déjà testé',
    open: 'Plusieurs hypothèses restent possibles. Teste une entrée qui donne des prédictions différentes.',
    conflict: 'Ce test exclut ton hypothèse.',
    predicted: 'Prédiction',
    solvedTitle: 'Affaire résolue !',
    finished: 'Les six affaires sont résolues !',
    unknown: 'Dossier inconnu. Voici le premier.',
    files: {
      bell: {
        name: 'La cloche muette',
        story:
          'La cloche du train doit sonner dès 4 passagers. Elle est restée muette. 1 signifie qu’elle sonne, 0 qu’elle se tait.',
        theories: [
          'Elle attend au moins 6 passagers.',
          'Il lui faut plus de 4 passagers.',
          'Elle sonne uniquement pour 5 passagers.',
        ],
        hint: 'Essaie 5 passagers, puis un groupe plus grand.',
        fix: 'Le cas limite a été oublié. Inclus 4 dans la condition.',
      },
      gold: {
        name: 'La pépite disparue',
        story:
          'La balance doit afficher le poids de la plus lourde des trois pépites. Elle a indiqué un poids plus faible.',
        theories: [
          'Elle compare seulement les deux premières.',
          'Elle prend toujours la première.',
          'Elle prend toujours la deuxième.',
        ],
        hint: 'Fais en sorte que la première soit plus lourde, puis la deuxième.',
        fix: 'La troisième pépite a été oubliée. Compare-la à la plus lourde des deux premières.',
      },
      fare: {
        name: 'Une pièce en moins',
        story: 'On calcule le prix moyen de deux trajets en arrondissant à l’entier inférieur. Il manque une pièce.',
        theories: [
          'La moyenne est arrondie au nombre pair inférieur ou égal.',
          'Si au moins un prix est impair, une pièce est retirée de la moyenne arrondie.',
          'Chaque prix est divisé par deux séparément et les fractions sont perdues.',
        ],
        hint: 'Compare deux prix impairs avec une paire qui n’en contient qu’un.',
        fix: 'Deux moitiés perdues font une pièce entière. Garde les restes jusqu’à la fin.',
      },
      flood: {
        name: 'L’alerte de crue',
        story: 'L’alarme compte les mesures strictement supérieures à 5. Elle en a compté trop.',
        theories: [
          'Elle compte toutes les mesures.',
          'Elle commence à 1.',
          'Elle compte aussi les mesures égales à 5.',
        ],
        hint: 'Essaie deux mesures de 5, puis ajoute une mesure inférieure à 5.',
        fix: 'Une mesure de 5 a été comptée. Seules les valeurs supérieures comptent.',
      },
      seat: {
        name: 'Le billet 7',
        story:
          'La contrôleuse cherche la première case qui contient le billet 7. Les cases commencent à 0. Le lecteur l’a envoyée trop loin.',
        theories: [
          'Il indique la dernière occurrence.',
          'Il numérote les cases à partir de 1.',
          'Il indique toujours la dernière case.',
        ],
        hint: 'Cherche deux billets 7 suivis d’un autre numéro.',
        fix: 'Une occurrence ultérieure a remplacé la première. Arrête la recherche dès le premier 7.',
      },
      swap: {
        name: 'Les sacoches jumelles',
        story: 'Deux sacoches devaient échanger leurs charges. Elles ont fini avec le même poids.',
        theories: [
          'Les deux reçoivent la charge la plus lourde.',
          'Les deux reçoivent la charge initiale de la seconde.',
          'Les deux reçoivent toujours 7.',
        ],
        hint: 'Essaie une première sacoche plus lourde. Puis prends une seconde sacoche de moins de 7.',
        fix: 'La première charge a été écrasée. Garde les deux valeurs initiales avant l’échange.',
      },
    },
  },
};
