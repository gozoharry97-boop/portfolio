/**
 * Infos générales du site. C'est ici qu'on change l'e-mail, LinkedIn, le CV…
 */
export const site = {
  nom: 'Harry Gozo',
  url: 'https://harrygozo.pages.dev', // ← à remplacer par ton nom de domaine (aussi dans astro.config.mjs)
  email: 'gozoharry97@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harry-gozo/',
  // Clé Web3Forms (gratuite) : les messages du formulaire de contact arrivent dans la boîte de l'email ci-dessus.
  // Tant qu'elle est vide, le bouton « Envoyer » ouvre la messagerie du visiteur avec le message prérempli.
  formulaireCle: '53e05e31-79e5-472a-9c34-5b2c9a7e181f',
  cv: '/cv-harry-gozo.pdf', // ← pour changer de CV, remplacer public/cv-harry-gozo.pdf (même nom)
  statut: 'DISPONIBLE · PARIS / HYBRIDE',
  instagram: 'https://www.instagram.com/harry_2court/',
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
    "Ce qui me motive : partir d'un sujet opaque, écouter ceux qui le vivent, et livrer un produit qu'ils comprennent du premier coup. Je suis aujourd'hui disponible, ouvert à tout projet ou offre dans une équipe produit qui partage cette exigence.",
  reperes: [
    { v: '4+', l: 'années de product design' },
    { v: '3+', l: 'marchés internationaux' },
    { v: '+18 %', l: 'de conversion après une refonte e-commerce', accent: true },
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

/** Bloc « Disponible + Expérience + Compétences » (Accueil et À propos) */
export const parcours = {
  disponible: {
    label: '[ STATUT · EN RECHERCHE ACTIVE ]',
    titre: 'Disponible.',
    texte: 'En recherche, ouvert à tout projet ou offre, à Paris ou en hybride.',
    anneau: 'Disponible · Tout projet ou offre · Paris / hybride ·',
  },
  experiences: [
    { n: '01', quand: 'SEPT. 2025 – SEPT. 2026 · DILA / SERVICE-PUBLIC.FR', role: 'UX Designer', derniere: true, d: "18 entretiens avec des agents de terrain pour cadrer un outil d'assistance IA. Refonte de fiches administratives alignées sur le Design System de l'État et conformes au RGAA, priorisation des évolutions IA avec les équipes techniques." },
    { n: '02', quand: 'SEPT. 2024 – MAI 2025 · RESOCOM', role: 'UX/UI Designer', d: "Conception en autonomie d'un SaaS B2B anti-fraude documentaire, du concept à la mise en production : flows, prototypes, design system, 3 itérations de tests, suivi avec le PO et les développeurs." },
    { n: '03', quand: 'JANV. 2022 – AOÛT 2024 · IT-NUM, COTONOU', role: 'UX/UI Designer', d: "Parcours d'un produit SaaS déployé sur 3+ marchés internationaux : personas, tests et ateliers de co-conception avec les clients." },
    { n: '04', quand: 'NOV. 2022 – NOV. 2023 · ALITCHA, COTONOU', role: 'UX/UI Designer', d: "Refonte UX/UI d'un site e-commerce en Design Thinking, prototypes testés sur Maze : +18 % de taux de conversion." },
    { n: '05', quand: '2022 – 2026 · FORMATION', role: 'Master Lead UX', d: "Digital Campus Paris (RNCP 7). Également Master UX Design (L'École Multimédia, 2025), Licence Architecture logicielle (ESGIS, 2022) et certificat Google UX Design." },
  ],
  competences: [
    { t: 'Product design end-to-end', d: 'Du concept à la livraison : flows, wireframes, maquettes haute fidélité, design system.' },
    { t: 'Recherche utilisateur', d: "Entretiens, personas, tests d'utilisabilité, A/B testing, synthèse d'insights." },
    { t: 'Accessibilité & interface', d: 'RGAA, Design System de l’État, souci du détail, web et mobile.' },
    { t: 'Stratégie produit', d: 'Discovery, cadrage, priorisation, roadmap, KPIs, échanges avec les parties prenantes.' },
    { t: 'Prototypage & IA', d: "Figma, Maze, prototypes interactifs ; prototypage accéléré par l'IA (Claude)." },
    { t: 'Outils', d: 'Figma, FigJam, Maze, Miro, Notion, Photoshop, Illustrator · Agile / Scrum.' },
  ],
};

/** Page Hors-champ : Lab (apps codées avec l'IA) et Photo */
export const horsChamp = {
  seo: {
    titre: 'Hors-champ · Lab et Photo · Harry Gozo',
    description:
      "En dehors du product design : des apps codées avec l'IA à tester, et six séries photo réalisées pour des marques et des événements.",
  },
  lab: [
    {
      num: 'EXP. 001',
      nom: 'Diallo',
      statut: 'EN LIGNE',
      url: 'https://diallo-murex.vercel.app/',
      domaine: 'DIALLO-MUREX.VERCEL.APP',
      pitch: 'Une app qui compose tes dîners de la semaine dans le budget que tu fixes, puis génère la liste de courses.',
      points: [
        { k: '01', t: 'Budget tenu : chaque produit est affecté au magasin le moins cher, épiceries du monde comprises.' },
        { k: '02', t: 'Plus de 100 recettes de 18 cuisines, avec un « passeport » tamponné à chaque nouvelle cuisine.' },
        { k: '03', t: 'Une vidéo TikTok, Instagram ou YouTube devient une recette en 4 étapes et une liste chiffrée.' },
        { k: 'IA', t: "L'IA compose les repas de la semaine selon ton budget, tes magasins et ton alimentation. Codé en Node.js." },
      ],
    },
  ],
  // Pour ajouter une série : déposer les photos dans src/assets/photo/ et compléter cette liste.
  series: [
    { nom: 'Dantokpa Lab', meta: 'MARQUE', fond: '#D8CFC0', decale: false, photos: [
      ['dantokpa-1', 'Dantokpa Lab : cinq modèles en tenues à rayures et motifs batik devant une épicerie africaine'],
      ['dantokpa-2', 'Dantokpa Lab : portrait en pied, t-shirt blanc et short patchwork batik devant un étal de fruits'],
      ['dantokpa-3', 'Dantokpa Lab : deux modèles, ensemble à rayures bleues et kimono rayé, assise sur une chaise devant des cartons de bananes plantain'],
    ] },
    { nom: 'Undecided', meta: 'MARQUE', fond: '#C9C6BF', decale: true, photos: [
      ['undecided-1', 'Undecided : trois modèles en t-shirts brodés du logo cœur dans une laverie aux murs verts'],
      ['undecided-2', 'Undecided : modèle accroupie en t-shirt blanc devant un lave-linge Speed Queen'],
      ['undecided-3', 'Undecided : modèle aux lunettes chromées, bras levés, devant une porte rouge en fer forgé'],
    ] },
    { nom: 'Fête de la musique', meta: 'ÉVÉNEMENT · 2026', fond: '#D9D3C7', decale: false, photos: [
      ['fete-musique-1', 'Fête de la musique : femme souriante de profil, coiffure afro et grandes boucles dorées, dans la foule'],
      ['fete-musique-2', 'Fête de la musique : DJ en bandana derrière ses platines, à la fenêtre d’un caviste'],
      ['fete-musique-3', 'Fête de la musique : dos d’une danseuse aux longues tresses, foulard jaune noué'],
      ['fete-musique-4', 'Fête de la musique : deux hommes se laissent flotter sur une bouée canard jaune'],
    ] },
    { nom: 'Alicia Azy', meta: 'CAMPAGNE · 2026', fond: '#CDC5B8', decale: false, photos: [
      ['alicia-azy-1', 'Alicia Azy : sept personnes en costume noir et chemise blanche, assises sur des marches de pierre'],
      ['alicia-azy-2', 'Alicia Azy : groupe en costumes noirs alignés en file sur un escalier, une femme au premier plan'],
      ['alicia-azy-3', 'Alicia Azy : le groupe en costumes vu en plongée sur un parvis pavé'],
    ] },
    { nom: 'Boxing School Paris', meta: 'MARQUE', fond: '#C4BFB6', decale: true, photos: [
      ['boxing-school-1', 'Boxing School Paris : combattant porté en triomphe par la foule, poings levés'],
      ['boxing-school-2', 'Boxing School Paris : accolade entre deux combattants et leur coach sur le ring'],
      ['boxing-school-3', 'Boxing School Paris : combattant tête baissée dans le coin du ring, plastron bleu, avant le combat'],
    ] },
    { nom: 'Humble Guy', meta: 'MARQUE', fond: '#D3CBBE', decale: false, photos: [
      ['humble-guy-1', 'Humble Guy : modèle en veste à carreaux bleue et cravate fleurie devant la terrasse orange du café Valois'],
      ['humble-guy-2', 'Humble Guy : contre-plongée, le modèle assis sur un monument en marbre, pantalon en denim large'],
      ['humble-guy-3', 'Humble Guy : portrait de profil, tresses plaquées, broche camée sur le revers'],
    ] },
  ],
};
