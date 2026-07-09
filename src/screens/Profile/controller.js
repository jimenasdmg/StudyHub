import { useEffect, useState } from "react";
import { Alert } from "react-native";

import { auth } from "../../services/firebase/firebaseConfig";
import { logoutGoogle } from "../../services/firebase/googleService";

export default function useProfileController(navigation) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(auth.currentUser);
  }, []);

  const handleLogout = () => {

    Alert.alert(
      "Cerrar sesión",
      "¿Deseas cerrar tu sesión?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Cerrar sesión",
          style: "destructive",
          onPress: async () => {

            await logoutGoogle();

            navigation.replace("Login");
          },
        },
      ]
    );

  };

  return { user, handleLogout };
}
