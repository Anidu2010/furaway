import { getApps, initializeApp, getApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDwwrlCN6L5gsMJcpYV57PmFJBZ6EFkFhw",
  authDomain: "furaway10.firebaseapp.com",
  projectId: "furaway10",
  storageBucket: "furaway10.firebasestorage.app",
  messagingSenderId: "529017184885",
  appId: "1:529017184885:web:8f4709fdbbc93178f5ce3c",
  measurementId: "G-CDT0NSMXD4",
};

const app = !getApps().lenght ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export { app, auth, provider, db };
