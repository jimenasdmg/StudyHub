import React from "react";
import { TouchableOpacity, View, Text } from "react-native";
import {
  MaterialCommunityIcons,
  Ionicons,
  AntDesign,
} from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../../../constants/colors";
import { SPACING } from "../../../constants/spacing";
import { RADIUS } from "../../../constants/radius";
import { TYPOGRAPHY } from "../../../constants/typography";

export default function QuickAccessCard({ title, icon = [], onPress }) {
  const [lib, name] = icon;

  const renderIcon = (color) => {
    switch (lib) {
      case "material":
        return <MaterialCommunityIcons name={name} size={22} color={color} />;
      case "ion":
        return <Ionicons name={name} size={20} color={color} />;
      default:
        return <AntDesign name="book" size={20} color={color} />;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={{
        backgroundColor: COLORS.card,
        padding: SPACING.md,
        borderRadius: RADIUS.md,
        marginBottom: SPACING.sm,
        width: "48%",
        minHeight: 110,
        justifyContent: "space-between",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <LinearGradient
          colors={[COLORS.primary, COLORS.secondary]}
          style={{
            width: 46,
            height: 46,
            borderRadius: 12,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {renderIcon("white")}
        </LinearGradient>
      </View>

      <Text
        style={{
          marginTop: SPACING.sm,
          color: COLORS.text,
          fontSize: TYPOGRAPHY.fontSizes.md,
          fontWeight: TYPOGRAPHY.fontWeights.medium,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
