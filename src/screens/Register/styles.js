import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/theme";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    minHeight: 165,
    paddingTop: 18,
    paddingBottom: 18,
    borderBottomLeftRadius: 55,
    borderBottomRightRadius: 55,
    justifyContent: "center",
    alignItems: "center",
  },

  appName: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: "700",
  },

  slogan: {
    color: COLORS.white,
    marginTop: 8,
    opacity: 0.9,
    fontSize: 13,
  },

  content: {
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 56,
    flexGrow: 1,
    minHeight: 0,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
  },

  subtitle: {
    marginTop: 5,
    marginBottom: 20,
    color: COLORS.subtitle,
    fontSize: 15,
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },

  or: {
    marginHorizontal: 10,
    color: COLORS.subtitle,
  },

  google: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 55,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    marginTop: 20,
    backgroundColor: COLORS.white,
  },

  googleText: {
    marginLeft: 12,
    fontWeight: "600",
    color: COLORS.text,
    fontSize: 16,
  },

  registerRow: {
    textAlign: "center",
  },

  registerText: {
    color: COLORS.subtitle,
  },

  registerLink: {
    color: COLORS.primary,
    fontWeight: "700",
  },
});
