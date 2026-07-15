import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Modal,
  TextInput,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import SectionTitle from "../../components/UI/SectionTitle";
import SubjectCard from "../../components/UI/SubjectCard";
import { SPACING } from "../../constants/spacing";
import useNotesController from "./controller";
import Card from "../../components/UI/Card";
import { COLORS } from "../../constants/colors";

export default function Notes() {
  const { subjects, loading, createSubject, editSubject, removeSubject } =
    useNotesController();

  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: "",
    teacher: "",
    semester: "",
    schedule: "",
    color: "blue",
  });

  const openCreate = () => {
    setEditing(null);
    setForm({
      name: "",
      teacher: "",
      semester: "",
      schedule: "",
      color: "blue",
    });
    setModalVisible(true);
  };

  const openEdit = (subject) => {
    setEditing(subject);
    setForm({
      name: subject.name || "",
      teacher: subject.teacher || "",
      semester: subject.semester || "",
      schedule: subject.schedule || "",
      color: subject.color || "blue",
    });
    setModalVisible(true);
  };

  const onSave = async () => {
    if (!form.name || !form.name.trim())
      return Alert.alert(
        "Validación",
        "El nombre de la materia es obligatorio.",
      );

    if (editing) {
      await editSubject(editing.id, form);
    } else {
      await createSubject(form);
    }
    setModalVisible(false);
    setEditing(null);
    setForm({
      name: "",
      teacher: "",
      semester: "",
      schedule: "",
      color: "blue",
    });
  };

  const onDelete = async (subject) => {
    await removeSubject(subject.id);
    setModalVisible(false);
    setEditing(null);
    setForm({
      name: "",
      teacher: "",
      semester: "",
      schedule: "",
      color: "blue",
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <ScrollView
        contentContainerStyle={{ padding: SPACING.md }}
        showsVerticalScrollIndicator={false}
      >
        <SectionTitle title="Mis materias" subtitle="Resumen de asignaturas" />

        <View style={{ marginTop: 12 }}>
          {loading ? (
            <Card style={{ padding: SPACING.lg, alignItems: "center" }}>
              <ActivityIndicator size="large" color={COLORS.primary} />
            </Card>
          ) : (
            <>
              {subjects.map((s) => (
                <SubjectCard
                  key={s.id}
                  subject={s}
                  onPress={() => openEdit(s)}
                />
              ))}

              {subjects.length === 0 && (
                <Card style={{ padding: SPACING.lg, alignItems: "center" }}>
                  <Text style={{ color: COLORS.subtitle, marginBottom: 12 }}>
                    No tienes materias registradas.
                  </Text>
                  <TouchableOpacity
                    onPress={openCreate}
                    style={{
                      backgroundColor: COLORS.primary,
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: 8,
                    }}
                  >
                    <Text style={{ color: "white", fontWeight: "700" }}>
                      Crear primera materia
                    </Text>
                  </TouchableOpacity>
                </Card>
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
                {editing ? "Editar materia" : "Nueva materia"}
              </Text>

              <TextInput
                placeholder="Nombre"
                value={form.name}
                onChangeText={(t) => setForm((s) => ({ ...s, name: t }))}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: COLORS.border,
                  marginBottom: 12,
                  paddingVertical: 8,
                }}
              />
              <TextInput
                placeholder="Profesor"
                value={form.teacher}
                onChangeText={(t) => setForm((s) => ({ ...s, teacher: t }))}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: COLORS.border,
                  marginBottom: 12,
                  paddingVertical: 8,
                }}
              />
              <TextInput
                placeholder="Semestre"
                value={form.semester}
                onChangeText={(t) => setForm((s) => ({ ...s, semester: t }))}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: COLORS.border,
                  marginBottom: 12,
                  paddingVertical: 8,
                }}
              />
              <TextInput
                placeholder="Horario"
                value={form.schedule}
                onChangeText={(t) => setForm((s) => ({ ...s, schedule: t }))}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: COLORS.border,
                  marginBottom: 12,
                  paddingVertical: 8,
                }}
              />
              <Text style={{ marginBottom: 8, color: COLORS.subtitle }}>
                Color
              </Text>
              <View style={{ flexDirection: "row", marginBottom: 12 }}>
                <TouchableOpacity
                  onPress={() => setForm((s) => ({ ...s, color: "blue" }))}
                  style={{
                    marginRight: 12,
                    padding: 8,
                    borderRadius: 8,
                    backgroundColor:
                      form.color === "blue" ? COLORS.primary : COLORS.card,
                    borderWidth: form.color === "blue" ? 0 : 1,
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
                      backgroundColor: COLORS.primary,
                      marginRight: 6,
                    }}
                  />
                  <Text
                    style={{
                      color: form.color === "blue" ? COLORS.white : COLORS.text,
                    }}
                  >
                    Azul
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setForm((s) => ({ ...s, color: "green" }))}
                  style={{
                    marginRight: 12,
                    padding: 8,
                    borderRadius: 8,
                    backgroundColor:
                      form.color === "green" ? COLORS.success : COLORS.card,
                    borderWidth: form.color === "green" ? 0 : 1,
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
                      backgroundColor: COLORS.success,
                      marginRight: 6,
                    }}
                  />
                  <Text
                    style={{
                      color:
                        form.color === "green" ? COLORS.white : COLORS.text,
                    }}
                  >
                    Verde
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setForm((s) => ({ ...s, color: "purple" }))}
                  style={{
                    padding: 8,
                    borderRadius: 8,
                    backgroundColor:
                      form.color === "purple" ? COLORS.secondary : COLORS.card,
                    borderWidth: form.color === "purple" ? 0 : 1,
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
                      backgroundColor: COLORS.secondary,
                      marginRight: 6,
                    }}
                  />
                  <Text
                    style={{
                      color:
                        form.color === "purple" ? COLORS.white : COLORS.text,
                    }}
                  >
                    Morado
                  </Text>
                </TouchableOpacity>
              </View>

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
                    <Text style={{ color: "#EF4444" }}>Eliminar materia</Text>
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
