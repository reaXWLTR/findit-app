import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBccYQQkFm4GlSAzAeAn5MTA0gUzyB6ieY",
  authDomain: "findit-final.firebaseapp.com",
  projectId: "findit-final",
  storageBucket: "findit-final.firebasestorage.app",
  messagingSenderId: "869924055048  ",
  appId: "1:869924055048:web:c1023cdb2e1585578349bd",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);