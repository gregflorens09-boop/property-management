# Guide de déploiement — Gestion Biens

Ce guide t'accompagne pas à pas pour mettre ton application en ligne, gratuitement,
avec une vraie URL accessible depuis n'importe quel navigateur ou téléphone.

Deux étapes : **Firebase** (la base de données partagée) puis **Vercel** (l'hébergement).
Compte 15-20 minutes pour tout configurer la première fois.

---

## Étape 1 — Créer ton projet Firebase (la base de données)

1. Va sur **https://console.firebase.google.com**
2. Connecte-toi avec un compte Google (créé un si besoin, c'est gratuit)
3. Clique sur **"Ajouter un projet"**
4. Donne un nom à ton projet, par exemple `gestion-biens-maurice`
5. Désactive Google Analytics si proposé (pas nécessaire) puis clique **"Créer le projet"**
6. Attends quelques secondes que le projet se crée, puis clique **"Continuer"**

### Activer Firestore (la base de données)

7. Dans le menu de gauche, clique sur **"Firestore Database"** (sous la section Build)
8. Clique sur **"Créer une base de données"**
9. Choisis l'emplacement le plus proche de Maurice : **`eur3 (europe-west)`** est un bon choix
10. Sélectionne **"Démarrer en mode test"** (on sécurisera après) puis **"Activer"**

### Récupérer ta configuration

11. Clique sur l'icône d'engrenage ⚙️ en haut à gauche, puis **"Paramètres du projet"**
12. Descends jusqu'à la section **"Vos applications"**
13. Clique sur l'icône **`</>`** (Web) pour ajouter une app web
14. Donne un nom (ex: `gestion-biens-web`), **ne coche pas** Firebase Hosting, clique **"Enregistrer l'application"**
15. Firebase t'affiche un bloc de code avec `firebaseConfig = { ... }` — **copie ces valeurs**

### Mettre à jour ton fichier

16. Ouvre le fichier **`firebase-config.js`** (fourni avec ton app)
17. Remplace les valeurs `REMPLACE_...` par celles que Firebase t'a données. Exemple :

```js
const firebaseConfig = {
  apiKey: "AIzaSyB-xxxxxxxxxxxxxxxxxxxxxxxx",
  authDomain: "gestion-biens-maurice.firebaseapp.com",
  projectId: "gestion-biens-maurice",
  storageBucket: "gestion-biens-maurice.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

18. Sauvegarde le fichier

### Sécuriser ta base de données (important !)

Le "mode test" autorise tout le monde à lire/écrire pendant 30 jours, puis se bloque automatiquement.
Pour le sécuriser correctement dès le départ :

19. Retourne dans **Firestore Database** → onglet **"Règles"**
20. Remplace le contenu par :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

> **Note de sécurité** : cette règle ouvre la base à quiconque connaît l'URL de ton app.
> C'est correct pour démarrer en interne à deux, mais si tu veux plus de sécurité plus tard
> (ex: protéger par mot de passe), reviens me voir — je peux t'aider à ajouter
> l'authentification Firebase (Google Sign-In par exemple) en 10 minutes.

21. Clique **"Publier"**

✅ Firebase est prêt !

---

## Étape 2 — Déployer sur Vercel (mettre en ligne)

### Créer ton compte

1. Va sur **https://vercel.com/signup**
2. Inscris-toi avec ton compte **GitHub** (le plus simple) — crée un compte GitHub gratuit si tu n'en as pas sur **https://github.com/signup**

### Méthode simple — Déploiement par glisser-déposer (sans GitHub)

Vercel permet de déployer juste en uploadant le dossier, sans passer par GitHub :

1. Une fois connecté sur Vercel, clique sur **"Add New..."** → **"Project"**
2. Choisis l'onglet **"Deploy"** ou cherche l'option d'upload direct de dossier
3. Si cette option n'apparaît pas directement, utilise plutôt la méthode CLI ci-dessous (plus fiable)

### Méthode recommandée — Via la ligne de commande Vercel CLI

C'est en réalité la méthode la plus simple et fiable :

1. Installe Node.js si tu ne l'as pas déjà : **https://nodejs.org** (version LTS)
2. Ouvre un terminal (Invite de commande sur Windows, Terminal sur Mac)
3. Installe Vercel CLI :
```bash
npm install -g vercel
```
4. Navigue jusqu'au dossier contenant tes fichiers (`index.html`, `app.js`, `firebase-config.js`, `manifest.json`, `icon.svg`) :
```bash
cd chemin/vers/le/dossier/webapp
```
5. Lance le déploiement :
```bash
vercel
```
6. La première fois, Vercel te demande de te connecter (un lien s'ouvre dans ton navigateur) — connecte-toi avec ton compte GitHub
7. Réponds aux questions :
   - "Set up and deploy?" → **Y** (oui)
   - "Which scope?" → choisis ton compte
   - "Link to existing project?" → **N** (non, c'est un nouveau projet)
   - "What's your project's name?" → `gestion-biens` (ou autre nom)
   - "In which directory is your code located?" → laisse `./` (par défaut)
   - Les questions suivantes sur les frameworks → laisse les valeurs par défaut (appuie sur Entrée)
8. Vercel déploie et t'affiche une URL, par exemple :
```
https://gestion-biens-xxxx.vercel.app
```

✅ Ton app est en ligne ! Cette URL est accessible depuis n'importe quel navigateur, sur ordinateur ou mobile.

### Mises à jour futures

Chaque fois que tu modifies un fichier et que tu veux republier les changements,
retourne dans le dossier et relance simplement :
```bash
vercel --prod
```

---

## Étape 3 — Utiliser l'app sur ton téléphone comme une "vraie app"

1. Ouvre l'URL Vercel (ex: `https://gestion-biens-xxxx.vercel.app`) dans Safari (iPhone) ou Chrome (Android)
2. **Sur iPhone (Safari)** : appuie sur le bouton de partage (carré avec flèche) → **"Sur l'écran d'accueil"**
3. **Sur Android (Chrome)** : appuie sur les 3 points en haut à droite → **"Ajouter à l'écran d'accueil"**
4. Une icône apparaît sur ton écran d'accueil, et l'app s'ouvre en plein écran, sans barre de navigateur — comme une vraie app

Fais pareil sur le téléphone de ta copine avec la même URL : vous serez connectés à la même
base de données Firebase, donc vous verrez les mêmes biens, réservations et tâches, mis à jour
en temps réel sur les deux téléphones.

---

## En cas de problème

- **L'app affiche "Firebase non configuré"** → vérifie que tu as bien remplacé toutes les valeurs `REMPLACE_...` dans `firebase-config.js`, sans guillemets manquants
- **L'app affiche "Hors ligne" en permanence** → vérifie dans la console Firebase que Firestore est bien activé, et que les règles de sécurité sont publiées
- **Rien ne se sauvegarde** → ouvre les outils développeur de ton navigateur (F12 ou Cmd+Option+I) → onglet "Console" → regarde s'il y a un message d'erreur en rouge, et envoie-le moi

Si tu bloques sur une étape, montre-moi simplement où tu en es (capture d'écran ou message d'erreur)
et je t'aide à débugger.
