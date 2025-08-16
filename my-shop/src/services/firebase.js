import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAaJZMAFOq_FXAXZGHzd6Mt0r1cc9kgbl0",
  authDomain: "tmdt-b482f.firebaseapp.com",
  projectId: "tmdt-b482f",
  storageBucket: "tmdt-b482f.firebasestorage.app",
  messagingSenderId: "312779780087",
  appId: "1:312779780087:web:bf3a3f33883a1c81a408f2",
  measurementId: "G-ZW8QST8887",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
