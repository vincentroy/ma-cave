This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

Ce projet est une **application de gestion de cave à vin** (Ma Cave) : liste de bouteilles en cartes, formulaire d’ajout (nom, domaine, année, quantité, cave « moi » / « père », rangée), thème Tailwind bordeaux et crème.

### Connexion Supabase (plus tard)

Les données sont pour l’instant en mémoire via `lib/wineStorage.ts`. Pour passer à Supabase :

1. Créer un projet sur [supabase.com](https://supabase.com) et une table `bottles` avec les colonnes : `id` (uuid), `nom`, `domaine`, `annee`, `quantite`, `cave`, `rangee`, `created_at`.
2. Copier `.env.example` en `.env.local` et renseigner `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Installer `@supabase/supabase-js`, décommenter l’exemple `supabaseWineStorage` dans `lib/wineStorage.ts` et l’utiliser à la place de `localWineStorage` dans `app/page.tsx`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
