import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Une étude de cas = un fichier Markdown dans src/content/projets/.
 * Tout le contenu est dans l'en-tête (frontmatter) : modifier un texte
 * ne demande jamais de toucher à la mise en page.
 */
const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      // Ordre d'affichage (01, 02…) et chaîne « Projet suivant »
      ordre: z.number(),
      nom: z.string(),
      // Titre de la balise <title> et description pour Google
      seo: z.object({ titre: z.string(), description: z.string() }),

      // --- Cartes (Home + page Projets) ---
      titre: z.string(),
      pitch: z.string(),
      accroche: z.string(), // phrase courte sous « Projet suivant »
      surLaHome: z.boolean().default(false),
      tagsHome: z.array(z.string()).default([]),
      categories: z.array(z.enum(['b2b', 'mobile', 'ecole'])),
      metaCarte: z.string(), // ex. « SAAS B2B · 2024–2025 »
      kpi: z.object({ valeur: z.string(), libelle: z.string(), libelleCourt: z.string().optional() }),
      couleur: z.string(), // fond du projet
      vignetteHome: image().optional(),
      vignetteProjets: image(),
      altVignette: z.string(),
      // Repères affichés sur la vignette de la Home : texte court + position en % (x depuis la gauche, y depuis le haut)
      reperes: z.array(z.object({ t: z.string(), x: z.number(), y: z.number() })).default([]),
      // Mêmes repères, placés sur la vignette de la page Projets (4:3) et sur la couverture de l'étude de cas (2:1)
      reperesProjets: z.array(z.object({ t: z.string(), x: z.number(), y: z.number() })).default([]),
      reperesCouverture: z.array(z.object({ t: z.string(), x: z.number(), y: z.number() })).default([]),

      // --- Page étude de cas ---
      titreGeant: z.string(),
      sousTitreGeant: z.string().optional(), // ex. « · ASC Learning »
      intro: z.string(),
      tags: z.array(z.string()),
      statut: z.string(),
      couverture: image(),
      altCouverture: z.string(),
      metadonnees: z.array(z.object({ k: z.string(), v: z.string() })),
      chiffres: z.array(z.object({ v: z.string(), l: z.string() })),
      role: z.array(z.string()),
      sections: z.array(
        z.object({
          label: z.string(),
          titre: z.string(),
          texte: z.string(),
          cartes: z.array(z.object({ t: z.string(), d: z.string() })).default([]),
          citation: z.string().optional(),
          image: image().optional(),
          altImage: z.string().optional(),
        }),
      ),
    }),
});

export const collections = { projets };
