import React from "react";
import { TouchableOpacity, View, Text } from "react-native";
import { MaterialCommunityIcons, Ionicons, AntDesign } from "@expo/vector-icons";
import { COLORS } from "../../../constants/colors";
import { SPACING } from "../../../constants/spacing";
import { RADIUS } from "../../../constants/radius";
import { TYPOGRAPHY } from "../../../constants/typography";

export default function QuickAccessCard({ title, icon = [], onPress }) {
  const [lib, name] = icon;

  const renderIcon = () => {
    switch (lib) {
      case "material":
        return <MaterialCommunityIcons name={name} size={26} color={COLORS.primary} />;
      case "ion":
        return <Ionicons name={name} size={22} color={COLORS.primary} />;
      default:
        return <AntDesign name="book" size={22} color={COLORS.primary} />;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: COLORS.card,
        padding: SPACING.md,
        borderRadius: RADIUS.md,
        marginBottom: SPACING.sm,
        width: "48%",
        minHeight: 96,
        justifyContent: "space-between",
      }}
    >
      <View>{renderIcon()}</View>
      <Text style={{
        marginTop: SPACING.sm,
        color: COLORS.text,
        fontSize: TYPOGRAPHY.fontSizes.md,
        fontWeight: TYPOGRAPHY.fontWeights.medium,
      }}>{title}</Text>
    </TouchableOpacity>
  );
}
