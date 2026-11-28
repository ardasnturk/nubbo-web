# Nubbo website

Landing page, privacy policy, terms and support for the Nubbo iOS app (kids games, stories and sleep sounds), at
https://nubbo.ardasnturk.com. Vite + React + Tailwind, in the app's six languages: English, Turkish, German, Spanish,
French and Brazilian Portuguese (`src/i18n`). Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push
to `main`; the custom domain is in `public/CNAME`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

- App name, links and release state: `src/config.ts` (set `APP_STORE_URL` once the app is live)
- Screens: `public/screens/<language>/<slot>.jpg`, made from the app's store captures (`../kids-app/metadata/raw/iphone69`)
- Mascot art: `public/assets/nubbo-*.png` (from `../kids-app/metadata/art`)
- The app itself: `../kids-app` (the paywall links to `/privacy/` and `/terms/` here)
