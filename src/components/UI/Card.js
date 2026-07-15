import React from "react";
import { View, Platform } from "react-native";
import { RADIUS } from "../../constants/radius";
import { SPACING } from "../../constants/spacing";
import { SHADOWS } from "../../constants/shadows";
import { COLORS } from "../../constants/colors";

export default function Card({ children, style }) {
  return (
    <View
      style={[
        {
          backgroundColor: COLORS.card,
          borderRadius: RADIUS.md,
          padding: SPACING.md,
          overflow: "hidden",
        },
        Platform.OS === "ios" ? SHADOWS.card : { elevation: 6 },
        style,
      ]}
    >
      {children}
    </View>
  );
}
