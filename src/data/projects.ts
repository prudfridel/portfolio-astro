export type Phone = { shot: string; model: 'iphone' | 'redmi'; bar?: string };
export type Scene = { laptop?: string; phones?: Phone[]; facts?: [string, string][] };
export type Project = { id: string; n: string; kind: string; status: string; tone: string; group: 'Mobile' | 'Web et plateformes'; d: string[]; stack: string[]; link?: { label: string; href: string }; team?: boolean; scene: Scene };

export const projects: Project[] = [
  { id: 'flashcar', n: 'FlashCar', kind: 'Application mobile de gestion de véhicules', status: 'En production', tone: 'blue', group: 'Mobile',
    d: ['Packs mensuels, vente et paiement des véhicules avec KkiaPay et FedaPay, factures normalisées via e-MECeF.', 'De l’analyse du besoin à la mise en production.'],
    stack: ['Flutter', 'Laravel', 'KkiaPay', 'FedaPay', 'e-MECeF'],
    link: { label: 'Voir sur Google Play', href: 'https://play.google.com/store/apps/details?id=com.flashcar.mobile' },
    scene: { phones: [{ shot: 'flashcar-factures', model: 'redmi', bar: '#f6921e' }] } },
  { id: 'electronic', n: 'Electronic-Making', kind: 'Boutique en ligne', status: 'En production', tone: 'rose', group: 'Web et plateformes',
    d: ['Boutique d’électronique au Bénin : 279 produits, panier, paiement en ligne, tableau de bord d’administration et portail partenaires.', 'Paiements KkiaPay, FedaPay et Stripe. Application installable avec notifications push.'],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'KkiaPay', 'FedaPay', 'Stripe'], link: { label: 'electronicmaking.com', href: 'https://electronicmaking.com' },
    scene: { laptop: 'electronic-products-web', phones: [{ shot: 'electronic-products-mobile', model: 'iphone' }, { shot: 'electronic-making-mobile', model: 'redmi' }] } },
  { id: 'flashcar-importateur', n: 'FlashCar Importateur', kind: 'Application mobile pour les importateurs de véhicules', status: 'Développé', tone: 'orange', group: 'Mobile',
    d: ['Stock de véhicules, prix de revient, manifestes, journal, factures et membres, depuis le téléphone.', 'Les données restent consultables hors ligne grâce au cache local.'],
    stack: ['Flutter', 'Cubit', 'Hive', 'Laravel', 'PostgreSQL'],
    scene: { phones: [{ shot: 'flashcar-imp-vehicules', model: 'redmi', bar: '#f6921e' }, { shot: 'flashcar-imp-accueil', model: 'iphone', bar: '#f6921e' }, { shot: 'flashcar-imp-revient', model: 'redmi', bar: '#f6921e' }] } },
  { id: 'gestferme', n: 'GestFerme', kind: 'Gestion de fermes avicoles', status: 'Publié', tone: 'green', group: 'Mobile', team: true,
    d: ['Lots de volailles et d’œufs, stocks, ventes, caisse, traitements et facturation e-MECeF, pensé pour fonctionner hors ligne.', 'Un dashboard web d’administration accompagne l’application.'],
    stack: ['Flutter', 'Cubit', 'Hive', 'Vue.js', 'KkiaPay', 'e-MECeF'],
    link: { label: 'Voir sur Google Play', href: 'https://play.google.com/store/apps/details?id=com.gestionferme.waouhmonde' },
    scene: { phones: [{ shot: 'gestferme-accueil', model: 'redmi', bar: '#006a34' }] } },
  { id: 'tinwin', n: 'TinWin Linwin', kind: 'Gestion des finances personnelles', status: 'Publié', tone: 'green', group: 'Mobile', team: true,
    d: ['Recettes, dépenses, budgets, prêts et emprunts, avec des statistiques visuelles.', 'Les données restent sur le téléphone et l’application marche sans connexion.'],
    stack: ['Flutter', 'Hive', 'NestJS', 'Prisma', 'KkiaPay'],
    link: { label: 'Voir sur Google Play', href: 'https://play.google.com/store/apps/details?id=com.tinwin.linwin' },
    scene: { phones: [{ shot: 'tinwin-intro', model: 'iphone' }, { shot: 'tinwin-budget', model: 'redmi', bar: '#047026' }, { shot: 'tinwin-budgets', model: 'iphone', bar: '#047026' }] } },
  { id: 'recensement', n: 'Recensement Grand Nokoué', kind: 'Recensement des parcelles en zones humides', status: 'En cours', tone: 'blue', group: 'Mobile', team: true,
    d: ['Déclaration d’une parcelle depuis le téléphone, récépissé et suivi du dossier.', 'Un back-office web permet de traiter les déclarations.'],
    stack: ['Flutter', 'NestJS', 'Prisma', 'PostgreSQL', 'Vue.js'],
    scene: { phones: [{ shot: 'recensement-actus', model: 'redmi' }, { shot: 'recensement-accueil', model: 'iphone', bar: '#0a3764' }, { shot: 'recensement-npi', model: 'redmi' }] } },
  { id: 'hirondelle', n: 'Hirondelle', kind: 'Annuaire communautaire privé', status: 'Publié', tone: 'blue', group: 'Mobile', team: true,
    d: ['Application d’une amicale : annuaire des membres, actualités et événements.'],
    stack: ['Flutter', 'Dio', 'Hive', 'FastAPI'],
    link: { label: 'Voir sur Google Play', href: 'https://play.google.com/store/apps/details?id=com.amicale.hirondelle' },
    scene: { phones: [{ shot: 'hirondelle-accueil', model: 'iphone' }] } },
  { id: 'allomecano', n: 'ALLO MECANO', kind: 'Trouver un garage et contacter un garagiste', status: 'Publié', tone: 'green', group: 'Mobile', team: true,
    d: ['Localisation des garages à proximité et mise en contact avec les garagistes en cas de panne.', 'Un espace dédié permet aux garagistes de gérer leur garage et leurs demandes.'],
    stack: ['Application mobile', 'Géolocalisation'],
    link: { label: 'Voir sur Google Play', href: 'https://play.google.com/store/apps/details?id=com.allo_mecano.mon_garagistes' },
    scene: { phones: [{ shot: 'allomecano-accueil', model: 'iphone', bar: '#14335c' }, { shot: 'allomecano-garage', model: 'redmi' }] } },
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
