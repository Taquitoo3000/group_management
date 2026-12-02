import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// La configuración viene de .env.<cliente> (ej. .env.fam, .env.compa) según el --mode de Vite
const e = import.meta.env;
const firebaseConfig = {
  apiKey: e.VITE_FB_API_KEY,
  authDomain: e.VITE_FB_AUTH_DOMAIN,
  projectId: e.VITE_FB_PROJECT_ID,
  storageBucket: e.VITE_FB_STORAGE_BUCKET,
  messagingSenderId: e.VITE_FB_MESSAGING_SENDER_ID,
  appId: e.VITE_FB_APP_ID,
  measurementId: e.VITE_FB_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();
