import { site } from '../data/site.js';

// Lien WhatsApp avec message prérempli. Sans numéro, renvoie vers la page Contact.
export function wa(message = 'Bonjour Cabinet TT, je vous écris depuis votre site.') {
  if (!site.whatsapp) return '/contact/';
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function fcfa(n) {
  return n.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ') + ' FCFA';
}
