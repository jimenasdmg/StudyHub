import {
  View,
  Text,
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

import styles from "./styles";
import useRegisterController from "./controller";

export default function Register({ navigation }) {
  const {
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
  } = useRegisterController(navigation);

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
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
          <Text style={styles.title}>Crear cuenta ✨</Text>

          <Text style={styles.subtitle}>Completa los datos para comenzar.</Text>

          <Input
            icon="person-outline"
            placeholder="Nombre completo"
            value={name}
            onChangeText={setName}
          />

          <Input
            icon="mail-outline"
            placeholder="Correo electrónico"
            value={email}
            onChangeText={setEmail}
          />

          <Input
            icon="lock-closed-outline"
            placeholder="Contraseña"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Input
            icon="lock-closed-outline"
            placeholder="Confirmar contraseña"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <Button
            title={loading ? "Creando cuenta..." : "Crear cuenta"}
            onPress={handleRegister}
            disabled={loading}
          />

          <View style={styles.dividerRow}>
            <View style={styles.line} />
            <Text style={styles.or}>o</Text>
            <View style={styles.line} />
          </View>

          <TouchableOpacity style={styles.google}>
            <AntDesign name="google" size={22} color="#EA4335" />
            <Text style={styles.googleText}>Continuar con Google</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={goBackToLogin} style={{ marginTop: 25 }}>
            <Text style={styles.registerRow}>
              <Text style={styles.registerText}>¿Ya tienes una cuenta? </Text>
              <Text style={styles.registerLink}>Iniciar sesión</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
