import React from "react";
import { Text, View } from "react-native";
import { TYPOGRAPHY } from "../../constants/typography";
import { COLORS } from "../../constants/colors";

export default function SectionTitle({ title, subtitle, style }) {
  return (
    <View style={style}>
      <Text
        style={{
          fontSize: TYPOGRAPHY.fontSizes.lg,
          fontWeight: TYPOGRAPHY.fontWeights.medium,
          color: COLORS.text,
        }}
      >
        {title}
      </Text>
      {subtitle ? (
        <Text style={{ color: COLORS.subtitle, marginTop: 4 }}>{subtitle}</Text>
      ) : null}
    </View>
  );
}
