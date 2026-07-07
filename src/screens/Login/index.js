import { View, Text, StyleSheet, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { AntDesign } from "@expo/vector-icons";
import Logo from "../../components/Logo";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { COLORS } from "../../constants/theme";

export default function Login({ navigation }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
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

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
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

            <Input icon="mail-outline" placeholder="Correo electrónico" />

            <Input
              icon="lock-closed-outline"
              placeholder="Contraseña"
              secureTextEntry
              showPassword={showPassword}
              onToggleSecure={() => setShowPassword((s) => !s)}
            />

            <Button title="Iniciar sesión" onPress={() => navigation.navigate("Home")} />

            <View style={styles.dividerRow}>
              <View style={styles.line} />
              <Text style={styles.or}>o</Text>
              <View style={styles.line} />
            </View>

            <TouchableOpacity style={styles.google}>
              <AntDesign name="google" size={22} color="#EA4335" />
              <Text style={styles.googleText}>Continuar con Google</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
              <Text style={styles.link}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <Text style={styles.registerRow}>
                <Text style={styles.registerText}>¿No tienes una cuenta? </Text>
                <Text style={styles.registerLink}>Registrarse</Text>
              </Text>
            </TouchableOpacity>

          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    backgroundColor: COLORS.primary,
    height: 185,
    borderBottomLeftRadius: 55,
    borderBottomRightRadius: 55,
    justifyContent: "center",
    alignItems: "center",
  },

  appName: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: "700",
    marginTop: 10,
  },

  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 35,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
  },

  subtitle: {
    color: COLORS.subtitle,
    marginTop: 5,
    marginBottom: 20,
    fontSize: 15,
  },

  google: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 55,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 18,
    backgroundColor: "white",
  },

  googleText: {
    marginLeft: 12,
    fontWeight: "600",
    fontSize: 16,
    color: COLORS.text,
  },

  link: {
    textAlign: "center",
    color: COLORS.primary,
    marginTop: 25,
    fontWeight: "600",
  },

  register: {
    textAlign: "center",
    marginTop: 18,
    fontWeight: "700",
    color: COLORS.secondary,
  },
  slogan: {
    color: COLORS.white,
    opacity: 0.85,
    marginTop: 10,
    fontSize: 13,
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    width: "100%",
  },

  line: {
    height: 1,
    backgroundColor: COLORS.border,
    flex: 1,
  },

  or: {
    marginHorizontal: 12,
    color: COLORS.subtitle,
  },

  registerRow: {
    textAlign: "center",
    marginTop: 18,
  },

  registerText: {
    color: COLORS.subtitle,
  },

  registerLink: {
    color: COLORS.primary,
    fontWeight: "700",
  },
});