// src/services/volunteerService.js
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot,
  serverTimestamp 
} from "firebase/firestore";
import { db, auth } from "./firebase";

const COLLECTION_NAME = "volunteers";

// Create new volunteer registration
export const createVolunteer = async (data) => {
  return addDoc(collection(db, COLLECTION_NAME), {
    ...data,
    userId: auth.currentUser.uid,
    createdAt: serverTimestamp(),
    status: data.status || "Registered"
  });
};

// Get real-time all volunteers (for admin-like view)
export const getAllVolunteers = (callback) => {
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    const volunteers = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(volunteers);
  });
};