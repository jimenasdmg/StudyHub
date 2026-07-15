import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";

import { Platform } from "react-native";

import { auth } from "./firebaseConfig";

export const registerUser = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = async () => {
  try {
    if (Platform.OS === "android") {
      try {
        const {
          GoogleSignin,
        } = require("@react-native-google-signin/google-signin");

        const hasPrev = await GoogleSignin.hasPreviousSignIn();

        if (hasPrev) {
          try {
            await GoogleSignin.signOut();
          } catch (e) {
            console.log("Google signOut error:", e);
          }
        }
      } catch (e) {
        console.log("Google SignOut:", e);
      }
    }

    await signOut(auth);
  } catch (error) {
    throw error;
  }
};

export const resetPassword = (email) => {
  return sendPasswordResetEmail(auth, email.trim().toLowerCase());
};
