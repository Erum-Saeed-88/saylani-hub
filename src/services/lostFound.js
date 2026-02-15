// src/services/lostFoundService.js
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

const COLLECTION_NAME = "lost_found_items";

// Create new lost/found item
export const createLostFoundItem = async (data) => {
  return addDoc(collection(db, COLLECTION_NAME), {
    ...data,
    userId: auth.currentUser.uid,
    createdAt: serverTimestamp(),
    status: data.status || "Pending"
  });
};

// Get real-time user's own items
export const getUserLostFoundItems = (callback) => {
  if (!auth.currentUser) return () => {};

  const q = query(
    collection(db, COLLECTION_NAME),
    where("userId", "==", auth.currentUser.uid),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(items);
  });
};