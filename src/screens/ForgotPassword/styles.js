import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/theme";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    minHeight: 150,
    paddingTop: 16,
    paddingBottom: 16,
    borderBottomLeftRadius: 55,
    borderBottomRightRadius: 55,
    justifyContent: "center",
    alignItems: "center",
  },

  appName: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: "700",
    marginTop: 8,
  },

  slogan: {
    color: COLORS.white,
    marginTop: 8,
    opacity: 0.9,
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 48,
    minHeight: 0,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
  },

  subtitle: {
    marginTop: 10,
    marginBottom: 25,
    color: COLORS.subtitle,
    fontSize: 15,
    lineHeight: 22,
  },

  back: {
    marginTop: 30,
    textAlign: "center",
    color: COLORS.primary,
    fontWeight: "700",
  },
});
