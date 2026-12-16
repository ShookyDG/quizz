# Quiz Party Cloudflare (Starter)

Archive de démarrage prête pour **Cloudflare Workers** (avec assets statiques).

## Contenu
- `wrangler.toml` : configuration du Worker et du dossier `public/`.
- `src/index.js` : point d'entrée du Worker (`/api/questions`, `/api/health`) et questions d'exemple.
- `public/index.html` : interface de quiz responsive.

## Démarrage rapide
```bash
npm install -g wrangler
wrangler dev
wrangler deploy
```
