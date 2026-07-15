import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F6F7FB",
    padding: 25,
  },

  photo: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  photoPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#5B5FEF",
    justifyContent: "center",
    alignItems: "center",
  },

  initial: {
    color: "white",
    fontSize: 42,
    fontWeight: "700",
  },

  name: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 20,
  },

  email: {
    marginTop: 8,
    color: "#666",
    fontSize: 15,
  },

  logout: {
    marginTop: 45,
    backgroundColor: "#EF4444",
    paddingHorizontal: 35,
    paddingVertical: 15,
    borderRadius: 15,
  },

  logoutText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
});
