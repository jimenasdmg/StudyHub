import { useEffect, useState, useRef } from "react";
import { Alert } from "react-native";
import * as taskService from "../../services/firebase/taskService";
import * as subjectService from "../../services/firebase/subjectService";

export default function useTasksController() {
  const [tasks, setTasks] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const tasksUnsub = useRef(null);
  const subsUnsub = useRef(null);

  useEffect(() => {
    setLoading(true);

    tasksUnsub.current = taskService.subscribeTasks(
      (items) => {
        setTasks(items);
        setLoading(false);
      },
      (err) => {
        console.log("[Tasks] realtime error:", err);
        Alert.alert(
          "Error",
          "No se pudieron cargar las tareas en tiempo real.",
        );
        setLoading(false);
      },
    );

    subsUnsub.current = subjectService.subscribeSubjects(
      (items) => setSubjects(items || []),
      (err) => console.log("[Tasks] subjects realtime error:", err),
    );

    return () => {
      if (tasksUnsub.current) tasksUnsub.current();
      if (subsUnsub.current) subsUnsub.current();
    };
  }, []);

  const createTask = async (data) => {
    try {
      setLoading(true);
      await taskService.createTask(data);
    } catch (error) {
      console.log("[Tasks] create error:", error);
      if (error && error.code === "missing-title") {
        Alert.alert("Validación", "El título de la tarea es obligatorio.");
      } else if (error && error.code === "missing-subject") {
        Alert.alert("Validación", "La tarea debe pertenecer a una materia.");
      } else if (error && error.code === "invalid-subject") {
        Alert.alert("Error", "La materia seleccionada no existe.");
      } else {
        Alert.alert("Error", "No se pudo crear la tarea.");
      }
    } finally {
      setLoading(false);
    }
  };

  const editTask = async (id, updates) => {
    try {
      setLoading(true);
      await taskService.updateTask(id, updates);
    } catch (error) {
      console.log("[Tasks] update error:", error);
      if (error && error.code === "invalid-subject") {
        Alert.alert("Error", "La materia seleccionada no existe.");
      } else {
        Alert.alert("Error", "No se pudo actualizar la tarea.");
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleComplete = async (id, current) => {
    try {
      setLoading(true);
      await taskService.updateTask(id, { completed: !current });
    } catch (error) {
      console.log("[Tasks] toggle error:", error);
      Alert.alert("Error", "No se pudo actualizar el estado de la tarea.");
    } finally {
      setLoading(false);
    }
  };

  const removeTask = async (id) => {
    try {
      setLoading(true);
      await taskService.deleteTask(id);
    } catch (error) {
      console.log("[Tasks] delete error:", error);
      Alert.alert("Error", "No se pudo eliminar la tarea.");
    } finally {
      setLoading(false);
    }
  };

  return {
    tasks,
    subjects,
    loading,
    createTask,
    editTask,
    removeTask,
    toggleComplete,
  };
}
