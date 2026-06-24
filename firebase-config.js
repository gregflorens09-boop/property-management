// ─────────────────────────────────────────────────────────────────────────
// CONFIGURATION FIREBASE
// ─────────────────────────────────────────────────────────────────────────
// Remplace les valeurs ci-dessous par celles de TON projet Firebase.
// Tu les trouveras dans : Firebase Console > Paramètres du projet > Général
// > "Tes applications" > Configuration SDK
//
// Suis le guide DEPLOIEMENT.md pour savoir où récupérer ces valeurs.
// ─────────────────────────────────────────────────────────────────────────

const firebaseConfig = {
  apiKey: "AIzaSyAhh0m56onfaPcuhkOWQey7wsaHAgtvhJI",
  authDomain: "property-management-app-26bf0.firebaseapp.com",
  projectId: "property-management-app-26bf0",
  storageBucket: "property-management-app-26bf0.firebasestorage.app",
  messagingSenderId: "20090147455",
  appId: "1:20090147455:web:9d32d1c9829c4a5bade54a"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
