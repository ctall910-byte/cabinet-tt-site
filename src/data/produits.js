// Produits de la boutique Chariow (état au 15 décembre 2026).
// Les prix sont ceux affichés sur Chariow : en cas de changement sur Chariow, les modifier ici aussi.
// prixBarre : ancien prix (promotion) ; prixLibre : prix minimum quand l'acheteur choisit son prix ;
// gratuit : true = page Ressources gratuites ; statut : texte affiché quand le produit n'est pas encore disponible.
// lien : lien direct du produit sur Chariow (sinon le bouton ouvre la boutique).
const cdn = (f) => `https://images.chariowcdn.com/cdn-cgi/image/format=auto,onerror=redirect,quality=medium-high,slow-connection-quality=50/https://assets.chariowcdn.com/assets/store_2txol4fnh9oj/${f}`;

export const produits = [
  { type: 'ebook', titre: 'La boîte à outils du comptable', texte: '5 ebooks SYSCOHADA, un classeur Excel de 9 feuilles et 6 modèles Word, avec exemples en FCFA.', prix: 1500, prixBarre: 4000, image: cdn('fGF3l4lsWmqBGnru4c2qvJzo2sUiDVNqwEs7MgIi.jpg') },
  { type: 'ebook', titre: 'Comptabilité simple pour commerçants et artisans', texte: 'Cahier de caisse, marges, trésorerie et tableau de bord, avec 7 fiches pratiques.', prix: 2800, prixBarre: 5500, image: cdn('rsdt4rg6viRViwFjnVEmfU5RdJhrhocUbN8y5zSv.jpg') },
  { type: 'ebook', titre: 'Gestion financière simplifiée (Excel + guide)', texte: 'Un classeur Excel de 20 onglets et un guide pas à pas pour suivre vos opérations, vos impayés et vos marges.', prix: 16900, prixBarre: 20000, image: cdn('9e4eQbsITfL6YATegKlyWSENpZM455P3Gt7raSBb.jpg') },
  { type: 'ebook', titre: 'Mon dossier de microcrédit', texte: 'Préparer, présenter et rembourser un microcrédit au Mali : 72 pages et 7 fiches pratiques.', prix: 6200, prixBarre: 9000, image: cdn('Us6NW38655ZnfFRzuqoi41EHbEmAZgJfy23ifBLk.jpg') },
  { type: 'ebook', titre: 'Je crée mon entreprise, en règle', texte: 'Créer son entreprise au Mali pas à pas, avec 7 fiches pratiques et un plan des 30 premiers jours.', prix: 2800, prixBarre: 5500, image: cdn('AQGFkq4sss1rzEJighDi0wVllJAQWhKVLd7dZCYE.jpg') },
  { type: 'ebook', titre: 'Petit salaire, grande maîtrise', texte: 'Gérer son argent et épargner dès 500 FCFA par jour : la méthode 60-25-15 et 6 fiches pratiques.', prix: 2800, prixBarre: 5500, image: cdn('h6O9B0wV0mZlOSpu1kNiW6zbJVYQdsrg6j8ez0ZB.jpg') },
  { type: 'ebook', titre: 'Gère ton business sans te noyer dans la paperasse', texte: 'Un tableau de bord simple, 5 minutes par jour, avec annexes et 4 cas pratiques en FCFA.', prix: 2900, prixBarre: 6000, image: cdn('st5piUpFZjkY0m1MTC24wspUb1by6dUboGfCipan.jpg') },
  { type: 'ebook', titre: 'Reprenez le contrôle de votre temps', texte: 'Un guide de 36 pages pour savoir où passent vos heures et vous concentrer sur l’essentiel.', prixLibre: 600, image: cdn('j2rdG6Vnso91Kro665LRMy9eoGy2xVvUadGnZrx1.jpg') },
  { type: 'ebook', gratuit: true, titre: "Le dico de l'entrepreneur", texte: '55 termes financiers expliqués simplement, avec un exemple en FCFA pour chacun. 59 pages.', image: cdn('5OxsLPgbpo7uI3aFrJYawbFwhEZJh7qHNPWuQz0x.jpg') },
  { type: 'ebook', gratuit: true, titre: 'Sépare ton argent, sauve ton business', texte: "La méthode des 2 poches pour ne plus mélanger l'argent du commerce et celui de la famille.", image: cdn('ncbGFHAfkKBBCDiNyPFKfDHopWAoI5eK2wnQ3G4s.jpg') },
  { type: 'solution', titre: 'TeachNote', texte: 'Application pour les enseignants : suivre ses classes et ses notes simplement.', statut: 'En développement', image: '/images/produits/technote.png', logo: true },
  { type: 'solution', titre: 'Ne ka Djaté', texte: 'Comptabilité simplifiée pour petits commerces : ventes, dépenses et bénéfice.', statut: 'En développement', image: '/images/produits/neka-djate.png', logo: true },
];
