// Questions du diagnostic gratuit. Réponses : Oui = 2 points, Parfois = 1, Non = 0.
export const questions = [
  { id: 'poches', q: "Séparez-vous l'argent du commerce et l'argent de la famille ?", conseil: "Séparer l'argent du commerce et celui de la famille" },
  { id: 'cahier', q: 'Notez-vous vos ventes et vos dépenses chaque jour ?', conseil: 'Noter ventes et dépenses chaque jour dans un cahier de caisse' },
  { id: 'caisse', q: 'Comptez-vous votre caisse chaque soir ?', conseil: 'Compter la caisse chaque soir et la comparer au cahier' },
  { id: 'benefice', q: 'Connaissez-vous votre bénéfice du mois ?', conseil: 'Calculer votre bénéfice chaque mois' },
  { id: 'marges', q: 'Connaissez-vous votre marge sur chaque produit ?', conseil: 'Calculer votre marge sur chaque produit' },
  { id: 'stock', q: 'Faites-vous régulièrement un inventaire de votre stock ?', conseil: 'Faire un inventaire régulier de votre stock' },
  { id: 'credits', q: 'Notez-vous les crédits accordés aux clients et vos dettes ?', conseil: 'Suivre les crédits clients et vos dettes' },
  { id: 'regle', q: 'Votre commerce est-il en règle (documents, NIF, impôts) ?', conseil: 'Mettre votre commerce en règle' },
];
export const niveaux = [
  { max: 5, titre: 'Votre gestion est à construire', texte: "Pas d'inquiétude : tout commerçant commence quelque part. Deux gestes suffisent pour démarrer : un cahier de caisse et deux poches séparées." },
  { max: 11, titre: 'Vous êtes en bonne voie', texte: 'Vous avez déjà de bonnes bases. Quelques points à sécuriser vous feront gagner en clarté et en bénéfice.' },
  { max: 16, titre: 'Votre gestion est solide', texte: "Bravo. L'étape suivante : piloter avec un tableau de bord et chercher à faire grandir vos marges." },
];
