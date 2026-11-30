# Site CG Technology

Site vitrine Astro (une page, HTML statique, sans JavaScript lourd).

## Commandes

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
npm run preview  # prévisualise dist/
node scripts/make-images.mjs   # régénère favicon, apple-touch-icon et og.png
```

## Structure

- `src/pages/index.astro` : la page (contenus, questions fréquentes, liens WhatsApp, e-mail, réseaux en haut du fichier)
- `src/components/` : logo, icônes, cadre de téléphone
- `src/styles/global.css` : couleurs et typographies de la charte
- `public/img/` : captures réelles d'Ekolys, Madia et Lokky
- `public/` : favicon, image de partage (og.png), icônes de marques
- `public/fonts/` : polices Inter et Plus Jakarta Sans auto-hébergées (licences dans `LICENCES.txt`)
- `src/pages/404.astro`, `robots.txt.ts`, `sitemap.xml.ts` : page d'erreur, fichiers pour les moteurs de recherche
- `DESIGN.md` : règles visuelles du site

## Mise en ligne sur Vercel (gratuit)

La configuration est dans `vercel.json` : framework Astro, sortie `dist`, cache long des fichiers `_astro`, `img` et `icons`, en-têtes de sécurité.

Avec la CLI :

```bash
vercel          # premier lancement : relie le dossier à un projet Vercel et publie une préversion
vercel --prod   # publie en production
```

Ou via GitHub : pousser le dépôt, puis « Add New Project » sur vercel.com et l'importer (réglages détectés automatiquement).

Domaine : l'adresse du site est déclarée dans `astro.config.mjs` (`site`, actuellement `https://cg-technology.vercel.app`). Si Vercel attribue une autre adresse, ou une fois le nom de domaine acheté et ajouté dans Vercel (Settings → Domains), mettre la nouvelle adresse à cet endroit pour que les liens de partage (Open Graph) soient corrects.
