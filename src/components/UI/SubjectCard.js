import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Card from "./Card";
import { TYPOGRAPHY } from "../../constants/typography";
import { COLORS } from "../../constants/colors";

function colorToHex(token) {
  switch (token) {
    case "green":
      return COLORS.success;
    case "purple":
      return COLORS.secondary;
    case "blue":
    default:
      return COLORS.primary;
  }
}

export default function SubjectCard({ subject, onPress }) {
  const colorHex = colorToHex(subject.color);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <Card style={{ marginBottom: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: colorHex, marginRight: 8 }} />
              <Text style={{ fontSize: TYPOGRAPHY.fontSizes.lg, fontWeight: TYPOGRAPHY.fontWeights.medium, color: COLORS.text }}>{subject.name}</Text>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}>
              <Text style={{ color: COLORS.subtitle }}>👨‍🏫 </Text>
              <Text style={{ color: COLORS.subtitle }}>{subject.teacher || "-"}</Text>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}>
              <Text style={{ color: COLORS.subtitle }}>🕒 </Text>
              <Text style={{ color: COLORS.subtitle }}>{subject.schedule || "-"}</Text>
            </View>
          </View>

          <View style={{ alignItems: "flex-end" }}>
            <Text style={{ color: COLORS.subtitle }}>{subject.semester || ""}</Text>
            <Text style={{ color: COLORS.subtitle, marginTop: 12 }}>📋 {subject.tasksCount ?? 0} tareas</Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}
