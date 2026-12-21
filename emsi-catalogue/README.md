# EMSI Catalogue

Application mobile React Native avec Expo SDK 58, Expo Router, Redux, SQLite et Supabase.

## Installation

1. Créer un projet Supabase vide pour la démonstration. Exécuter `supabase/demo.sql` dans SQL Editor. Les utilisateurs anonymes peuvent consulter, ajouter et supprimer les commandes partagées. Utiliser des données fictives.
2. Copier `.env.example` vers `.env` et renseigner l’URL du projet et sa clé publique (publishable). Ne jamais utiliser de clé secrète ou service_role.
3. Dans le dossier contenant package.json, exécuter `npm ci`, puis `npx expo start --go`. Si Expo Go demande une connexion, utiliser `npx expo login` avec le même compte sur les deux appareils.
4. Scanner le QR avec Expo Go compatible SDK 58 (Caméra sur iPhone). Les comptes fictifs du TP sont dans `src/data/users.js`. Ils fonctionnent localement et ne protègent pas la base distante.

## Commandes

Dans le panier, choisir **Enregistrer la commande** et autoriser la localisation. **Commandes sauvegardées** affiche les articles et le total lus depuis Supabase. Les coordonnées GPS restent dans SQLite sur l’appareil qui a enregistré la commande. La suppression depuis cette liste retire la ligne distante et conserve la copie locale.

Le bouton **Commander** alimente séparément l’historique Redux. La sauvegarde Supabase nécessite une connexion Internet.
