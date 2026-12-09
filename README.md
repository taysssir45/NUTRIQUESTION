# NutriQuest — Site vitrine

Site vitrine du jeu éducatif **NutriQuest**, destiné aux enfants diabétiques (7–12 ans) : apprendre à reconnaître les aliments, composer des repas équilibrés et poser des questions à un assistant intelligent — le tout en s'amusant.

## Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS** (tokens personnalisés) + CSS vanilla pour le design system « sticker »
- Fonts : Fredoka (titres), Nunito (texte), Caveat (accents manuscrits)
- Illustrations SVG dessinées en code (`src/components/Foods.tsx`)

## Lancer en local

```bash
npm install
npm run dev      # serveur de développement
npm run build    # build de production → dist/
```

## Structure

```
src/
├── App.tsx               # Toutes les sections (hero, features, assistant IA, parents…)
├── components/
│   └── Foods.tsx         # Illustrations SVG (pomme, carotte, brocoli…)
├── index.css             # Tokens couleurs, keyframes, composants (btn, sticker, marquee…)
└── main.tsx              # Point d'entrée
```

## Sections du site

1. Hero avec mockup du jeu et aliments flottants animés
2. Marquee défilant
3. Trois fonctionnalités (défis, repas équilibrés, assistant IA)
4. Assistant IA — chat animé (scénario « les dattes »)
5. Comment ça marche + statistiques
6. Section parents (confiance, contrôle parental)
7. CTA final + modal d'inscription par e-mail
8. Footer avec wordmark animé

> Projet pédagogique — NutriQuest ne remplace pas l'avis d'un professionnel de santé.
