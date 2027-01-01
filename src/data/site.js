import contact from './contact.json';

// Informations générales du site. Les coordonnées sont dans contact.json.
export const site = {
  nom: 'Cabinet TT',
  slogan: 'Gérer · Investir · Grandir',
  description: 'Le Cabinet TT accompagne les petits commerçants et entrepreneurs du Mali : formation, régularisation fiscale, gestion et solutions digitales.',

  // Coordonnées : modifiables dans le panneau /admin (fichier contact.json)
  whatsapp: contact.whatsapp,
  telephones: contact.telephones,
  email: contact.email,
  emailSecondaire: contact.emailSecondaire,
  adresse: contact.adresse,
  horaires: contact.horaires,
  reseaux: { tiktok: contact.tiktok, facebook: contact.facebook },
  boutique: contact.boutique,
  photo: contact.photo,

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
    { titre: 'Solutions digitales', texte: "Ne ka Djaté, TeachNote et d'autres outils simples.", href: '/solutions/', lien: 'Découvrir' },
    { titre: 'Boutique', texte: 'Guides et outils Excel à télécharger, payés sur Chariow.', href: '/boutique/', lien: 'Aller à la boutique' },
    { titre: 'Ressources gratuites', texte: 'Modèles et fiches pratiques à télécharger.', href: '/ressources/', lien: 'Télécharger' },
  ],

  categoriesBlog: ['Gestion du commerce', 'Fiscalité et régularisation', 'Entrepreneuriat', 'Outils et solutions digitales', 'Réflexions et mindset'],
};
