import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAT_EDvKtCByxOZNHgtr7X6SAbfMDTMpd4",
  authDomain: "chat-app-3092b.firebaseapp.com",
  projectId: "chat-app-3092b",
  storageBucket: "chat-app-3092b.firebasestorage.app",
  messagingSenderId: "98360547912",
  appId: "1:98360547912:web:d35eb3589d117a5c89567d",
  measurementId: "G-72W2B7YK3F",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);