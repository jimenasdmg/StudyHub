import { useEffect, useState, useRef } from "react";
import { Alert } from "react-native";

import { logoutUser } from "../../services/firebase/authService";
import { subscribeUser, updateUser } from "../../services/firebase/userService";

export default function useProfileController(navigation) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const unsubRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    try {
      unsubRef.current = subscribeUser(
        (u) => {
          setUser(u);
          setLoading(false);
        },
        (err) => {
          console.log("[Profile] subscribe error:", err);
          setLoading(false);
        }
      );
    } catch (e) {
      console.log("[Profile] subscribe failed:", e);
      setLoading(false);
    }

    return () => {
      if (unsubRef.current) unsubRef.current();
    };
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
            await logoutUser();
            navigation.replace("Login");
          },
        },
      ]
    );
  };

  const saveProfile = async (updates) => {
    try {
      setSaving(true);
      await updateUser(updates);
      setSaving(false);
      return { success: true };
    } catch (e) {
      console.log("[Profile] save error:", e);
      setSaving(false);
      return { success: false, error: e };
    }
  };

  return { user, loading, saving, handleLogout, saveProfile };
}
