import { StyleSheet } from "react-native";
import { COLORS } from "../constants/theme";

export const globalStyles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.subtitle,
    marginTop: 5,
  },

});