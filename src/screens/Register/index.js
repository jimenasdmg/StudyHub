import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { AntDesign } from "@expo/vector-icons";

import Logo from "../../components/Logo";
import Input from "../../components/Input";
import Button from "../../components/Button";

import { COLORS } from "../../constants/theme";

export default function Register({ navigation }) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#5B5FEF", "#7C3AED"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Logo size={105} icon />

        <Text style={styles.appName}>StudyHub</Text>

        <Text style={styles.slogan}>
          Organiza tu aprendizaje
        </Text>
      </LinearGradient>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <SafeAreaView style={{ flex: 1 }} edges={["left", "right", "bottom"]}>
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.title}>Crear cuenta ✨</Text>

            <Text style={styles.subtitle}>Completa los datos para comenzar.</Text>

            <Input icon="person-outline" placeholder="Nombre completo" />

            <Input icon="mail-outline" placeholder="Correo electrónico" />

            <Input icon="lock-closed-outline" placeholder="Contraseña" secureTextEntry />

            <Input icon="lock-closed-outline" placeholder="Confirmar contraseña" secureTextEntry />

            <Button title="Crear cuenta" onPress={() => {}} />

            <View style={styles.dividerRow}>
              <View style={styles.line} />
              <Text style={styles.or}>o</Text>
              <View style={styles.line} />
            </View>

            <TouchableOpacity style={styles.google}>
              <AntDesign name="google" size={22} color="#EA4335" />
              <Text style={styles.googleText}>Continuar con Google</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 25 }}>
              <Text style={styles.registerRow}>
                <Text style={styles.registerText}>¿Ya tienes una cuenta? </Text>
                <Text style={styles.registerLink}>Iniciar sesión</Text>
              </Text>
            </TouchableOpacity>

          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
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
  },

  slogan: {
    color: COLORS.white,
    marginTop: 8,
    opacity: 0.9,
    fontSize: 13,
  },

  content: {
    paddingHorizontal: 25,
    paddingTop: 35,
    paddingBottom: 40,
    flexGrow: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
  },

  subtitle: {
    marginTop: 5,
    marginBottom: 20,
    color: COLORS.subtitle,
    fontSize: 15,
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },

  or: {
    marginHorizontal: 10,
    color: COLORS.subtitle,
  },

  google: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 55,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    marginTop: 20,
    backgroundColor: COLORS.white,
  },

  googleText: {
    marginLeft: 12,
    fontWeight: "600",
    color: COLORS.text,
    fontSize: 16,
  },

  registerRow: {
    textAlign: "center",
  },

  registerText: {
    color: COLORS.subtitle,
  },

  registerLink: {
    color: COLORS.primary,
    fontWeight: "700",
  },
});