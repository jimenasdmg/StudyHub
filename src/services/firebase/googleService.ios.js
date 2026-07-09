import { signOut } from "firebase/auth";
import { auth } from "./firebaseConfig";

export const logoutGoogle = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.log("Error al cerrar sesión (iOS):", error);
    throw error;
  }
};
