import { useMemo, useState, useEffect, useRef } from "react";
import homeService from "../../services/firebase/homeService";

export default function useHomeController(navigation) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboard, setDashboard] = useState({});
  const unsubRef = useRef(null);

  const onPressAvatar = () => navigation.navigate("Perfil");
  const goToScreen = (name) => navigation.navigate(name);

  const quickAccess = useMemo(
    () => [
      {
        key: "materias",
        title: "Mis materias",
        icon: ["material", "book-open-variant"],
        screen: "Notas",
      },
      {
        key: "tareas",
        title: "Tareas",
        icon: ["ion", "checkbox"],
        screen: "Tareas",
      },
      {
        key: "calendario",
        title: "Calendario",
        icon: ["ion", "calendar"],
        screen: "Calendario",
      },
      {
        key: "perfil",
        title: "Perfil",
        icon: ["ion", "person"],
        screen: "Perfil",
      },
    ],
    [],
  );

  useEffect(() => {
    setLoading(true);
    setError(null);

    try {
      unsubRef.current = homeService.subscribeHome(
        (payload) => {
          setDashboard(payload || {});
          setLoading(false);
        },
        (err) => {
          console.log("[Home] realtime error:", err);
          setError(err);
          setLoading(false);
        },
      );
    } catch (e) {
      console.log("[Home] subscribe failed:", e);
      setError(e);
      setLoading(false);
    }

    return () => {
      if (unsubRef.current) unsubRef.current();
    };
  }, []);

  const userName = dashboard.user?.name || dashboard.user?.displayName || null;

  return {
    userName,
    onPressAvatar,
    quickAccess,
    loading,
    error,
    dashboard,
    goToScreen,
  };
}
