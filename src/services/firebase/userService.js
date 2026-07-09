import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "./firebaseConfig";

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