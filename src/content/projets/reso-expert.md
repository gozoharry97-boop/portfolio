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
    titre: "Vérifier une identité, sans l'email"
    texte: "RESOCOM lutte contre la fraude documentaire : son réseau d'experts authentifie des pièces d'identité pour des entreprises, surtout financières, qui doivent valider l'identité de leurs clients. J'ai conçu RESO Expert de bout en bout : recherche, UX/UI, suivi du développement. Les clients y déposent leurs documents, échangent avec un expert et reçoivent un rapport ; les experts traitent dans un espace dédié ; un espace d'administration supervise l'ensemble."

  - label: LE PROBLÈME
    titre: "Tout passait par email, et c'était le problème"
    texte: "Des pièces d'identité en pièce jointe, parfois sur plusieurs boîtes, traitées au fil de l'eau sans vue d'ensemble. Trois risques :"
    cartes:
      - { t: "Sécurité", d: "Des données sensibles dans des boîtes mail classiques." }
      - { t: "Traçabilité", d: "Une demande mal adressée passait inaperçue." }
      - { t: "Compréhension", d: "Un rejet mal expliqué, que le client ne pouvait pas relayer à son propre client." }
    image: ../../assets/projets/reso-probleme.webp
    altImage: "Schéma avant / après : par email, les demandes du client passent par plusieurs boîtes mail et peuvent être oubliées ; avec RESO Expert, client et expert échangent dans un espace unique, une demande égale un fil."

  - label: RECHERCHE
    titre: "La confiance vient de la lisibilité, pas que de la sécurité"
    texte: "Deux entretiens, des deux côtés de la relation. L'expert en fraude documentaire : des demandes dispersées sur plusieurs boîtes, parfois oubliées. La cliente du réseau : sécuriser les échanges, mais surtout expliquer un rejet de façon pédagogique. Deux personas en sont sortis."
    cartes:
      - { t: "Adrien, expert en vérification", d: "Traiter vite, justifier ses décisions, garder une trace." }
      - { t: "Claire, gestionnaire de comptes", d: "Des vérifications fiables et rapides, et des explications claires à relayer." }
    citation: "Claire doit savoir où en est sa demande et pourquoi un document est accepté ou refusé."
    image: ../../assets/projets/reso-personas.webp
    altImage: "Fiches personas : Adrien, expert en fraude documentaire, et Claire, gestionnaire de comptes."

  - label: PRIORISATION
    titre: "Trois fonctionnalités, trois risques à couvrir"
    texte: "Priorisation avec le PO, chaque fonctionnalité répondant à un risque identifié."
    cartes:
      - { t: "P1 · Messagerie sécurisée", d: "Échanges directs et dépôt des pièces dans un espace sécurisé. Réponse au risque principal : les données sensibles qui circulaient par email." }
      - { t: "P2 · Tableau de bord de suivi", d: "Chaque demande a un statut, une date, un historique. Plus aucune demande perdue entre deux boîtes." }
      - { t: "P3 · Rapport d'expertise détaillé", d: "Résultat structuré, certificat et observations qui expliquent les anomalies. Claire comprend et relaie la décision." }

  - label: DÉCISIONS DE CONCEPTION
    titre: "Concevoir autour de la demande, pas de la messagerie"
    texte: ""
    cartes:
      - { t: "Une demande = une conversation", d: "Chaque dossier a son fil, ses documents, son statut. Tout le contexte d'une vérification au même endroit, ce que l'email ne permettait pas." }
      - { t: "Un formulaire de dépôt structuré", d: "À la création, le client précise catégorie, numéro, provenance et qualité de la copie. L'expert a l'essentiel dès le départ, moins d'allers-retours." }
      - { t: "Trois espaces, un seul modèle", d: "Client, Expert et SuperAdmin partagent les mêmes objets : demande, statut, document, rapport. Rien à réapprendre d'un profil à l'autre, et un dev simplifié." }
      - { t: "Un espace témoin pour valider le mobile", d: "J'ai décliné l'espace Client en mobile pour tester le comportement des composants sur petit écran ; les autres espaces reposent sur les mêmes règles." }
    image: ../../assets/projets/reso-decisions.webp
    altImage: "Trois écrans de RESO Expert : le formulaire « Envoyez une demande », la liste des demandes avec son fil, et la vue Expert."

  - label: DESIGN SYSTEM
    titre: "Un seul système pour trois espaces"
    texte: "Design system partagé entre les trois espaces et le mobile : palette, typographie, composants (statuts, cartes de demande, champs, bulles de messagerie). Les statuts « À faire / En cours / Traité » ont un code couleur cohérent, lisibles d'un coup d'œil. J'ai documenté les composants et leurs états (vide, chargement, erreur) : des spécifications suivies jusqu'à la livraison, qui ont réduit les ambiguïtés de dev."
    image: ../../assets/projets/reso-design-system.webp
    altImage: "Planche du design system de RESO Expert : couleurs, typographie, statuts et composants."

  - label: TESTER ET ITÉRER
    titre: "Trois itérations, une par fonctionnalité clé"
    texte: "Trois itérations de tests qualitatifs, 4 participants experts et clients."
    cartes:
      - { t: "Itération 1 · Faciliter le premier échange", d: "Les testeurs ne voyaient pas comment contacter un expert ni transmettre un document. Décision : Bouton « + » bien visible et formulaire de création simplifié." }
      - { t: "Itération 2 · Rendre l'avancement lisible", d: "Après envoi, impossible de savoir si la demande était reçue, prise en charge ou traitée. Décision : Trois statuts explicites, visibles dans la liste et le dossier." }
      - { t: "Itération 3 · Rendre le résultat compréhensible", d: "Le verdict et les raisons d'une non-conformité restaient flous. Décision : Verdict mis en avant, observations structurées, certificat plus simple à consulter et télécharger." }
    image: ../../assets/projets/reso-tests.webp
    altImage: "Écrans finaux de RESO Expert annotés avec les changements issus des trois itérations de tests."

  - label: RÉSULTATS
    titre: "Ce qui a été livré, ce que je retiens"
    texte: "RESO Expert en production, ses trois espaces, les échanges sortis de l'email vers un espace sécurisé et traçable. Chaque fonctionnalité clé validée par une itération de test avant livraison."
    cartes:
      - { t: "Ce que je mesurerais ensuite", d: "Pas de suivi des données après lancement. Je définirais dès le cadrage les indicateurs (temps moyen de traitement, demandes en attente, taux de conformité), ceux que j'avais d'ailleurs intégrés au tableau de bord." }
      - { t: "La sécurité ne suffit pas à créer la confiance", d: "Ce qui rassure, c'est de savoir où en est sa demande et pourquoi un document est accepté ou refusé." }
      - { t: "Seul designer oblige à documenter", d: "Tests, spécifications et design system sont devenus mes outils de dialogue avec le PO et les devs." }
---
