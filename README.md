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
| Expérience et compétences (bloc « Disponible », Accueil + À propos) | `parcours` dans `src/data/site.ts` |
| Page Hors-champ : apps du Lab, séries photo | `horsChamp` dans `src/data/site.ts` ; photos dans `src/assets/photo/`, écrans dans `src/assets/lab/` |

Les fichiers `.md` des études de cas sont en YAML : garde l'indentation et mets les textes entre guillemets droits `"…"`. Si tu fais une faute de structure, `npm run dev` te dira à quelle ligne.

## Avant la mise en ligne

1. **CV** : en ligne (`public/cv-harry-gozo.pdf`). Pour le mettre à jour, remplacer ce fichier en gardant le même nom.
2. **LinkedIn** : branché (`src/data/site.ts`).
3. **Nom de domaine (plus tard, facultatif)** : le site est en ligne sur `https://harrygozo.pages.dev`. Si tu achètes un domaine, remplace cette adresse dans `astro.config.mjs`, `src/data/site.ts` et `public/robots.txt`, puis ajoute le domaine dans Cloudflare (projet → Custom domains).
4. **PolarConnect** : corriger « Urus maritimus », « Anomyme » et les placeholders à 0 dans Figma, puis réexporter `polar-*.webp`.

## Hébergement (gratuit)

- Code : https://github.com/gozoharry97-boop/portfolio
- Site : https://harrygozo.pages.dev (Cloudflare Pages, offre gratuite)
- Build : `npm run build`, dossier `dist`, Node 22 (fichier `.node-version`).

Chaque modification envoyée sur la branche `main` de GitHub republie le site automatiquement en une minute environ. Pour un petit changement de texte, tu peux même éditer le fichier directement sur github.com (icône crayon), puis « Commit changes ».

## Animations

- Au chargement (titres, photo en rideau, bandeau, pastille) : CSS pur, dans `src/styles/global.css` et chaque page.
- Au scroll (apparitions, barre de lecture, timeline, filtres) : `src/scripts/motion.ts`.
- `prefers-reduced-motion` coupe tout.
- Transitions entre pages : View Transitions natives du navigateur (Chrome, Edge, Safari 18+).
