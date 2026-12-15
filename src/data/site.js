// Informations générales du site. À remplir ici une seule fois.
export const site = {
  nom: 'Cabinet TT',
  slogan: 'Gérer · Investir · Grandir',
  description: 'Le Cabinet TT accompagne les petits commerçants et entrepreneurs du Mali : formation, régularisation fiscale, gestion et solutions digitales.',

  // À REMPLACER : coordonnées (laisser vide tant qu'on ne les a pas)
  whatsapp: '',   // numéro avec indicatif, sans + ni espaces (ex. 223XXXXXXXX)
  telephone: '',
  email: '',
  adresse: '',
  reseaux: { tiktok: '', facebook: '' },  // liens complets
  boutique: 'https://cabinet-tt.mychariow.com',   // boutique Chariow

  menu: [
    { href: '/formations/', label: 'Formations' },
    { href: '/fiscalite/', label: 'Régularisation' },
    { href: '/gestion/', label: 'Gestion' },
    { href: '/solutions/', label: 'Solutions digitales' },
    { href: '/boutique/', label: 'Boutique' },
    { href: '/blog/', label: 'Blog' },
    { href: '/a-propos/', label: 'À propos' },
    { href: '/contact/', label: 'Contact' },
  ],
  pied: [
    { href: '/ressources/', label: 'Ressources gratuites' },
    { href: '/diagnostic/', label: 'Diagnostic gratuit' },
    { href: '/faq/', label: 'Questions fréquentes' },
    { href: '/liens/', label: 'Tous nos liens' },
  ],

  // Les grands domaines (accueil et bandeau défilant)
  domaines: [
    { titre: 'Formations', texte: 'Apprenez à mieux tenir votre commerce, à votre rythme.', href: '/formations/', lien: 'Voir les formations' },
    { titre: 'Régularisation fiscale et légale', texte: 'Mise en règle, démarches et documents à fournir.', href: '/fiscalite/', lien: 'Être en règle' },
    { titre: 'Accompagnement en gestion', texte: 'Tenir vos comptes, séparer votre argent, suivre votre rentabilité.', href: '/gestion/', lien: 'Mieux gérer' },
    { titre: 'Solutions digitales', texte: "Ne ka Djaté, Technote et d'autres outils simples.", href: '/solutions/', lien: 'Découvrir' },
    { titre: 'Boutique', texte: 'Guides et outils Excel à télécharger, payés sur Chariow.', href: '/boutique/', lien: 'Aller à la boutique' },
    { titre: 'Ressources gratuites', texte: 'Modèles et fiches pratiques à télécharger.', href: '/ressources/', lien: 'Télécharger' },
  ],

  categoriesBlog: ['Gestion du commerce', 'Fiscalité et régularisation', 'Entrepreneuriat', 'Outils et solutions digitales', 'Réflexions et mindset'],
};
