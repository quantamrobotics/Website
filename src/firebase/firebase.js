import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
export const db = getFirestore(app);

export const auth = getAuth(app);

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA1pNICqTbdM-KkhPP1iIRu6cQrMq6u2DI",
  authDomain: "qubotics-c75ba.firebaseapp.com",
  projectId: "qubotics-c75ba",
  storageBucket: "qubotics-c75ba.firebasestorage.app",
  messagingSenderId: "1030330093376",
  appId: "1:1030330093376:web:b686f2ba9bb46c597c34a5",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
