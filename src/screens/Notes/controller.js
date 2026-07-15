import { useEffect, useState, useRef } from "react";
import { Alert } from "react-native";
import * as subjectService from "../../services/firebase/subjectService";
import * as taskService from "../../services/firebase/taskService";

export default function useNotesController() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const unsubRef = useRef(null);
  const subjectsRef = useRef([]);
  const tasksCountRef = useRef({});

  useEffect(() => {
    setLoading(true);

    const unsub = subjectService.subscribeSubjects(
      (items) => {
        const counts = tasksCountRef.current || {};
        const merged = (items || []).map((s) => ({
          ...s,
          tasksCount: counts[s.id] || 0,
        }));
        setSubjects(merged);
        subjectsRef.current = merged;
        setLoading(false);
      },
      (err) => {
        console.log("[Subjects] realtime error:", err);
        Alert.alert(
          "Error",
          "No se pudieron cargar las materias en tiempo real.",
        );
        setLoading(false);
      },
    );

    const tasksUnsub = taskService.subscribeTasks(
      (items) => {
        const map = {};
        items.forEach((t) => {
          if (!t.subjectId) return;
          map[t.subjectId] = (map[t.subjectId] || 0) + 1;
        });
        tasksCountRef.current = map;

        const latestSubjects = subjectsRef.current || [];
        const merged = latestSubjects.map((s) => ({
          ...s,
          tasksCount: map[s.id] || 0,
        }));
        setSubjects(merged);
      },
      (err) => console.log("[Subjects] tasks realtime error:", err),
    );

    unsubRef.current = () => {
      unsub();
      tasksUnsub && tasksUnsub();
    };

    return () => {
      if (unsubRef.current) unsubRef.current();
    };
  }, []);

  const createSubject = async (data) => {
    try {
      setLoading(true);
      await subjectService.createSubject(data);
    } catch (error) {
      console.log("[Subjects] create error:", error);
      if (error && error.code === "duplicate-name") {
        Alert.alert("Validación", "Ya existe una materia con ese nombre.");
      } else {
        Alert.alert("Error", "No se pudo crear la materia.");
      }
    } finally {
      setLoading(false);
    }
  };

  const editSubject = async (id, updates) => {
    try {
      setLoading(true);
      await subjectService.updateSubject(id, updates);
    } catch (error) {
      console.log("[Subjects] update error:", error);
      if (error && error.code === "duplicate-name") {
        Alert.alert("Validación", "Ya existe una materia con ese nombre.");
      } else {
        Alert.alert("Error", "No se pudo actualizar la materia.");
      }
    } finally {
      setLoading(false);
    }
  };

  const removeSubject = async (id) => {
    try {
      setLoading(true);
      await subjectService.deleteSubject(id);
    } catch (error) {
      console.log("[Subjects] delete error:", error);
      if (error && error.code === "has-tasks") {
        Alert.alert(
          "Materia con tareas",
          `Esta materia tiene ${error.tasksCount || 0} tarea(s) asociadas. ¿Eliminar la materia igualmente? Las tareas NO serán eliminadas.`,
          [
            { text: "Cancelar", style: "cancel" },
            {
              text: "Eliminar",
              style: "destructive",
              onPress: async () => {
                try {
                  setLoading(true);
                  await subjectService.deleteSubject(id, { force: true });
                } catch (err2) {
                  console.log("[Subjects] force delete error:", err2);
                  Alert.alert("Error", "No se pudo eliminar la materia.");
                } finally {
                  setLoading(false);
                }
              },
            },
          ],
        );
      } else {
        Alert.alert("Error", "No se pudo eliminar la materia.");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    subjects,
    loading,
    createSubject,
    editSubject,
    removeSubject,
  };
}
