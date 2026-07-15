import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  TouchableOpacity,
  Text,
} from "react-native";
import SectionTitle from "../../components/UI/SectionTitle";
import Card from "../../components/UI/Card";
import { SPACING } from "../../constants/spacing";

const options = [
  { key: "account", title: "Cuenta" },
  { key: "notifications", title: "Notificaciones" },
  { key: "appearance", title: "Apariencia" },
  { key: "about", title: "Acerca de" },
];

export default function Settings() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <ScrollView
        contentContainerStyle={{ padding: SPACING.md }}
        showsVerticalScrollIndicator={false}
      >
        <SectionTitle
          title="Configuración"
          subtitle="Ajustes de la aplicación"
        />

        <View style={{ marginTop: 12 }}>
          {options.map((o) => (
            <TouchableOpacity key={o.key} activeOpacity={0.8}>
              <Card style={{ marginBottom: 12 }}>
                <Text style={{ fontSize: 16, fontWeight: "600" }}>
                  {o.title}
                </Text>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
