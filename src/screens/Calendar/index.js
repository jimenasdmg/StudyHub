import React, { useMemo } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import SectionTitle from "../../components/UI/SectionTitle";
import TaskCard from "../../components/UI/TaskCard";
import { SPACING } from "../../constants/spacing";
import useCalendarController from "./controller";
import { COLORS } from "../../constants/colors";

function formatHeader(dateStr) {
  if (!dateStr) return "Sin fecha";

  const d = new Date(String(dateStr));
  if (isNaN(d.getTime())) return "Sin fecha";

  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const isSameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  if (isSameDay(d, today)) return "Hoy";
  if (isSameDay(d, tomorrow)) return "Mañana";

  return d.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function groupByDate(tasks) {
  const groups = {};

  tasks.forEach((t) => {
    const key = t.dueDate ? String(t.dueDate) : "__no_date";
    groups[key] = groups[key] || [];
    groups[key].push(t);
  });

  const keys = Object.keys(groups).sort((a, b) => {
    if (a === "__no_date") return 1;
    if (b === "__no_date") return -1;

    const da = new Date(a);
    const db = new Date(b);

    return da - db;
  });

  return keys.map((k) => ({
    date: k === "__no_date" ? null : k,
    items: groups[k],
  }));
}

export default function Calendar({ navigation }) {
  const {
    tasks,
    subjects,
    loading,
    error,
    filterStatus,
    setFilterStatus,
    filterSubject,
    setFilterSubject,
    search,
    setSearch,
  } = useCalendarController();

  const grouped = useMemo(() => groupByDate(tasks), [tasks]);

  const onPressTask = (task) => {
    navigation.navigate("Tareas", {
      openTaskId: task.id,
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <ScrollView
        contentContainerStyle={{ padding: SPACING.md }}
        showsVerticalScrollIndicator={false}
      >
        <SectionTitle
          title="Calendario"
          subtitle="Próximas tareas agrupadas por fecha"
        />

        <View style={{ marginTop: 12 }}>
          <View style={{ marginBottom: 12 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <TouchableOpacity
                  onPress={() => setFilterStatus("all")}
                  style={{ marginRight: 8 }}
                >
                  <Text
                    style={{
                      color:
                        filterStatus === "all"
                          ? COLORS.primary
                          : COLORS.subtitle,
                    }}
                  >
                    Todas
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setFilterStatus("pending")}
                  style={{ marginRight: 8 }}
                >
                  <Text
                    style={{
                      color:
                        filterStatus === "pending"
                          ? COLORS.primary
                          : COLORS.subtitle,
                    }}
                  >
                    Pendientes
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setFilterStatus("completed")}>
                  <Text
                    style={{
                      color:
                        filterStatus === "completed"
                          ? COLORS.primary
                          : COLORS.subtitle,
                    }}
                  >
                    Completadas
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={{ width: "45%" }}>
                <TextInput
                  placeholder="Buscar título o materia"
                  value={search}
                  onChangeText={setSearch}
                  style={{
                    borderWidth: 1,
                    borderColor: COLORS.border,
                    borderRadius: 8,
                    padding: 8,
                  }}
                />
              </View>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginTop: 8 }}
            >
              <View style={{ flexDirection: "row" }}>
                <TouchableOpacity
                  onPress={() => setFilterSubject(null)}
                  style={{ marginRight: 8 }}
                >
                  <Text
                    style={{
                      color: !filterSubject ? COLORS.primary : COLORS.subtitle,
                    }}
                  >
                    Todas
                  </Text>
                </TouchableOpacity>

                {subjects.map((s) => (
                  <TouchableOpacity
                    key={s.id}
                    onPress={() => setFilterSubject(s.id)}
                    style={{ marginRight: 8 }}
                  >
                    <Text
                      style={{
                        color:
                          filterSubject === s.id
                            ? COLORS.primary
                            : COLORS.subtitle,
                      }}
                    >
                      {s.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {loading ? (
            <ActivityIndicator size="large" color={COLORS.primary} />
          ) : error ? (
            <Text style={{ color: "red" }}>Error al cargar tareas.</Text>
          ) : tasks.length === 0 ? (
            <Text style={{ color: COLORS.subtitle }}>
              No tienes tareas registradas.
            </Text>
          ) : grouped.length === 0 ? (
            <Text style={{ color: COLORS.subtitle }}>
              No hay tareas para mostrar.
            </Text>
          ) : (
            grouped.map((g) => (
              <View key={g.date || "no_date"} style={{ marginBottom: 18 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <MaterialIcons
                    name="calendar-today"
                    size={18}
                    color={COLORS.primary}
                    style={{ marginRight: 6 }}
                  />

                  <Text style={{ fontWeight: "700" }}>
                    {formatHeader(g.date)}
                  </Text>
                </View>

                {g.items.map((t) => (
                  <TaskCard
                    key={t.id}
                    task={t}
                    onPress={() => onPressTask(t)}
                  />
                ))}
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
