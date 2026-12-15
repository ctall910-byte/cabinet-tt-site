// Produits de la boutique Chariow (état au 15 décembre 2026).
// Les prix sont ceux affichés sur Chariow : en cas de changement sur Chariow, les modifier ici aussi.
// prixBarre : ancien prix (promotion) ; prixLibre : prix minimum quand l'acheteur choisit son prix ;
// gratuit : true = page Ressources gratuites ; prix null = « Bientôt disponible ».
// lien : lien direct du produit sur Chariow (sinon le bouton ouvre la boutique) ; image : ex. '/images/produits/xxx.jpg'
export const produits = [
  { type: 'ebook', titre: 'La boîte à outils du comptable', texte: '5 ebooks SYSCOHADA, un classeur Excel de 9 feuilles et 6 modèles Word, avec exemples en FCFA.', prix: 1500, prixBarre: 4000 },
  { type: 'ebook', titre: 'Comptabilité simple pour commerçants et artisans', texte: 'Cahier de caisse, marges, trésorerie et tableau de bord, avec 7 fiches pratiques.', prix: 2800, prixBarre: 5500 },
  { type: 'ebook', titre: 'Gestion financière simplifiée (Excel + guide)', texte: 'Un classeur Excel de 20 onglets et un guide pas à pas pour suivre vos opérations, vos impayés et vos marges.', prix: 16900, prixBarre: 20000 },
  { type: 'ebook', titre: 'Mon dossier de microcrédit', texte: 'Préparer, présenter et rembourser un microcrédit au Mali : 72 pages et 7 fiches pratiques.', prix: 6200, prixBarre: 9000 },
  { type: 'ebook', titre: 'Je crée mon entreprise, en règle', texte: 'Le guide pour créer son entreprise au Mali pas à pas, avec 7 fiches pratiques et un plan des 30 premiers jours.', prix: 2800, prixBarre: 5500 },
  { type: 'ebook', titre: 'Petit salaire, grande maîtrise', texte: 'Gérer son argent et épargner dès 500 FCFA par jour : la méthode 60-25-15 et 6 fiches pratiques.', prix: 2800, prixBarre: 5500 },
  { type: 'ebook', titre: 'Gère ton business sans te noyer dans la paperasse', texte: 'Un tableau de bord simple, 5 minutes par jour, avec annexes et 4 cas pratiques en FCFA.', prix: 2900, prixBarre: 6000 },
  { type: 'ebook', titre: 'Reprenez le contrôle de votre temps', texte: 'Un guide de 36 pages pour savoir où passent vos heures et vous concentrer sur l’essentiel.', prixLibre: 600 },
  { type: 'ebook', gratuit: true, titre: "Le dico de l'entrepreneur", texte: '55 termes financiers expliqués simplement, avec un exemple en FCFA pour chacun. 59 pages.' },
  { type: 'ebook', gratuit: true, titre: 'Sépare ton argent, sauve ton business', texte: "La méthode des 2 poches pour ne plus mélanger l'argent du commerce et celui de la famille." },
  { type: 'solution', titre: 'Technote', texte: 'Application pour les enseignants : suivre ses classes et ses notes simplement.', prix: null },
  { type: 'solution', titre: 'Ne ka Djaté', texte: 'Comptabilité simplifiée pour petits commerces : ventes, dépenses et bénéfice.', prix: null },
];
