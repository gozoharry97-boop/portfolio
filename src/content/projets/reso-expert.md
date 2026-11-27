---
ordre: 1
nom: RESO Expert
seo:
  titre: "RESO Expert · Étude de cas · Harry Gozo"
  description: "Comment j'ai conçu seul RESO Expert, plateforme SaaS B2B anti-fraude documentaire, du cadrage à la mise en production en 6 mois."

titre: "Remplacer l'email par un espace d'expertise sécurisé"
pitch: "Une plateforme qui relie clients et experts en vérification de documents d'identité. Conçue en autonomie jusqu'à la mise en production, avec une messagerie sécurisée, un suivi des demandes et des rapports d'expertise."
accroche: "Remplacer l'email par un espace d'expertise sécurisé."
surLaHome: true
tagsHome: ["SaaS B2B", "Anti-fraude", "2024–2025"]
categories: [b2b]
metaCarte: "SAAS B2B · 2024–2025"
kpi:
  valeur: "6 mois"
  libelle: "du cadrage à la mise en production"
  libelleCourt: "du cadrage à la production"
couleur: "#E3E1F7"
vignetteHome: ../../assets/projets/reso-thumb-home.webp
vignetteProjets: ../../assets/projets/reso-thumb-projets.webp
altVignette: "RESO Expert : liste des demandes de l'espace Client, sur desktop et sur mobile"
reperes:
  - { t: "Liste des demandes", x: 22, y: 22 }
  - { t: "Statuts lisibles", x: 34, y: 52 }
  - { t: "Version mobile", x: 86, y: 91 }
reperesProjets:
  - { t: "Liste des demandes", x: 24, y: 27 }
  - { t: "Statuts lisibles", x: 37, y: 45 }
  - { t: "Version mobile", x: 88, y: 87 }
reperesCouverture:
  - { t: "Liste des demandes", x: 29, y: 22 }
  - { t: "Statuts lisibles", x: 40, y: 40 }
  - { t: "Version mobile", x: 81, y: 93 }

titreGeant: RESO Expert
intro: "Remplacer l'email par un espace d'expertise sécurisé, où clients et experts vérifient ensemble l'authenticité de documents d'identité."
tags: ["SaaS B2B", "Anti-fraude", "Web + mobile"]
statut: En production
couverture: ../../assets/projets/reso-hero.webp
altCouverture: "RESO Expert : liste des demandes de l'espace Client, sur desktop et sur mobile"
metadonnees:
  - { k: "RÔLE", v: "Product Designer, seul designer du projet" }
  - { k: "DURÉE", v: "6 mois, du concept à la mise en production" }
  - { k: "ÉQUIPE", v: "1 PO, 1 dév front, 1 dév back, moi" }
  - { k: "PLATEFORME", v: "Web (3 espaces) + mobile pour l’espace Client" }
  - { k: "ANNÉE", v: "2024–2025 · RESOCOM" }
chiffres:
  - { v: "3", l: "espaces utilisateurs conçus, plus une déclinaison mobile" }
  - { v: "3×4", l: "itérations de tests qualitatifs avec 4 participants" }
  - { v: "6 mois", l: "du cadrage à la mise en production" }
role:
  - "Seul designer du projet, de la recherche au suivi du développement."
  - "Entretiens experts et clients, personas, priorisation avec le PO."
  - "Conception des 3 espaces (Client, Expert, SuperAdmin) et de la déclinaison mobile."
  - "Design system partagé, spécifications et 3 itérations de tests."
sections:
  - label: CONTEXTE
    titre: "Vérifier des pièces d’identité, sans l’email"
    texte: "RESOCOM édite des solutions de lutte contre la fraude documentaire. Son réseau d'experts vérifie l'authenticité de pièces d'identité pour des entreprises, notamment dans les services financiers. J'ai rejoint l'équipe pour concevoir RESO Expert, la plateforme qui centralise ces vérifications : les clients déposent, échangent et reçoivent un rapport ; les experts traitent ; un espace d'administration supervise."

  - label: LE PROBLÈME
    titre: "Un canal fragile pour des données sensibles"
    texte: "Avant RESO Expert, tout passait par email : des pièces d'identité en pièce jointe, parfois envoyées à plusieurs adresses, et des experts qui répondaient sans vue d'ensemble. L'enjeu n'était pas de créer un outil de plus, mais de remplacer ce canal par un espace où chaque demande est sécurisée, suivie et expliquée."
    cartes:
      - { t: "Sécurité", d: "Des données personnelles sensibles circulaient dans des boîtes mail classiques." }
      - { t: "Traçabilité", d: "Une demande envoyée à la mauvaise adresse pouvait passer inaperçue." }
      - { t: "Compréhension", d: "Un rejet mal expliqué ne pouvait pas être relayé au client final." }
    image: ../../assets/projets/reso-probleme.webp
    altImage: "Schéma avant / après : par email, les demandes du client passent par plusieurs boîtes mail et peuvent être oubliées ; avec RESO Expert, client et expert échangent dans un espace unique, une demande égale un fil."

  - label: RECHERCHE
    titre: "Écouter les deux côtés de la relation"
    texte: "Entretiens avec les deux côtés de la relation : un expert en fraude documentaire, qui voyait les demandes arriver sur plusieurs boîtes mail et risquer d'être oubliées, et un client du réseau, attaché à la sécurité des échanges et à des rejets expliqués de façon pédagogique. Synthèse en deux personas : Adrien, expert qui doit traiter vite et justifier ses décisions, et Claire, gestionnaire de comptes qui veut des explications claires à relayer."
    citation: "La confiance ne vient pas seulement de la sécurité technique. Elle vient de la lisibilité du processus."
    image: ../../assets/projets/reso-personas.webp
    altImage: "Fiches personas : Adrien, expert en fraude documentaire, et Claire, gestionnaire de comptes."

  - label: DÉCISIONS DE CONCEPTION
    titre: "Une demande = une conversation"
    texte: "Trois fonctionnalités priorisées avec le PO, chacune reliée à un besoin : messagerie sécurisée (confidentialité), suivi des demandes (traçabilité), rapport d’expertise (compréhension)."
    cartes:
      - { t: "Une demande, un fil", d: "Chaque dossier a ses échanges, ses documents et son statut. Tout le contexte au même endroit." }
      - { t: "Un dépôt structuré", d: "Catégorie, numéro, provenance et qualité de la copie dès le départ, pour réduire les allers-retours." }
      - { t: "Trois espaces, un modèle", d: "Client, Expert et SuperAdmin partagent les mêmes objets : demande, statut, document, rapport." }
      - { t: "Un espace témoin mobile", d: "L’espace Client décliné en mobile pour valider le comportement des composants." }
    image: ../../assets/projets/reso-decisions.webp
    altImage: "Trois écrans de RESO Expert : le formulaire « Envoyez une demande », la liste des demandes avec son fil, et la vue Expert."

  - label: DESIGN SYSTEM
    titre: "Des statuts lisibles en un coup d’œil"
    texte: "Un design system partagé entre les trois espaces et le mobile : palette, typographie, statuts, cartes de demande, champs, bulles de messagerie. Composants et états (vide, chargement, erreur) documentés et suivis jusqu’à la livraison."
    image: ../../assets/projets/reso-design-system.webp
    altImage: "Planche du design system de RESO Expert : couleurs, typographie, statuts et composants."

  - label: TESTER ET ITÉRER
    titre: "Trois itérations, trois fonctionnalités"
    texte: "3 itérations de tests qualitatifs avec 4 participants, experts et clients, chacune ciblant une fonctionnalité clé."
    cartes:
      - { t: "Itération 1 · Le premier échange", d: "Les testeurs ne savaient pas comment contacter un expert : formulaire de demande simplifié." }
      - { t: "Itération 2 · L’avancement", d: "Trois statuts explicites, « À faire », « En cours », « Traité », dans la liste et chaque dossier." }
      - { t: "Itération 3 · Le résultat", d: "Verdict mis en évidence, observations structurées, certificat plus facile à télécharger." }
    image: ../../assets/projets/reso-tests.webp
    altImage: "Écrans finaux de RESO Expert annotés avec les changements issus des trois itérations de tests."

  - label: RÉSULTATS
    titre: "En production, et ce que je mesurerais ensuite"
    texte: "RESO Expert a été mis en production avec ses trois espaces : les échanges ont quitté l'email pour un espace sécurisé et traçable. Je n'ai pas pu suivre les données après le lancement ; avec du recul, j'aurais fixé dès le cadrage le temps moyen de traitement, le nombre de demandes en attente et le taux de conformité."
    cartes:
      - { t: "La sécurité ne suffit pas", d: "Ce qui rassure, c’est de savoir où en est sa demande et pourquoi un document est accepté ou refusé." }
      - { t: "Seul designer, donc documenter", d: "Tests, spécifications et design system sont devenus mes outils de dialogue avec le PO et les développeurs." }
---
