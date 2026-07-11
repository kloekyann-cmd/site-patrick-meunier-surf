@AGENTS.md

# Site vitrine — Patrick Meunier, shaper

> **Design v2** — Thème été/surf hawaïen, désaturé, premium minimaliste (style "Gong Surfboards").

Site one-page en Next.js 16 (App Router) + Tailwind v4 pour Patrick Meunier,
artisan shaper de planches de surf basé à Hossegor.

## Structure (v2 — 4 sections)

```
app/
  layout.tsx      — Fonts (Fraunces + Manrope via next/font/google), metadata FR
  globals.css     — Palette v2 via @theme Tailwind v4, animations scroll CSS
  page.tsx        — Navbar + Hero + Shaping (fusionné) + Gallery + Contact + footer
src/
  components/
    Navbar.jsx    — Nav fixe, liens ancres, bg sable/90 + backdrop-blur
    Hero.jsx      — Split layout : texte gauche (grande typo Fraunces) + image droite
    Shaping.jsx   — Section fusionnée Shaping+Réparation (2 colonnes)
    Gallery.jsx   — Grille 3 colonnes, 6 items, bg sable-mid
    Contact.jsx   — Formulaire minimal, fond anthracite (client component)
    Repair.jsx    — (non utilisé en page.tsx, conservé comme composant autonome)
    About.jsx     — (non utilisé en page.tsx, conservé comme composant autonome)
```

## Palette de couleurs (Tailwind v4)

Définie dans `app/globals.css` via `@theme` :

| Token             | Hex       | Usage                          |
|-------------------|-----------|--------------------------------|
| `sable`           | #FBF7F0   | Fond de page principal         |
| `sable-mid`       | #EDE8E0   | Fond galerie, encarts          |
| `sable-dark`      | #C8C0B0   | Bordures, séparateurs          |
| `corail`          | #FF7A5C   | Accent chaud, CTA submit       |
| `corail-dark`     | #E5614A   | Hover corail                   |
| `turquoise`       | #2AB0A6   | Accent frais, liens actifs     |
| `turquoise-dark`  | #229990   | Hover turquoise                |
| `anthracite`      | #2B2622   | Texte principal, fond contact  |
| `anthracite-mid`  | #6B6360   | Texte secondaire               |

## Polices

- `font-display` → Fraunces (display serif rétro, titres, grandes typos)
- `font-sans` → Manrope (corps de texte propre et lisible)

Injectées via CSS variables (`--font-fraunces`, `--font-manrope`) dans `app/layout.tsx`,
exposées à Tailwind via `@theme inline` dans `globals.css`.

## Animations scroll

Classes CSS dans `globals.css` utilisant CSS Scroll-Driven Animations (`animation-timeline: view()`).
Progressive enhancement : sans support navigateur, les éléments restent simplement visibles.
- `fade-in` — fade in + translateY, délai 0s
- `fade-in-1` — idem, délai 0.1s
- `fade-in-2` — idem, délai 0.2s

## Ce qu'il reste à faire

- **Images** : remplacer tous les `placehold.co` par de vraies photos (atelier, planches, portrait)
- **Contact** : brancher le formulaire sur un vrai endpoint (Resend, Formspree, Netlify Forms…)
- **Infos** : mettre la vraie adresse et le vrai numéro de téléphone dans `Contact.jsx`
- **Logo** : remplacer le monogramme "PM" dans `Navbar.jsx` par un vrai logo SVG
- **SEO** : ajouter `og:image` dans les metadata de `layout.tsx` une fois la photo hero disponible
- **Déploiement** : Vercel recommandé (zero config pour Next.js)

## Notes techniques

- `Contact.jsx` est le seul Client Component (`'use client'`) — setState pour le formulaire
- Tous les autres composants sont Server Components (pas de directive)
- Les images placeholder utilisent `<img>` (pas `next/image`) pour éviter de configurer `remotePatterns`
  → à migrer vers `<Image>` de `next/image` quand les vraies photos sont en local ou sur un CDN configuré
- Tailwind v4 n'utilise pas de fichier `tailwind.config.js` — tout est dans `globals.css`
- `scroll-behavior: smooth` est sur `html` pour les ancres
