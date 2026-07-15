import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
  getAuth,
  GoogleAuthProvider,
  signInWithCredential,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCL2xHJrNdNBD3y1MWN1I-UGuMVfBcWoKA",
  authDomain: "studyhub-d796b.firebaseapp.com",
  projectId: "studyhub-d796b",
  storageBucket: "studyhub-d796b.firebasestorage.app",
  messagingSenderId: "624388030823",
  appId: "1:624388030823:web:e4afbaf35916c1d3d76fc2",
};

const app = initializeApp(firebaseConfig);

let auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  auth = getAuth(app);
}

const db = getFirestore(app);

export { auth, db };
export default app;
