import { useState } from "react";
import { Alert } from "react-native";
import { GoogleSignin } from "@react-native-google-signin/google-signin";

import {
  GoogleAuthProvider,
  signInWithCredential,
} from "firebase/auth";

import { doc, getDoc } from "firebase/firestore";

import { db, auth } from "../../services/firebase/firebaseConfig";
import { createUserProfile } from "../../services/firebase/userService";
import { loginUser } from "../../services/firebase/authService";

import { validateLoginFields } from "./validation";

export default function useLoginController(navigation) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleShowPassword = () => setShowPassword((s) => !s);

  const handleLogin = async () => {
    const { valid, title, message } = validateLoginFields(email, password);
    if (!valid) {
      return Alert.alert(title, message);
    }

    try {
      setLoading(true);

      await loginUser(email.trim().toLowerCase(), password);

      navigation.replace("Main");

    } catch (error) {
      let message = "Ocurrió un error.";

      switch (error.code) {
        case "auth/invalid-credential":
          message = "Correo o contraseña incorrectos.";
          break;
        case "auth/user-not-found":
          message = "No existe una cuenta con ese correo.";
          break;
        case "auth/wrong-password":
          message = "Contraseña incorrecta.";
          break;
        case "auth/invalid-email":
          message = "Correo electrónico inválido.";
          break;
        case "auth/too-many-requests":
          message = "Demasiados intentos. Intenta nuevamente en unos minutos.";
          break;
        default:
          message = error.message;
      }

      Alert.alert("Error", message);

    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);

      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const response = await GoogleSignin.signIn();

      const idToken = response.data?.idToken;

      if (!idToken) {
        throw new Error("No se obtuvo idToken de Google");
      }

      const credential = GoogleAuthProvider.credential(idToken);

      const result = await signInWithCredential(auth, credential);

      const userRef = doc(db, "users", result.user.uid);
      const userSnap = await getDoc(userRef);
      if (!userSnap.exists()) {
        await createUserProfile(result.user.uid, {
          name: result.user.displayName || "",
          email: result.user.email,
          photo: result.user.photoURL || "",
          career: "",
          university: "",
        });
      }

      console.log("Usuario Google:", result.user.email);
      navigation.replace("Main");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", error.message || "Error en inicio de sesión con Google");
    } finally {
      setLoading(false);
    }
  };

  const goToForgotPassword = () => navigation.navigate("ForgotPassword");
  const goToRegister = () => navigation.navigate("Register");

  return {
    showPassword,
    toggleShowPassword,
    email,
    setEmail,
    password,
    setPassword,
    loading,
    handleLogin,
    handleGoogleSignIn,
    goToForgotPassword,
    goToRegister,
  };
}
