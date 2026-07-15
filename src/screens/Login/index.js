import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { AntDesign } from "@expo/vector-icons";

import Logo from "../../components/Logo";
import Input from "../../components/Input";
import Button from "../../components/Button";

import styles from "./styles";
import useLoginController from "./controller";

export default function Login({ navigation }) {
  const {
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
  } = useLoginController(navigation);

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Encabezado */}
      <LinearGradient
        colors={["#5B5FEF", "#7C3AED"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Logo size={105} icon />

        <Text style={styles.appName}>StudyHub</Text>
        <Text style={styles.slogan}>Organiza tu aprendizaje</Text>
      </LinearGradient>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 24}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>¡Bienvenido de nuevo!</Text>

          <Text style={styles.subtitle}>
            Tu espacio para aprender empieza aquí.
          </Text>

          <Input
            icon="mail-outline"
            placeholder="Correo electrónico"
            value={email}
            onChangeText={setEmail}
          />

          <Input
            icon="lock-closed-outline"
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            showPassword={showPassword}
            onToggleSecure={toggleShowPassword}
          />

          <Button
            title={loading ? "Ingresando..." : "Iniciar sesión"}
            onPress={handleLogin}
            disabled={loading}
          />

          <View style={styles.dividerRow}>
            <View style={styles.line} />
            <Text style={styles.or}>o</Text>
            <View style={styles.line} />
          </View>

          {Platform.OS === "android" ? (
            <TouchableOpacity
              style={styles.google}
              onPress={handleGoogleSignIn}
            >
              <AntDesign name="google" size={22} color="#EA4335" />
              <Text style={styles.googleText}>Continuar con Google</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.google, { opacity: 0.7 }]}
              disabled
            >
              <AntDesign name="google" size={22} color="#EA4335" />
              <Text style={styles.googleText}>
                Próximamente disponible en iOS
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity onPress={goToForgotPassword}>
            <Text style={styles.link}>¿Olvidaste tu contraseña?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={goToRegister}>
            <Text style={styles.registerRow}>
              <Text style={styles.registerText}>¿No tienes una cuenta? </Text>
              <Text style={styles.registerLink}>Registrarse</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
