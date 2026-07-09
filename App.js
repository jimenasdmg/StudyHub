import { Platform } from "react-native";
import AppNavigator from "./src/navigation/AppNavigator";

// Configurar Google Sign-In únicamente en Android
if (Platform.OS === "android") {
  require("./src/services/firebase/googleSignIn.android");
}

export default function App() {
  return <AppNavigator />;
}