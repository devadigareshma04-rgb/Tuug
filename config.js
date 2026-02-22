import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-index.html";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getMessaging } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging.js";

const firebaseConfig = {
  apiKey: "AIzaSyAaOBvbm0JM2e02IMFSM7c8jLSYycctlRo",
  authDomain: "qetf-45c0c.firebaseapp.com",
  projectId: "qetf-45c0c",
  storageBucket: "qetf-45c0c.firebasestorage.app",
  messagingSenderId: "364487916071",
  appId: "1:364487916071:web:7e3ed6c61a933e6440ec02"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const messaging = getMessaging(app);
const googleProvider = new GoogleAuthProvider();

// VAPID Key from Project Settings > Cloud Messaging > Web Config
const VAPID_KEY = "YOUR_VAPID_PUBLIC_KEY"; 

export { auth, db, messaging, googleProvider, VAPID_KEY };