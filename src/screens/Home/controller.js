import { useMemo } from "react";

export default function useHomeController(navigation) {
  const userName = "Jimena";

  const onPressAvatar = () => navigation.navigate("Perfil");

  const goToScreen = (name) => navigation.navigate(name);

  const quickAccess = useMemo(
    () => [
      { key: "materias", title: "Mis materias", icon: ["material", "book-open-variant"], screen: "Notas" },
      { key: "tareas", title: "Tareas", icon: ["ion", "checkbox"], screen: "Tareas" },
      { key: "notas", title: "Notas", icon: ["ion", "document-text"], screen: "Notas" },
      { key: "calendario", title: "Calendario", icon: ["ion", "calendar"], screen: "Calendario" },
    ],
    []
  );

  const progressItems = useMemo(
    () => [
      { id: "p1", subject: "Matemáticas", progress: 0.63 },
      { id: "p2", subject: "Física", progress: 0.32 },
    ],
    []
  );

  const tasks = useMemo(
    () => [
      { id: "t1", name: "Resolver problema integrales", date: "Hoy 18:00", priority: "Alta", color: "#F97316" },
      { id: "t2", name: "Leer capítulo 3: Termodinámica", date: "Mañana", priority: "Media", color: "#F59E0B" },
      { id: "t3", name: "Preparar resumen Historia", date: "Vie", priority: "Baja", color: "#10B981" },
    ],
    []
  );

  return {
    userName,
    onPressAvatar,
    quickAccess,
    progressItems,
    tasks,
    goToScreen,
  };
}
