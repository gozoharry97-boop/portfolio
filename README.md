# Portfolio Harry Gozo

Site statique construit avec [Astro](https://astro.build), animations GSAP. 7 pages : Accueil, Projets, À propos et 4 études de cas.

## Lancer le site sur ton ordinateur

Prérequis : [Node.js](https://nodejs.org) 22 ou plus.

```bash
npm install      # une seule fois
npm run dev      # aperçu en direct sur http://localhost:4321
npm run build    # génère le site final dans dist/
```

## Modifier le contenu (sans toucher au code)

| Je veux changer… | Fichier |
|---|---|
| Un texte d'étude de cas, un chiffre clé, une légende d'image | `src/content/projets/<projet>.md` |
| L'ordre des projets, ceux qui apparaissent sur l'accueil | `ordre:` et `surLaHome:` dans le même fichier |
| E-mail, LinkedIn, lien du CV, textes de l'accueil et de l'À propos | `src/data/site.ts` |
| Une image de projet | remplacer le fichier dans `src/assets/projets/` (même nom) |
| Les couleurs, la typo | `src/styles/global.css` (bloc `:root` en haut) |

Les fichiers `.md` des études de cas sont en YAML : garde l'indentation et mets les textes entre guillemets droits `"…"`. Si tu fais une faute de structure, `npm run dev` te dira à quelle ligne.

## Avant la mise en ligne

1. **CV** : déposer le PDF dans `public/cv-harry-gozo.pdf`.
2. **LinkedIn** : coller l'URL exacte du profil dans `src/data/site.ts`.
3. **Nom de domaine** : remplacer `https://harrygozo.fr` dans `astro.config.mjs`, `src/data/site.ts` et `public/robots.txt`.
4. **PolarConnect** : corriger « Urus maritimus », « Anomyme » et les placeholders à 0 dans Figma, puis réexporter `polar-*.webp`.

## Mettre en ligne (gratuit)

1. Créer un dépôt GitHub et y pousser ce dossier.
2. Sur [Netlify](https://app.netlify.com) ou [Vercel](https://vercel.com) : « Import project » → choisir le dépôt. Astro est détecté tout seul (build : `npm run build`, dossier : `dist`).
3. Brancher le nom de domaine dans les réglages du site.

Chaque modification poussée sur GitHub met le site à jour automatiquement.

## Animations

- Au chargement (titres, photo en rideau, bandeau, pastille) : CSS pur, dans `src/styles/global.css` et chaque page.
- Au scroll (apparitions, barre de lecture, timeline, filtres) : `src/scripts/motion.ts`.
- `prefers-reduced-motion` coupe tout.
- Transitions entre pages : View Transitions natives du navigateur (Chrome, Edge, Safari 18+).
