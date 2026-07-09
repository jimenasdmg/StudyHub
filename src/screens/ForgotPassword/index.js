import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import Logo from "../../components/Logo";
import Input from "../../components/Input";
import Button from "../../components/Button";

import styles from "./styles";
import useForgotController from "./controller";

export default function ForgotPassword({ navigation }) {
  const { email, setEmail, loading, handleReset, goBack } = useForgotController(navigation);

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>

      <LinearGradient
        colors={["#5B5FEF", "#7C3AED"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >

        <Logo size={95} icon />

        <Text style={styles.appName}>
          StudyHub
        </Text>

        <Text style={styles.slogan}>
          Recupera tu acceso
        </Text>

      </LinearGradient>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 24}
      >

        <View style={styles.content}>

            <Text style={styles.title}>
              ¿Olvidaste tu contraseña?
            </Text>

            <Text style={styles.subtitle}>
              Escribe el correo con el que creaste tu cuenta.
              Te enviaremos un enlace para restablecer tu contraseña.
            </Text>

            <Input
              icon="mail-outline"
              placeholder="Correo electrónico"
              value={email}
              onChangeText={setEmail}
            />

            <Button
              title={
                loading
                  ? "Enviando..."
                  : "Enviar enlace"
              }
              onPress={handleReset}
              disabled={loading}
            />

            <Text
              style={styles.back}
              onPress={goBack}
            >
              Volver al inicio de sesión
            </Text>

          </View>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}