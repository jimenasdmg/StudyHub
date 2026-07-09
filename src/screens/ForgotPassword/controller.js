import { useState } from "react";
import { Alert } from "react-native";
import { resetPassword } from "../../services/firebase/authService";
import { isValidEmail } from "../../utils/validationUtils";

export default function useForgotController(navigation) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {

    if (!email.trim()) {
      return Alert.alert(
        "Correo requerido",
        "Ingresa tu correo electrónico."
      );
    }

    // validar formato de correo
    if (!isValidEmail(email)) {
      return Alert.alert("Correo inválido", "Ingresa un correo válido.");
    }

    try {

      setLoading(true);

      await resetPassword(email);

      Alert.alert(
        "Correo enviado 📩",
        "Te enviamos un enlace para restablecer tu contraseña.",
        [
          {
            text: "Aceptar",
            onPress: () => navigation.goBack(),
          },
        ]
      );

      setEmail("");

    } catch (error) {

      let message = "Ocurrió un error.";

      switch (error.code) {

        case "auth/user-not-found":
          message =
            "No existe una cuenta registrada con ese correo.";
          break;

        case "auth/invalid-email":
          message =
            "Correo electrónico inválido.";
          break;

        default:
          message = error.message;
      }

      Alert.alert("Error", message);

    } finally {

      setLoading(false);

    }
  };

  const goBack = () => navigation.goBack();

  return {
    email,
    setEmail,
    loading,
    handleReset,
    goBack,
  };
}
