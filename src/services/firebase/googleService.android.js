import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { signOut } from "firebase/auth";
import { auth } from "./firebaseConfig";

export const logoutGoogle = async () => {
  try {
    await GoogleSignin.signOut();
    await signOut(auth);

  } catch (error) {
    console.log("Error al cerrar sesión:", error);
    throw error;
  }
};
