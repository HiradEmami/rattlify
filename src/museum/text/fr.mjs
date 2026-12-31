// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Musée des bugs logiciels',
  description: 'Explore quatre pannes réelles. Modifie une entrée, romps une promesse et essaie une correction.',
  intro: 'Quatre pannes réelles. Peux-tu les détecter avec un contrat ?',
  open: 'Visiter le musée',
  home: 'Retour à Rattlify',
  language: 'Langue',
  theme: 'Basculer entre mode clair et sombre',
  share: 'Partager',
  close: 'Fermer',
  gallery: 'Choisis une pièce',
  exhibit: (n) => `Pièce ${n}`,
  run: 'À toi d’essayer',
  fail: 'Promesse rompue',
  pass: 'Promesse tenue',
  skip: 'Appel exclu',
  fix: 'Essayer une correction',
  undo: 'Annuler la correction',
  reset: 'Réinitialiser l’exemple',
  playground: 'Ouvrir dans le bac à sable',
  draft: 'Exemple du musée',
  next: 'Pièce suivante',
  first: 'Première pièce',
  decrease: 'Réduire l’entrée',
  increase: 'Augmenter l’entrée',
  tiny: 'Ces exemples simplifiés tournent dans le simulateur de Rattlify. Les systèmes d’origine utilisaient d’autres logiciels.',
  noScript: 'Active JavaScript pour essayer les contrats.',
  badLink: 'Ce lien vers une pièce est invalide. La visite commence ici.',
  shareTitle: 'Partager cette pièce',
  shareNote: 'Le lien ouvre cette pièce avec la même entrée et le même code. Tes tampons restent dans ce navigateur.',
  copy: 'Copier le lien',
  copied: 'Copié',
  fallback: 'Sélectionne le lien et copie-le manuellement.',
  ticket: 'Billet du musée',
  stamps: (n, total) => `Tampons — ${n} sur ${total}`,
  earned: 'Tampon obtenu',
  unearned: 'À obtenir',
  hint: 'Romps la promesse, puis répare-la avec la même entrée pour obtenir un tampon.',
  complete: 'Visite terminée !',
  finale: 'Tu as repéré les quatre bugs. Chaque tampon représente un cas que tu as testé et corrigé.',
  print: 'Imprimer le billet',
  revisit: 'Retour aux pièces',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Dépassement de capacité d’un entier',
      title: 'Un nombre trop grand',
      history:
        'Lors du premier vol d’Ariane 5, une valeur a dépassé la plage d’un entier signé sur 16 bits. La même erreur de conversion a arrêté les deux centrales inertielles.',
      source: 'Enquête sur le vol 501 (PDF)',
      label: 'Quantité au-delà de 32 700',
      fail: (n, result) =>
        `32 700 + ${n} = ${Number(result).toLocaleString('fr')}. Le plus grand entier signé sur 16 bits est 32 767. Essaie 67.`,
      skip: (n) =>
        `La nouvelle précondition exclut ${(32700 + n).toLocaleString('fr')} avant la conversion. Il faut encore une solution de repli ou un type plus large pour le code appelant.`,
      pass: (n, result) =>
        `Le résultat est ${Number(result).toLocaleString('fr')}. Il tient dans le type. Dépasse 67 pour franchir la limite.`,
      note: 'On calcule la valeur en u64 et on ne modélise que la limite supérieure de la conversion.',
    },
    mars: {
      name: 'Sonde Mars Climate Orbiter',
      topic: 'Unités incompatibles',
      title: 'Une conversion oubliée',
      history:
        'Le logiciel au sol envoyait les impulsions des propulseurs en livres-force secondes. La navigation attendait des newtons-secondes et a sous-estimé l’effet d’un facteur d’environ 4,45. La NASA a perdu la sonde.',
      source: 'Rapport de la NASA sur l’accident (PDF)',
      label: 'Impulsion en lbf·s',
      fail: (n, result, want) =>
        `Lire ${n} lbf·s comme ${result} N·s donne une impulsion trop faible. Le modèle attend ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Zéro est identique dans les deux unités. Essaie une impulsion positive pour voir la différence.'
          : `La fonction convertit désormais ${n} lbf·s en environ ${want} N·s. Les unités concordent.`,
      note: 'On approche le facteur par 445 / 100 et on utilise des multiples de 20 pour éviter tout arrondi dans le modèle.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Jour bissextile',
      title: 'La date qui n’existait pas',
      history:
        'Le 29 février 2012, Azure a ajouté un an pour fixer la date d’expiration d’un certificat. Le 29 février 2013 n’existait pas. L’erreur a perturbé le service.',
      source: 'Rapport d’incident de Microsoft',
      label: 'Jour de février 2012',
      fail: () => `Reporter le jour 29 en 2013 donne une date invalide. Ce mois de février ne comptait que 28 jours.`,
      pass: (n, result) =>
        n === 29
          ? 'Le modèle utilise le 28 février 2013, dernier jour valide du mois.'
          : `Le ${result} février existe les deux années. Essaie le 29.`,
      note: 'On a choisi le dernier jour valide. Une autre règle d’expiration pourrait retenir le 1er mars.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Limite de capacité',
      title: 'Trop peu de serveurs en service',
      history:
        'Pendant une maintenance dans le nord de la Virginie, une saisie erronée a mis hors ligne plus de serveurs que prévu. Deux sous-systèmes de S3 ont dû redémarrer, interrompant le service.',
      source: 'Rapport d’incident d’AWS',
      label: 'Serveurs à mettre hors ligne',
      fail: (n, result) =>
        `Si on met ${n} serveurs sur 12 hors ligne, il en reste ${result}. Cet exemple en exige au moins 4 en service.`,
      pass: (n, result) =>
        `Le groupe garde ${result} serveurs sur 12 en service. Essaie d’en mettre plus de 8 hors ligne.`,
      skip: (n) =>
        `La précondition bloque la demande de mise hors ligne de ${n} serveurs. Le code appelant doit en laisser au moins 4 sur 12 en ligne.`,
      note: 'Les nombres de serveurs sont indicatifs. Après l’incident, AWS a ajouté des contrôles de capacité minimale.',
    },
  },
};
