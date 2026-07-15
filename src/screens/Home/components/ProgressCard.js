import React from "react";
import { View, Text } from "react-native";
import { COLORS } from "../../../constants/colors";
import { SPACING } from "../../../constants/spacing";
import { RADIUS } from "../../../constants/radius";
import { TYPOGRAPHY } from "../../../constants/typography";
import { SHADOWS } from "../../../constants/shadows";

export default function ProgressCard({ subject, progress = 0 }) {
  const percent = Math.round(progress * 100);

  return (
    <View
      style={{
        backgroundColor: COLORS.card,
        padding: SPACING.md,
        borderRadius: RADIUS.lg,
        marginRight: SPACING.md,
        width: 220,
        ...SHADOWS.card,
      }}
    >
      <Text
        style={{ color: COLORS.subtitle, fontSize: TYPOGRAPHY.fontSizes.sm }}
      >
        {subject}
      </Text>
      <Text
        style={{
          color: COLORS.text,
          fontSize: TYPOGRAPHY.fontSizes.lg,
          fontWeight: TYPOGRAPHY.fontWeights.medium,
          marginTop: SPACING.sm,
        }}
      >
        {percent}%
      </Text>

      <View
        style={{
          height: 8,
          backgroundColor: COLORS.background,
          borderRadius: RADIUS.sm,
          marginTop: SPACING.sm,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            height: "100%",
            width: `${percent}%`,
            backgroundColor: COLORS.primary,
          }}
        />
      </View>
    </View>
  );
}
