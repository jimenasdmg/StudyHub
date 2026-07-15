import { useState } from "react";
import { Alert } from "react-native";

import { loginUser } from "../../services/firebase/authService";
import { signInWithGoogle as signInWithFirebaseGoogle } from "../../services/firebase/googleAuthService";
import { signIn } from "../../services/firebase/googleSignIn";

import { validateLoginFields } from "./validation";

export default function useLoginController(navigation) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleShowPassword = () => setShowPassword((s) => !s);

  const handleLogin = async () => {
    const check = validateLoginFields(email, password);
    if (!check.valid) return Alert.alert(check.title, check.message);

    try {
      setLoading(true);
      await loginUser(email.trim().toLowerCase(), password);
      navigation.replace("Main");
    } catch (error) {
      switch (error.code) {
        case "auth/invalid-email":
          Alert.alert("Correo inválido", "Ingresa un correo válido.");
          break;
        case "auth/wrong-password":
          Alert.alert(
            "Credenciales inválidas",
            "Correo o contraseña incorrectos.",
          );
          break;
        case "auth/user-not-found":
          Alert.alert(
            "Usuario no encontrado",
            "No existe una cuenta con ese correo.",
          );
          break;
        default:
          console.log("Login error:", error);
          Alert.alert("Error", error.message || "Error al iniciar sesión");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);

      const idToken = await signIn();

      if (!idToken) throw new Error("No se obtuvo idToken de Google.");

      await signInWithFirebaseGoogle(idToken);

      navigation.replace("Main");
    } catch (error) {
      console.log(error);

      let message = "Ocurrió un error al iniciar sesión con Google.";

      switch (error.code) {
        case "auth/account-exists-with-different-credential":
          message =
            "Ya existe una cuenta registrada con este correo. Inicia sesión con el método que utilizaste originalmente.";
          break;

        case "auth/credential-already-in-use":
          message = "Esta cuenta de Google ya está vinculada a otro usuario.";
          break;

        case "auth/invalid-credential":
          message =
            "La sesión de Google ya no es válida. Selecciona nuevamente tu cuenta e inténtalo otra vez.";
          break;

        default:
          message = error.message || message;
      }

      Alert.alert("Error", message);
    } finally {
      setLoading(false);
    }
  };

  const goToForgotPassword = () => navigation.navigate("ForgotPassword");
  const goToRegister = () => navigation.navigate("Register");

  return {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    toggleShowPassword,
    loading,
    handleLogin,
    handleGoogleSignIn,
    goToForgotPassword,
    goToRegister,
  };
}
