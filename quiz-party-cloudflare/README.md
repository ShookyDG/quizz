# Quiz Party Cloudflare

Jeu de quiz multijoueur temps réel basé sur **Cloudflare Workers**, **Durable Objects** (relais WebSocket natif sans Trystero ni MQTT externe), un **écran principal** (`public/index.html`) et une **télécommande smartphone** (`public/play/index.html`).

## Architecture

- `wrangler.jsonc` : configuration Worker, assets statiques (`./public`) et liaison Durable Object `ROOM` (`Room`).
- `src/worker.js` : point d'entrée `/api/new-room`, `/ws?code=XXXX&role=host|player`, assets statiques, et classe Durable Object `Room` gérant l'état de la partie, le chronomètre, les scores/séries, les buzzers et la diffusion WebSocket.
- `public/index.html` : écran principal (génération/affichage du code salon, joueurs en direct, questions, chronomètre, révélation, podium et import de pack JSON personnalisé).
- `public/play/index.html` : manette/télécommande smartphone responsive avec reconnexion automatique et persistance locale (`localStorage`).

## Démarrage local & déploiement

```bash
npm install
npx wrangler dev
```

Pour déployer sur Cloudflare :

```bash
npx wrangler deploy
```
