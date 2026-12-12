# React CI/CD — Convertisseur de températures

Mini-projet React et Vite pour découvrir le déploiement continu avec GitLab Pages. L’application convertit des températures Celsius et Fahrenheit sans serveur backend.

## Prérequis

- Node.js 24 LTS et npm.

Si tu utilises nvm : `nvm install 24` puis `nvm use 24`.

## Installation

```bash
npm ci
```

Si tu disposes de l’archive de préparation sans `package-lock.json`, génère d’abord ce fichier avec `npm install`. Le fichier de verrouillage doit être versionné avant d’utiliser `npm ci`.

## Développement

```bash
npm run dev
```

Ouvre l’adresse affichée dans le terminal.

## Tests et qualité du code

| Commande | Description |
| --- | --- |
| `npm run test:unit` | Tests unitaires des fonctions de conversion |
| `npm run test:component` | Tests du composant React avec Testing Library |
| `npm test` | Tous les tests (sans mode watch) |
| `npm run lint` | Analyse statique du JavaScript avec ESLint |

## Compilation

```bash
npm run build
npm run preview
```

Vite génère les fichiers statiques de production dans `dist/`. La commande `preview` permet de vérifier localement le résultat de la compilation. Les chemins relatifs configurés dans Vite permettent également de publier le site dans un sous-dossier.

## Organisation

- `src/App.jsx` : interface et interactions.
- `src/utils/temperature.js` : fonctions de conversion.
- `src/tests/` : tests unitaires et tests du composant.
