// src/services/complaintsService.js
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  serverTimestamp 
} from "firebase/firestore";
import { db, auth } from "./firebase";

const COLLECTION_NAME = "complaints";

// Create new complaint
export const createComplaint = async (data) => {
  return addDoc(collection(db, COLLECTION_NAME), {
    ...data,
    userId: auth.currentUser.uid,
    createdAt: serverTimestamp(),
    status: data.status || "Submitted"
  });
};

// Get real-time user's own complaints
export const getUserComplaints = (callback) => {
  if (!auth.currentUser) return () => {};

  const q = query(
    collection(db, COLLECTION_NAME),
    where("userId", "==", auth.currentUser.uid),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    const complaints = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(complaints);
  });
};