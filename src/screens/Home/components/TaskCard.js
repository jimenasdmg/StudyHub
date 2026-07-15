import React from "react";
import { View, Text } from "react-native";
import { SPACING } from "../../../constants/spacing";
import { TYPOGRAPHY } from "../../../constants/typography";
import { RADIUS } from "../../../constants/radius";
import { COLORS } from "../../../constants/colors";

export default function TaskCard({ name, date, priority, color = "#ccc" }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: SPACING.sm,
      }}
    >
      <View
        style={{
          width: 6,
          height: 56,
          borderRadius: RADIUS.sm,
          backgroundColor: color,
          marginRight: SPACING.md,
        }}
      />

      <View
        style={{
          flex: 1,
          backgroundColor: COLORS.card,
          padding: SPACING.sm,
          borderRadius: RADIUS.md,
        }}
      >
        <Text
          style={{
            color: COLORS.text,
            fontSize: TYPOGRAPHY.fontSizes.md,
            fontWeight: TYPOGRAPHY.fontWeights.medium,
          }}
        >
          {name}
        </Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: SPACING.xs,
          }}
        >
          <Text
            style={{
              color: COLORS.subtitle,
              fontSize: TYPOGRAPHY.fontSizes.sm,
            }}
          >
            {date}
          </Text>
          <Text
            style={{ color: COLORS.primary, fontSize: TYPOGRAPHY.fontSizes.sm }}
          >
            {priority}
          </Text>
        </View>
      </View>
    </View>
  );
}
