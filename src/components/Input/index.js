import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/theme";

export default function Input({
  icon,
  placeholder,
  secureTextEntry = false,
  value,
  onChangeText,
  showPassword, // controlled from parent (boolean)
  onToggleSecure, // callback to toggle password visibility in parent
}) {
  const [focused, setFocused] = useState(false);
  const [internalVisible, setInternalVisible] = useState(false);

  const isVisible =
    typeof showPassword === "boolean" ? showPassword : internalVisible;

  const handleToggle = () => {
    if (onToggleSecure) return onToggleSecure();
    setInternalVisible((v) => !v);
  };

  return (
    <View
      style={[
        styles.container,
        { borderColor: focused ? COLORS.primary : COLORS.border },
      ]}
    >
      {icon ? (
        <Ionicons
          name={icon}
          size={20}
          color={focused ? COLORS.primary : COLORS.subtitle}
        />
      ) : null}

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.subtitle}
        secureTextEntry={secureTextEntry && !isVisible}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />

      {secureTextEntry ? (
        <TouchableOpacity onPress={handleToggle} style={styles.rightIcon}>
          <Ionicons
            name={isVisible ? "eye" : "eye-off"}
            size={20}
            color={focused ? COLORS.primary : COLORS.subtitle}
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
    marginTop: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },

  rightIcon: {
    paddingLeft: 12,
    paddingRight: 4,
  },
});
