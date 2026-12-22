export type Scene = { laptop?: string; phones?: string[]; facts?: [string, string][] };
export type Project = { id: string; n: string; kind: string; status: string; tone: string; group: 'Mobile' | 'Web et plateformes'; d: string[]; stack: string[]; link?: { label: string; href: string }; scene: Scene };

export const projects: Project[] = [
  { id: 'flashcar', n: 'FlashCar', kind: 'Application mobile de gestion de véhicules', status: 'En production', tone: 'blue', group: 'Mobile',
    d: ['Packs mensuels, vente et paiement des véhicules avec KkiaPay et FedaPay, factures normalisées via e-MECeF.', 'Réalisé seul, de l’analyse du besoin à la mise en production.'],
    stack: ['Flutter', 'Laravel', 'KkiaPay', 'FedaPay', 'e-MECeF'],
    scene: { facts: [['Application', 'Flutter'], ['API', 'Laravel'], ['Paiement', 'KkiaPay, FedaPay'], ['Facturation', 'e-MECeF']] } },
  { id: 'electronic', n: 'Electronic-Making', kind: 'Boutique en ligne', status: 'En production', tone: 'rose', group: 'Web et plateformes',
    d: ['Boutique d’électronique au Bénin : 279 produits, panier, paiement en ligne, tableau de bord d’administration et portail partenaires.', 'Paiements KkiaPay, FedaPay et Stripe. Application installable avec notifications push.'],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'KkiaPay', 'FedaPay', 'Stripe'], link: { label: 'electronicmaking.com', href: 'https://electronicmaking.com' },
    scene: { laptop: 'electronic-products-web', phones: ['electronic-products-mobile'] } },
];

export const jobs = [
  { t: 'Développeur web et mobile', o: 'WAOUH MONDE (ITA), Calavi', p: 'Septembre 2024 à aujourd’hui', l: ['ALLO MECANO : localisation de garages à proximité et mise en contact avec les garagistes en cas de panne.', 'TINWINLINWIN : application de gestion financière personnelle.', 'Nomba : mise à jour des numéros.', 'PISJ (Plateforme d’Information et de Signalisation Judiciaire) : gestion des rôles et des droits d’accès.', 'GEST FERME : module utilisateurs.'] },
  { t: 'Stagiaire en développement mobile', o: 'RAB TECH, Ste Rita', p: '27 mai au 16 août 2024', l: ['Apprentissage de Flutter et d’Ionic, application mobile de test pour la location de voitures.'] },
  { t: 'Stagiaire en développement web', o: 'TASKBAR, Dékoungbé', p: 'Février à avril 2024', l: ['Apprentissage de Laravel et de NestJS.'] },
  { t: 'Stagiaire, Direction des Systèmes d’Information', o: 'Ministère du Développement et de la Coordination de l’action gouvernementale, Cotonou', p: '20 février au 19 mai 2023 (stage de Licence)', l: [] },
];
export const skills: [string, string][] = [
  ['Mobile', 'Flutter, Dart, appels aux API Android en Kotlin, notions de Kotlin Multiplatform et Compose Multiplatform'],
  ['Données', 'API REST, cache local SQLite, hors ligne et synchronisation'],
  ['Paiement et facturation', 'KkiaPay, FedaPay, Stripe, e-MECeF'],
  ['Back-end', 'Laravel, NestJS, Spring Boot, PostgreSQL, MySQL'],
  ['Web', 'React, Next.js, TypeScript, Vue.js, Angular'],
  ['Outils', 'Git, GitHub, GitHub Actions, tests unitaires, Vercel'],
];
