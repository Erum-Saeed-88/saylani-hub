// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";   // uncomment if you add image upload later

const firebaseConfig = {
  apiKey: "AIzaSyD07Q5K7yXchXdFzA97pXg3LT1ZkUNv2ZY",
  authDomain: "it-management-system-b62e9.firebaseapp.com",
  projectId: "it-management-system-b62e9",
  storageBucket: "it-management-system-b62e9.firebasestorage.app",
  messagingSenderId: "786953084884",
  appId: "1:786953084884:web:0bac12bc87596aa22f0041",
  measurementId: "G-9NFMVKTQLH"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db   = getFirestore(app);
// export const storage = getStorage(app);   // if needed later