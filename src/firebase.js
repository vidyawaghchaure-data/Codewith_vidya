import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

/* PASTE YOUR FIREBASE CONFIG HERE (Firebase Console > Project settings > Your apps > Web app) */
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_AUTH_DOMAIN",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID",
};

export const FIREBASE_ON = !firebaseConfig.apiKey.startsWith("PASTE");
const app = FIREBASE_ON ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
