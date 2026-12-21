# UPTIME — branche 3D

Simulation de gestion d’un petit hébergeur, ère 1 : le garage. La salle est une vue 3D isométrique (sol quadrillé, machines néon, câbles au sol). Le reste du jeu — réseau, commandes, tickets, caisse — reste en panneaux. La partie se sauvegarde dans le navigateur.

Cette page concerne la branche `3d`. La version entièrement 2D (étagère 12U) est sur la branche `2d`.

Un navigateur avec WebGL suffit. Glisse dans **Salle** pour tourner autour du rack, clique une machine pour l’ouvrir.

Prérequis communs : Node.js **22** (npm est inclus). Aucune base de données n’est nécessaire : sans `DATABASE_URL`, le jeu tourne tel quel. Ne lance pas Vite à la main (`npx vite`) : `npm run dev` charge `.grok/app-env.json`, qui laisse l’authentification désactivée.

Le serveur de développement écoute le port **8080**. Libère-le avant de démarrer.

## Linux

```bash
git clone https://github.com/Hyperion60/uptime-bastien.git
cd uptime-bastien
git checkout 3d
npm ci
npm run dev
```

Ouvre [http://localhost:8080](http://localhost:8080). Arrêt : `Ctrl+C`.

Node 22 via nvm, si la version du système est plus ancienne :

```bash
nvm install 22
nvm use 22
```

## Windows

1. Installe [Node.js 22](https://nodejs.org/) et [Git pour Windows](https://git-scm.com/download/win).
2. Ouvre PowerShell dans le dossier voulu :

```powershell
git clone https://github.com/Hyperion60/uptime-bastien.git
cd uptime-bastien
git checkout 3d
npm ci
npm run dev
```

Ouvre [http://localhost:8080](http://localhost:8080). Arrêt : `Ctrl+C` dans la même fenêtre.

Si `npm ci` est très lent, c’est souvent l’analyse de Windows Defender sur `node_modules`. Le premier install peut prendre plusieurs minutes.

## Version déjà construite

Même machine, sans rechargement à chaud. Après `npm ci` :

```bash
npm run build
npm run preview
```

Le build est servi sur [http://127.0.0.1:8081](http://127.0.0.1:8081). Sous Windows, les mêmes commandes dans PowerShell.

## Docker

Docker Desktop (Windows, avec le backend WSL2) ou Docker Engine (Linux). Depuis la branche `3d` :

```bash
docker compose up --build
```

Ouvre [http://localhost:8080](http://localhost:8080). L’image construit l’application puis la sert. Arrêt : `Ctrl+C`, puis `docker compose down`.

Sans Compose :

```bash
docker build -t uptime-3d .
docker run --rm -p 8080:8080 uptime-3d
```

## Sauvegarde

La partie vit dans le navigateur (clé `uptime-save-v1`). Vider les données du site l’efface. Le menu **Partie** permet d’exporter et d’importer un fichier JSON.

## En cas de blocage

| Symptôme | Piste |
|---|---|
| `EADDRINUSE` ou port déjà pris | Un autre programme occupe le 8080 (ou le 8081 pour `npm run preview`). Arrête-le, ou l’ancien `npm run dev`. |
| Salle noire | Le navigateur doit autoriser WebGL. Réessaie dans Chrome, Edge ou Firefox à jour. Un bloqueur très agressif peut empêcher le canvas. |
| Page de connexion au lieu du jeu | Tu n’es pas sur `3d`, ou Vite a été lancé sans `npm run dev`. Vérifie `git branch` et la présence de `.grok/app-env.json` (`VITE_AUTH_ENABLED` doit valoir `false`). |
| `npm ci` échoue | `node -v` doit afficher une 22.x. Supprime `node_modules` et relance `npm ci`. |
| Docker ne répond pas sur localhost | Le conteneur doit publier `8080:8080`. Sur Windows, Docker Desktop doit être démarré. |
