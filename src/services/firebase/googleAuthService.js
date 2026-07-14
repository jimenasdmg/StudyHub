import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "./firebaseConfig";
import { createUserProfile } from "./userService";

export async function signInWithGoogle(idToken) {
  if (!idToken) {
    throw new Error("idToken is required for Firebase sign-in.");
  }

  try {
    const credential = GoogleAuthProvider.credential(idToken);
    const userCredential = await signInWithCredential(auth, credential);
    const userRef = doc(db, "users", userCredential.user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await createUserProfile(userCredential.user.uid, {
        name: userCredential.user.displayName || "",
        email: userCredential.user.email || "",
        photo: userCredential.user.photoURL || "",
        career: "",
        university: "",
      });
    }

    return userCredential;
  } catch (error) {
    console.error("[GoogleAuth][Firebase] error:", error);
    throw error;
  }
}
