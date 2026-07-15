import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";

import { db, auth } from "./firebaseConfig";

export const createUserProfile = async (uid, userData) => {
  try {
    console.log("Verificando usuario...");

    const userRef = doc(db, "users", uid);

    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      console.log("El usuario ya existe.");
      return;
    }

    await setDoc(userRef, {
      uid,
      ...userData,
      createdAt: new Date(),
    });

    console.log("Usuario creado correctamente.");
  } catch (e) {
    console.log("ERROR:", e);
  }
};

export const testFirestore = async () => {
  try {
    const snapshot = await getDocs(collection(db, "users"));
    console.log("Conexión OK. Documentos:", snapshot.size);
  } catch (error) {
    console.log("TEST ERROR:", error.code);
    console.log("TEST MESSAGE:", error.message);
    console.log(error);
    throw error;
  }
};

export function subscribeUser(onNext, onError) {
  const user = auth.currentUser;
  if (!user) {
    const err = new Error("User not authenticated");
    if (onError) onError(err);
    return () => {};
  }

  const ref = doc(db, "users", user.uid);
  const unsub = onSnapshot(
    ref,
    (snap) => {
      onNext(snap.exists() ? { id: snap.id, ...snap.data() } : null);
    },
    (err) => onError && onError(err),
  );

  return unsub;
}

export async function updateUser(updates) {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");

  const ref = doc(db, "users", user.uid);
  await updateDoc(ref, updates);
  return true;
}
