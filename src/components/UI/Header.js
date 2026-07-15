import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { TYPOGRAPHY } from "../../constants/typography";
import { COLORS } from "../../constants/colors";
import { SPACING } from "../../constants/spacing";

export default function Header({ title, onBack, right }) {
  return (
    <View
      style={{
        padding: SPACING.md,
        paddingTop: SPACING.lg,
        backgroundColor: COLORS.background,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {onBack ? (
          <TouchableOpacity onPress={onBack} style={{ padding: 8 }}>
            <Text style={{ color: COLORS.primary }}>Volver</Text>
          </TouchableOpacity>
        ) : (
          <View />
        )}

        <Text
          style={{
            fontSize: TYPOGRAPHY.fontSizes.lg,
            fontWeight: TYPOGRAPHY.fontWeights.bold,
            color: COLORS.text,
          }}
        >
          {title}
        </Text>

        {right ? right : <View style={{ width: 56 }} />}
      </View>
    </View>
  );
}
