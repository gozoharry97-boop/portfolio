/**
 * Infos générales du site. C'est ici qu'on change l'e-mail, LinkedIn, le CV…
 */
export const site = {
  nom: 'Harry Gozo',
  url: 'https://harrygozo.pages.dev', // ← à remplacer par ton nom de domaine (aussi dans astro.config.mjs)
  email: 'gozoharry97@gmail.com',
  linkedin: 'https://www.linkedin.com/', // ← À COMPLÉTER : l'URL exacte de ton profil
  cv: '/cv-harry-gozo.pdf', // ← déposer le fichier dans public/cv-harry-gozo.pdf
  statut: 'DISPONIBLE POUR UN CDI · PARIS / HYBRIDE',
};

export const home = {
  seo: {
    titre: 'Harry Gozo · Product Designer UX/UI à Paris',
    description:
      "Product Designer avec 4+ ans d'expérience en SaaS B2B et services publics. Recherche utilisateur, conception end-to-end, design system et accessibilité.",
  },
  // Mots qui défilent sous le titre (toutes les 2,2 s)
  motsDefilants: ['plateformes SaaS B2B', 'services publics', 'outils IA', 'design systems accessibles'],
  preuves: [
    { k: 'RESOCOM', v: 'RESO Expert, conçu seul et <strong>mis en production</strong>' },
    { k: 'DILA', v: 'Service-Public.fr, <strong>18 entretiens terrain</strong> pour un outil IA' },
    { k: 'PARCOURS', v: '<strong>4+ ans</strong> de product design, <strong>3+ marchés</strong>' },
  ],
  competences: ['Recherche utilisateur', 'Design system', 'DSFR & RGAA', "Prototypage avec l'IA", 'Tests utilisateurs'],
  methode: [
    { n: '01', t: 'Comprendre avant de dessiner', d: "Entretiens, synthèse d'insights, cadrage. 18 entretiens terrain pour la discovery d'un outil IA dans le service public." },
    { n: '02', t: 'Concevoir de bout en bout', d: 'Flows, wireframes, prototypes et maquettes haute fidélité, suivis jusqu’à la livraison avec le PO et les développeurs.' },
    { n: '03', t: 'Structurer et rendre accessible', d: 'Design systems multi-espaces, alignement sur le DSFR, conformité RGAA.' },
    { n: '04', t: "Prototyper vite avec l'IA", d: "Figma accéléré par l'IA (Claude) pour tester plus d'hypothèses, plus tôt." },
  ],
  reperes: [
    { v: '4+', l: 'années de product design' },
    { v: '3+', l: 'marchés internationaux' },
    { v: '+18 %', l: 'de conversion après une refonte e-commerce (ALITCHA)' },
  ],
};

export const about = {
  seo: {
    titre: 'À propos · Harry Gozo, Product Designer',
    description:
      'Product Designer avec 4+ ans en SaaS B2B, services publics et produits multi-marchés. Parcours, méthode et ce qui me motive.',
  },
  bio: [
    "Je suis Harry, Product Designer depuis plus de 4 ans. J'ai commencé à Cotonou, où j'ai conçu des produits SaaS déployés sur plusieurs marchés africains. J'y ai appris qu'une interface n'est jamais neutre : elle doit s'adapter aux gens, pas l'inverse.",
    "Arrivé à Paris, j'ai conçu seul RESO Expert, une plateforme de vérification documentaire, du concept jusqu'à la mise en production. Puis, à la DILA, j'ai travaillé sur Service-Public.fr : 18 entretiens avec des agents de terrain pour cadrer un outil d'assistance IA, et des fiches administratives rendues plus simples et accessibles.",
    "Ce fil rouge vient aussi de mon histoire. Alternant, j'ai cherché un logement pendant des mois sans comprendre pourquoi mes dossiers étaient refusés. J'en ai fait Unitoit, mon projet de fin de Master Lead UX.",
  ],
  bioFin:
    "Ce qui me motive : partir d'un sujet opaque, écouter ceux qui le vivent, et livrer un produit qu'ils comprennent du premier coup. Je cherche aujourd'hui un CDI dans une équipe produit qui partage cette exigence.",
  reperes: [
    { v: '4+', l: 'années de product design' },
    { v: '3+', l: 'marchés internationaux' },
    { v: '+18 %', l: 'de conversion après une refonte e-commerce', accent: true },
  ],
  parcours: [
    { n: '01', date: 'Sept. 2025 – Sept. 2026', badge: true, org: 'DILA · Service-Public.fr', role: 'UX Designer · Paris', d: "Discovery d'un outil d'assistance IA pour les agents publics (18 entretiens terrain). Simplification de fiches administratives, alignées sur le DSFR et conformes au RGAA." },
    { n: '02', date: 'Sept. 2024 – Mai 2025', org: 'RESOCOM', role: 'UX/UI Designer · Paris', d: 'Conception en autonomie de RESO Expert, plateforme SaaS B2B anti-fraude documentaire, du concept à la production.' },
    { n: '03', date: 'Nov. 2022 – Nov. 2023', org: 'ALITCHA', role: 'UX/UI Designer · Cotonou', d: "Refonte UX/UI d'un site e-commerce, prototypes testés sur Maze : +18 % de taux de conversion." },
    { n: '04', date: 'Janv. 2022 – Août 2024', org: 'IT-NUM', role: 'UX/UI Designer · Cotonou', d: "Parcours d'un produit SaaS déployé sur plus de 3 marchés internationaux, ateliers de co-conception avec les clients." },
    { n: '05', date: '2025 – 2026', org: 'Formation', role: 'Master Lead UX, Digital Campus Paris (RNCP 7)', d: "Projet de diplôme : Unitoit. Également Master UX Design (L'École Multimédia, 2025) et certificat Google UX Design." },
  ],
};

export const projetsPage = {
  seo: {
    titre: 'Projets · Harry Gozo, Product Designer',
    description:
      "Études de cas de Harry Gozo : un SaaS B2B en production, un projet de diplôme mené seul et des projets académiques, avec ce que j'ai fait moi-même.",
  },
  enBref: {
    nom: 'IT-NUM',
    meta: 'SAAS B2B · COTONOU · 2022–2024',
    texte: "Patriotisme Numérique National : parcours d'un produit SaaS déployé sur plus de 3 marchés internationaux, avec des ateliers de co-conception menés auprès des clients.",
  },
};
