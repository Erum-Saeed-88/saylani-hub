// src/services/authService.js
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { auth } from "./firebase";

// Register new user
export const signup = async (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Login user
export const login = async (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Logout
export const logout = async () => {
  return signOut(auth);
};

// Listen to auth state changes (used in App.js or context)
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};