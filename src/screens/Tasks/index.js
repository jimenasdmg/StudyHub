import React, { useState, useMemo } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  TouchableOpacity,
  Text,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import useTasksController from "./controller";
import SectionTitle from "../../components/UI/SectionTitle";
import TaskCard from "../../components/UI/TaskCard";
import styles from "../../screens/Home/styles";
import Card from "../../components/UI/Card";
import { COLORS } from "../../constants/colors";

export default function Tasks({ navigation, route }) {
  const {
    tasks,
    subjects,
    loading,
    createTask,
    editTask,
    removeTask,
    toggleComplete,
  } = useTasksController();

  const [filterSubject, setFilterSubject] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    subjectId: "",
    subjectName: "",
    priority: "low",
    dueDate: "",
    completed: false,
  });

  const openCreate = () => {
    setEditing(null);
    setForm({
      title: "",
      description: "",
      subjectId: subjects[0]?.id || "",
      subjectName: subjects[0]?.name || "",
      priority: "low",
      dueDate: "",
      completed: false,
    });
    setModalVisible(true);
  };

  const openEdit = (task) => {
    setEditing(task);
    setForm({
      title: task.title || "",
      description: task.description || "",
      subjectId: task.subjectId || "",
      subjectName: task.subjectName || "",
      priority: task.priority || "low",
      dueDate: task.dueDate || "",
      completed: !!task.completed,
    });
    setModalVisible(true);
  };
  React.useEffect(() => {
    const openId = route?.params?.openTaskId;
    if (!openId) return;

    const t = tasks.find((x) => x.id === openId);
    if (t) {
      openEdit(t);
      try {
        navigation &&
          navigation.setParams &&
          navigation.setParams({ openTaskId: undefined });
      } catch (e) {
        // ignore
      }
    }
  }, [route?.params?.openTaskId, tasks]);

  const onSave = async () => {
    if (!form.title || !form.title.trim())
      return Alert.alert("Validación", "El título de la tarea es obligatorio.");
    if (!form.subjectId)
      return Alert.alert("Validación", "Selecciona una materia.");
    if (form.dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(form.dueDate))
      return Alert.alert(
        "Validación",
        "La fecha debe tener el formato YYYY-MM-DD.",
      );

    if (editing) {
      await editTask(editing.id, form);
    } else {
      await createTask(form);
    }

    setModalVisible(false);
  };

  const onDelete = (task) => {
    Alert.alert("Eliminar tarea", `¿Eliminar ${task.title}?`, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          await removeTask(task.id);
        },
      },
    ]);
  };

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      if (filterSubject && t.subjectId !== filterSubject) return false;
      if (filterStatus === "pending" && t.completed) return false;
      if (filterStatus === "completed" && !t.completed) return false;
      return true;
    });
  }, [tasks, filterSubject, filterStatus]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <SectionTitle
          title="Tareas"
          subtitle="Gestiona tus próximas entregas"
        />

        <View style={{ marginTop: 12 }}>
          <Card style={{ padding: 12, marginBottom: 12 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={{ marginRight: 8, color: COLORS.subtitle }}>
                  Materia:
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={{ flexDirection: "row" }}>
                    <TouchableOpacity
                      onPress={() => setFilterSubject(null)}
                      style={{ marginRight: 8 }}
                    >
                      <Text
                        style={{
                          color: filterSubject
                            ? COLORS.subtitle
                            : COLORS.primary,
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

              <View style={{ flexDirection: "row", alignItems: "center" }}>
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
            </View>
          </Card>

          {loading ? (
            <Card style={{ padding: 24, alignItems: "center" }}>
              <ActivityIndicator size="large" color={COLORS.primary} />
            </Card>
          ) : (
            <>
              {filtered.length === 0 ? (
                <Card style={{ padding: 24, alignItems: "center" }}>
                  <Text style={{ color: COLORS.subtitle }}>
                    Aún no tienes tareas registradas.
                  </Text>
                  <TouchableOpacity
                    onPress={openCreate}
                    style={{
                      marginTop: 12,
                      backgroundColor: COLORS.primary,
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: 8,
                    }}
                  >
                    <Text style={{ color: "white", fontWeight: "700" }}>
                      Crear primera tarea
                    </Text>
                  </TouchableOpacity>
                </Card>
              ) : (
                filtered.map((t) => (
                  <TaskCard
                    key={t.id}
                    task={t}
                    onPress={() => openEdit(t)}
                    onToggleCompleted={() => toggleComplete(t.id, t.completed)}
                  />
                ))
              )}
            </>
          )}
        </View>
      </ScrollView>

      <TouchableOpacity
        onPress={openCreate}
        style={{
          position: "absolute",
          right: 16,
          bottom: 16,
          backgroundColor: COLORS.primary,
          width: 56,
          height: 56,
          borderRadius: 28,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 28 }}>+</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.4)",
            justifyContent: "center",
          }}
        >
          <View style={{ margin: 20 }}>
            <Card>
              <Text
                style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}
              >
                {editing ? "Editar tarea" : "Nueva tarea"}
              </Text>

              <TextInput
                placeholder="Título"
                value={form.title}
                onChangeText={(t) => setForm((s) => ({ ...s, title: t }))}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: COLORS.border,
                  marginBottom: 12,
                  paddingVertical: 8,
                }}
              />

              <Text style={{ marginBottom: 6, color: COLORS.subtitle }}>
                Materia
              </Text>
              {subjects.map((s) => (
                <TouchableOpacity
                  key={s.id}
                  onPress={() =>
                    setForm((f) => ({
                      ...f,
                      subjectId: s.id,
                      subjectName: s.name,
                    }))
                  }
                  style={{ paddingVertical: 6 }}
                >
                  <Text
                    style={{
                      color:
                        form.subjectId === s.id ? COLORS.primary : COLORS.text,
                    }}
                  >
                    {s.name}
                  </Text>
                </TouchableOpacity>
              ))}

              <TextInput
                placeholder="Descripción"
                value={form.description}
                onChangeText={(t) => setForm((s) => ({ ...s, description: t }))}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: COLORS.border,
                  marginBottom: 12,
                  paddingVertical: 8,
                }}
              />

              <Text style={{ marginBottom: 6, color: COLORS.subtitle }}>
                Prioridad
              </Text>
              <View style={{ flexDirection: "row", marginBottom: 12 }}>
                <TouchableOpacity
                  onPress={() => setForm((s) => ({ ...s, priority: "low" }))}
                  style={{
                    marginRight: 12,
                    padding: 8,
                    borderRadius: 8,
                    backgroundColor:
                      form.priority === "low" ? "#4ADE80" : COLORS.card,
                    borderWidth: form.priority === "low" ? 0 : 1,
                    borderColor: COLORS.border,
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 6,
                      backgroundColor: "#4ADE80",
                      marginRight: 6,
                    }}
                  />
                  <Text
                    style={{
                      color:
                        form.priority === "low" ? COLORS.white : COLORS.text,
                    }}
                  >
                    Baja
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setForm((s) => ({ ...s, priority: "medium" }))}
                  style={{
                    marginRight: 12,
                    padding: 8,
                    borderRadius: 8,
                    backgroundColor:
                      form.priority === "medium" ? "#F6C84C" : COLORS.card,
                    borderWidth: form.priority === "medium" ? 0 : 1,
                    borderColor: COLORS.border,
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 6,
                      backgroundColor: "#F6C84C",
                      marginRight: 6,
                    }}
                  />
                  <Text
                    style={{
                      color:
                        form.priority === "medium" ? COLORS.white : COLORS.text,
                    }}
                  >
                    Media
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setForm((s) => ({ ...s, priority: "high" }))}
                  style={{
                    padding: 8,
                    borderRadius: 8,
                    backgroundColor:
                      form.priority === "high" ? "#FF6B6B" : COLORS.card,
                    borderWidth: form.priority === "high" ? 0 : 1,
                    borderColor: COLORS.border,
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 6,
                      backgroundColor: "#FF6B6B",
                      marginRight: 6,
                    }}
                  />
                  <Text
                    style={{
                      color:
                        form.priority === "high" ? COLORS.white : COLORS.text,
                    }}
                  >
                    Alta
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                onPress={() =>
                  Alert.alert(
                    "Seleccionar fecha",
                    "Aquí se integrará un selector de fecha. Por ahora introduce fecha con formato YYYY-MM-DD.",
                  )
                }
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: COLORS.border,
                  marginBottom: 12,
                  paddingVertical: 12,
                }}
              >
                <Text
                  style={{
                    color: form.dueDate ? COLORS.text : COLORS.subtitle,
                  }}
                >
                  {form.dueDate || "Seleccionar fecha (YYYY-MM-DD)"}
                </Text>
              </TouchableOpacity>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "flex-end",
                  marginTop: 8,
                }}
              >
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={{ marginRight: 12 }}
                >
                  <Text>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onSave}>
                  <Text style={{ color: COLORS.primary, fontWeight: "700" }}>
                    {editing ? "Guardar" : "Crear"}
                  </Text>
                </TouchableOpacity>
              </View>

              {editing && (
                <View style={{ marginTop: 12 }}>
                  <TouchableOpacity onPress={() => onDelete(editing)}>
                    <Text style={{ color: "#EF4444" }}>Eliminar tarea</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Card>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
