import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/theme";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    backgroundColor: COLORS.primary,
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
    marginTop: 10,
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
    color: COLORS.subtitle,
    marginTop: 5,
    marginBottom: 20,
    fontSize: 15,
  },

  google: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 55,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 18,
    backgroundColor: "white",
  },

  googleText: {
    marginLeft: 12,
    fontWeight: "600",
    fontSize: 16,
    color: COLORS.text,
  },

  link: {
    textAlign: "center",
    color: COLORS.primary,
    marginTop: 25,
    fontWeight: "600",
  },

  register: {
    textAlign: "center",
    marginTop: 18,
    fontWeight: "700",
    color: COLORS.secondary,
  },
  slogan: {
    color: COLORS.white,
    opacity: 0.85,
    marginTop: 10,
    fontSize: 13,
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    width: "100%",
  },

  line: {
    height: 1,
    backgroundColor: COLORS.border,
    flex: 1,
  },

  or: {
    marginHorizontal: 12,
    color: COLORS.subtitle,
  },

  registerRow: {
    textAlign: "center",
    marginTop: 18,
  },

  registerText: {
    color: COLORS.subtitle,
  },

  registerLink: {
    color: COLORS.primary,
    fontWeight: "700",
  },
});
