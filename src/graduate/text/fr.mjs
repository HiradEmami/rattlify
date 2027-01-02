export default {
  project: {
    title: 'Passez à un vrai projet',
    beta: 'Bêta · Testé sur macOS 27',
    intro:
      'Créez un minuteur pour le thé sur Mac. Avec Rattle, prouvez que le décompte est correct, puis testez séparément la fenêtre écrite en Rust.',
    setup:
      'Il vous faut un Mac avec puce Apple, Rust et les outils en ligne de commande de Xcode. La preuve nécessite aussi Docker Desktop.',
    question: 'Que se passe-t-il si le minuteur continue après zéro ?',
    answer:
      'Il tente de soustraire 1 de 0. Un compteur non signé ne peut pas stocker −1. Ne soustrayez 1 que s’il reste du temps.',
    open: 'Créer le minuteur (en anglais)',
  },
  title: 'Certificat de fin de cours',
  description: 'Validez les # objectifs des leçons pour obtenir votre certificat Rattlify.',
  open: 'Voir le certificat',
  goals: 'Objectifs des leçons',
  resume: 'Poursuivre le cours',
  ready: 'Vous avez terminé le cours !',
  name: 'Votre nom',
  privacy: 'Votre nom figure sur le certificat. Rattlify ne l’enregistre pas.',
  sample: 'Aperçu',
  heading: 'Certificat de réussite',
  award: 'Décerné à',
  statement: 'Pour avoir suivi les # leçons du cours de programmation en Rattle.',
  issued: 'Délivré le',
  record: 'Progression déclarée par l’élève',
  save: 'Télécharger',
  error: 'Échec du téléchargement. Essayez d’imprimer cette page.',
};
