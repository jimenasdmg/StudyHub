import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import styles from "./styles";
import useProfileController from "./controller";
import Card from "../../components/UI/Card";
import SectionTitle from "../../components/UI/SectionTitle";
import { SPACING } from "../../constants/spacing";

export default function Profile({ navigation }) {
  const { user, handleLogout, loading, saving, saveProfile } =
    useProfileController(navigation);

  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState({
    displayName: "",
    university: "",
    career: "",
    photoURL: "",
  });

  useEffect(() => {
    setForm({
      displayName: user?.displayName || "",
      university: user?.university || "",
      career: user?.career || "",
      photoURL: user?.photoURL || "",
    });
  }, [user]);

  const openPicker = async () => {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permiso requerido",
          "Necesitamos permiso para acceder a las fotos.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
        allowsEditing: true,
        aspect: [1, 1],
      });
      if (!result.canceled) {
        const uri = result.assets?.[0]?.uri;
        if (!uri) return;
        setForm((s) => ({ ...s, photoURL: uri }));
        const res = await saveProfile({ photoURL: uri });
        if (!res.success)
          Alert.alert("Error", "No se pudo actualizar la foto.");
      }
    } catch (e) {
      console.log("[Profile] image error:", e);
      Alert.alert("Error", "No se pudo seleccionar la imagen.");
    }
  };

  const onSave = async () => {
    const updates = {
      displayName: form.displayName || "",
      university: form.university || "",
      career: form.career || "",
    };

    const res = await saveProfile(updates);
    if (res.success) {
      Alert.alert("Perfil", "Perfil actualizado correctamente.");
      setModalVisible(false);
    } else {
      Alert.alert("Error", "No se pudo actualizar el perfil.");
    }
  };

  return (
    <View style={styles.container}>
      <SectionTitle title="Perfil" subtitle="Tu información" />

      <Card style={{ marginTop: SPACING.md, alignItems: "center" }}>
        {form.photoURL ? (
          <Image source={{ uri: form.photoURL }} style={styles.photo} />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Text style={styles.initial}>
              {(form.displayName || user?.displayName || "").charAt(0) || "U"}
            </Text>
          </View>
        )}

        <Text style={[styles.name, { marginTop: SPACING.md }]}>
          {user?.displayName || user?.name || "No especificado"}
        </Text>
        <Text style={styles.email}>{user?.email || "No especificado"}</Text>

        <View style={{ marginTop: SPACING.sm, alignItems: "center" }}>
          <Text style={{ color: "#6B7280" }}>
            {user?.university || "No especificado"}
          </Text>
          <Text style={{ color: "#6B7280", marginTop: 4 }}>
            {user?.career || "No especificado"}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.logout, { marginTop: SPACING.lg }]}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.logoutText}>Editar perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.logout,
            { marginTop: SPACING.sm, backgroundColor: "#EF4444" },
          ]}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </Card>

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
                Editar perfil
              </Text>

              <TouchableOpacity
                onPress={openPicker}
                style={{ alignItems: "center", marginBottom: 12 }}
              >
                {form.photoURL ? (
                  <Image
                    source={{ uri: form.photoURL }}
                    style={{ width: 80, height: 80, borderRadius: 40 }}
                  />
                ) : (
                  <View
                    style={{
                      width: 80,
                      height: 80,
                      borderRadius: 40,
                      backgroundColor: "#E5E7EB",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text>Foto</Text>
                  </View>
                )}
                <Text style={{ color: "#2563EB", marginTop: 8 }}>
                  Cambiar foto
                </Text>
              </TouchableOpacity>

              <TextInput
                placeholder="Nombre"
                value={form.displayName}
                onChangeText={(t) => setForm((s) => ({ ...s, displayName: t }))}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: "#E5E7EB",
                  marginBottom: 12,
                  paddingVertical: 8,
                }}
              />

              <TextInput
                placeholder="Universidad"
                value={form.university}
                onChangeText={(t) => setForm((s) => ({ ...s, university: t }))}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: "#E5E7EB",
                  marginBottom: 12,
                  paddingVertical: 8,
                }}
              />

              <TextInput
                placeholder="Carrera"
                value={form.career}
                onChangeText={(t) => setForm((s) => ({ ...s, career: t }))}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: "#E5E7EB",
                  marginBottom: 12,
                  paddingVertical: 8,
                }}
              />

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
                  {saving ? (
                    <ActivityIndicator />
                  ) : (
                    <Text style={{ color: "#2563EB", fontWeight: "700" }}>
                      Guardar
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            </Card>
          </View>
        </View>
      </Modal>
    </View>
  );
}
