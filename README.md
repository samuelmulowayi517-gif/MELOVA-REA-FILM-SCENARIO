# MELOVA REA FILM & SERIES

Paquet de départ pour dépôt GitHub et déploiement Cloudflare Pages.

## Fichiers
- `index.html` : interface web REA v02 existante.
- `functions/health.js` : route `/health` indiquant l'état de la passerelle Cloudflare (version 08.3.0).
- `_headers` : en-têtes HTTP.

## Déploiement
Pour Cloudflare Pages connecté à GitHub, utiliser la racine du dépôt comme répertoire de sortie et ne définir aucune commande de build pour ce paquet statique.

## Limite importante
Ce paquet contient l'interface web et la route de diagnostic `/health`. Il ne contient pas encore le moteur serveur complet de génération/analyse vidéo ni un fournisseur IA configuré. Les fonctions qui dépendent de ce backend nécessitent un service externe et ses secrets `REA_PROVIDER_URL` et `REA_PROVIDER_API_KEY` configurés dans Cloudflare.
