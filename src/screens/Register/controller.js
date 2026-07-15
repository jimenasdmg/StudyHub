import { useState } from "react";
import { Alert } from "react-native";

import { registerUser } from "../../services/firebase/authService";
import {
  createUserProfile,
  testFirestore,
} from "../../services/firebase/userService";

import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from "./validation";

export default function useRegisterController(navigation) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const nameCheck = validateName(name);
    if (!nameCheck.valid)
      return Alert.alert(nameCheck.title, nameCheck.message);

    const emailCheck = validateEmail(email);
    if (!emailCheck.valid)
      return Alert.alert(emailCheck.title, emailCheck.message);

    const pwdCheck = validatePassword(password);
    if (!pwdCheck.valid) return Alert.alert(pwdCheck.title, pwdCheck.message);

    const confirmCheck = validateConfirmPassword(password, confirmPassword);
    if (!confirmCheck.valid)
      return Alert.alert(confirmCheck.title, confirmCheck.message);

    try {
      setLoading(true);
      await testFirestore();
      const userCredential = await registerUser(
        email.trim().toLowerCase(),
        password,
      );
      await createUserProfile(userCredential.user.uid, {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        photo: "",
        career: "",
        university: "",
      });

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      Alert.alert("¡Cuenta creada!", "Tu cuenta se creó correctamente.", [
        {
          text: "Iniciar sesión",
          onPress: () => navigation.replace("Main"),
        },
      ]);
    } catch (error) {
      switch (error.code) {
        case "auth/email-already-in-use":
          Alert.alert("Correo registrado", "Ese correo ya tiene una cuenta.");
          break;
        case "auth/invalid-email":
          Alert.alert("Correo inválido", "Ingresa un correo válido.");
          break;
        case "auth/weak-password":
          Alert.alert("Contraseña débil", "Debe tener al menos 6 caracteres.");
          break;
        case "auth/too-many-requests":
          Alert.alert(
            "Demasiados intentos",
            "Demasiados intentos. Intenta nuevamente en unos minutos.",
          );
          break;
        default:
          console.log("Firebase Error:", error);
          console.log("Code:", error.code);
          console.log("Message:", error.message);
          Alert.alert(error.code, error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const goBackToLogin = () => navigation.goBack();

  return {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    loading,
    handleRegister,
    goBackToLogin,
  };
}
