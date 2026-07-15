import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import Card from "./Card";
import { TYPOGRAPHY } from "../../constants/typography";
import { COLORS } from "../../constants/colors";

export default function TaskCard({ task, onPress, onToggleCompleted }) {
  const priorityMap = {
    low: "Baja",
    medium: "Media",
    high: "Alta",
  };

  const priorityColor = {
    low: "#4ADE80",
    medium: "#F6C84C",
    high: "#FF6B6B",
  };

  const priorityIcon = {
    low: "arrow-downward",
    medium: "remove",
    high: "arrow-upward",
  };

  const titleStyle = {
    fontSize: TYPOGRAPHY.fontSizes.md,
    fontWeight: TYPOGRAPHY.fontWeights.medium,
    color: COLORS.text,
    textDecorationLine: task.completed ? "line-through" : "none",
    opacity: task.completed ? 0.6 : 1,
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <Card style={{ marginBottom: 12, opacity: task.completed ? 0.85 : 1 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              flex: 1,
              paddingRight: 12,
            }}
          >
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation && e.stopPropagation();
                onToggleCompleted && onToggleCompleted();
              }}
              style={{ marginRight: 12 }}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  borderWidth: 2,
                  borderColor: task.completed
                    ? COLORS.primary
                    : COLORS.border,
                  backgroundColor: task.completed
                    ? COLORS.primary
                    : "transparent",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {task.completed && (
                  <AntDesign name="check" size={12} color="white" />
                )}
              </View>
            </TouchableOpacity>

            <View style={{ flex: 1 }}>
              <Text style={titleStyle}>
                {task.title || task.name}
              </Text>

              <Text
                style={{
                  color: COLORS.subtitle,
                  marginTop: 6,
                  opacity: task.completed ? 0.7 : 1,
                }}
              >
                {task.dueDate || task.date || ""}
              </Text>
            </View>
          </View>

          <View style={{ alignItems: "flex-end" }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor:
                  priorityColor[task.priority] || priorityColor.low,
                paddingHorizontal: 10,
                paddingVertical: 6,
                borderRadius: 12,
              }}
            >
              <MaterialIcons
                name={priorityIcon[task.priority] || "arrow-downward"}
                size={14}
                color="white"
                style={{ marginRight: 4 }}
              />

              <Text
                style={{
                  color: "white",
                  fontWeight: "700",
                }}
              >
                {priorityMap[task.priority] || "Baja"}
              </Text>
            </View>

            <TouchableOpacity
              style={{ marginTop: 8 }}
              onPress={(e) => {
                e.stopPropagation && e.stopPropagation();
              }}
            >
              <MaterialIcons
                name="more-horiz"
                size={20}
                color={COLORS.subtitle}
              />
            </TouchableOpacity>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}