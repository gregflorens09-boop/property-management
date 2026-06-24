# Gestion Biens — App interne de gestion

Application web pour gérer en interne (toi et ta copine uniquement — invisible
des clients et des propriétaires) :

- Vos biens en location courte durée
- Les réservations (arrivées / départs)
- 3 catégories de tâches par bien :
  - **Ménage & inspection** (avant/après chaque séjour)
  - **Maintenance récurrente** (entretien régulier : extincteurs, équipements...)
  - **Travaux & réparations** (casse, réparations, gros travaux)

Les données sont partagées en temps réel entre vous deux via Firebase : peu importe
qui ouvre l'app sur son téléphone, vous voyez toujours les mêmes informations à jour.

## Fichiers

- `index.html` — structure et styles de l'app
- `app.js` — toute la logique (affichage, interactions, synchronisation)
- `firebase-config.js` — **à modifier** avec tes propres clés Firebase (voir guide)
- `manifest.json` + `icon.svg` — pour l'ajout à l'écran d'accueil mobile
- `vercel.json` — configuration de déploiement
- `DEPLOIEMENT.md` — **guide complet étape par étape** pour mettre l'app en ligne

## Démarrage rapide

1. Lis `DEPLOIEMENT.md` du début à la fin
2. Configure Firebase (gratuit, ~10 min)
3. Déploie sur Vercel (gratuit, ~5 min)
4. Ajoute l'URL à l'écran d'accueil de vos deux téléphones

## Fonctionnalités clés

- **Vue d'accueil** : aperçu de tous les biens, tâches prioritaires, événements du jour
- **Génération automatique de checklist ménage** : un clic sur une réservation crée les
  7 tâches de ménage standards liées à la date de départ
- **Tri intelligent** : les travaux/réparations urgents apparaissent toujours en premier
- **Mode hors-ligne visible** : un indicateur en haut à droite te dit si tu es connecté

## Pour aller plus loin

Des idées d'améliorations possibles (demande-moi si tu veux que je les ajoute) :
- Authentification (protéger l'accès par mot de passe / compte Google)
- Import de réservations depuis un export Airbnb/Booking
- Templates de checklist personnalisables pour la maintenance récurrente
- Historique des biens supprimés
- Notifications (rappel de tâche, alerte avant arrivée)
