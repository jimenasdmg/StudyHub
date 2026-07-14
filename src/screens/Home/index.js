import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Image,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons, Ionicons, AntDesign } from "@expo/vector-icons";

import styles from "./styles";
import useHomeController from "./controller";
import { COLORS } from "../../constants/colors";

import QuickAccessCard from "./components/QuickAccessCard";
import Card from "../../components/UI/Card";

export default function Home({ navigation }) {
  const {
    userName,
    onPressAvatar,
    quickAccess,
    loading,
    error,
    dashboard,
    goToScreen,
  } = useHomeController(navigation);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>{userName ? `Hola, ${userName.split(" ")[0]} 👋` : "¡Bienvenido!"}</Text>
            <Text style={styles.userName}>{userName || ""}</Text>
          </View>

          <TouchableOpacity onPress={onPressAvatar} style={styles.avatarWrap}>
            <Image
              source={require("../../assets/logos/studyhub-icon.png")}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.searchWrap}>
          <Ionicons name="search" size={20} color={COLORS.subtitle} />
          <TextInput
            placeholder="Buscar tareas, notas..."
            placeholderTextColor={COLORS.subtitle}
            style={styles.searchInput}
            editable={false}
          />
        </View>

        <View style={styles.quickAccessGrid}>
          {quickAccess.map((item) => (
            <QuickAccessCard
              key={item.key}
              title={item.title}
              icon={item.icon}
              onPress={() => goToScreen(item.screen)}
            />
          ))}
        </View>

        <Card style={{ marginBottom: 16 }}>
          <Text style={styles.sectionTitle}>Resumen</Text>

          {loading ? (
            <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 8 }} />
          ) : error ? (
            <Text style={{ color: "red", marginTop: 8 }}>Error al cargar la información.</Text>
          ) : (
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 12 }}>
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 20, fontWeight: "700" }}>{dashboard.subjectCount ?? 0}</Text>
                <Text style={{ color: COLORS.subtitle }}>Materias</Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 20, fontWeight: "700" }}>{dashboard.tasksTotal ?? 0}</Text>
                <Text style={{ color: COLORS.subtitle }}>Tareas</Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 20, fontWeight: "700" }}>{dashboard.pendingCount ?? 0}</Text>
                <Text style={{ color: COLORS.subtitle }}>Pendientes</Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 20, fontWeight: "700" }}>{dashboard.completedCount ?? 0}</Text>
                <Text style={{ color: COLORS.subtitle }}>Completadas</Text>
              </View>
            </View>
          )}
        </Card>

        <Card style={{ marginBottom: 16 }}>
          <Text style={styles.sectionTitle}>Próxima entrega</Text>

          {loading ? (
            <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 8 }} />
          ) : dashboard.tasksTotal === 0 ? (
            <Text style={{ color: COLORS.subtitle, marginTop: 12 }}>Crea tu primera tarea para comenzar.</Text>
          ) : !dashboard.nextDueTask ? (
            <Text style={{ color: COLORS.subtitle, marginTop: 12 }}>No tienes entregas pendientes.</Text>
          ) : (
            <View style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: "700" }}>{dashboard.nextDueTask.subjectName || dashboard.nextDueTask.subject || "-"}</Text>
              <Text style={{ fontSize: 16, marginTop: 6 }}>{dashboard.nextDueTask.title || dashboard.nextDueTask.name}</Text>
              <Text style={{ color: COLORS.subtitle, marginTop: 6 }}>{dashboard.nextDueTask.dueDate}</Text>
              <Text style={{ marginTop: 6 }}>{dashboard.nextDueTask.priority === "high" ? "🔴 Alta" : dashboard.nextDueTask.priority === "medium" ? "🟡 Media" : "🟢 Baja"}</Text>
            </View>
          )}
        </Card>

        <Card style={{ marginBottom: 16 }}>
          <Text style={styles.sectionTitle}>Próxima materia</Text>

          {loading ? (
            <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 8 }} />
          ) : dashboard.subjectCount === 0 ? (
            <Text style={{ color: COLORS.subtitle, marginTop: 12 }}>Aún no tienes materias registradas.</Text>
          ) : (
            <View style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: "700" }}>{dashboard.nextSubject?.name}</Text>
              <Text style={{ color: COLORS.subtitle, marginTop: 6 }}>{dashboard.nextSubject?.schedule || "Horario no disponible"}</Text>
            </View>
          )}
        </Card>

      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => Alert.alert("Próximamente")}
        activeOpacity={0.9}
      >
        <AntDesign name="plus" size={22} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}