import { useEffect, useState, useRef, useMemo } from "react";
import { Alert } from "react-native";
import * as taskService from "../../services/firebase/taskService";
import * as subjectService from "../../services/firebase/subjectService";

export default function useCalendarController() {
  const [tasks, setTasks] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filterStatus, setFilterStatus] = useState("all"); 
  const [filterSubject, setFilterSubject] = useState(null);
  const [search, setSearch] = useState("");

  const tasksUnsub = useRef(null);
  const subsUnsub = useRef(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    tasksUnsub.current = taskService.subscribeTasks(
      (items) => {
        setTasks(items || []);
        setLoading(false);
      },
      (err) => {
        console.log("[Calendar] tasks error:", err);
        setError(err);
        setLoading(false);
      }
    );

    subsUnsub.current = subjectService.subscribeSubjects(
      (items) => setSubjects(items || []),
      (err) => console.log("[Calendar] subjects error:", err)
    );

    return () => {
      if (tasksUnsub.current) tasksUnsub.current();
      if (subsUnsub.current) subsUnsub.current();
    };
  }, []);

  const filtered = useMemo(() => {
    return tasks
      .filter((t) => {
        if (filterStatus === "pending" && t.completed) return false;
        if (filterStatus === "completed" && !t.completed) return false;
        if (filterSubject && t.subjectId !== filterSubject) return false;
        if (search && search.trim()) {
          const s = search.trim().toLowerCase();
          const inTitle = (t.title || t.name || "").toLowerCase().includes(s);
          const inSubject = (t.subjectName || "").toLowerCase().includes(s);
          return inTitle || inSubject;
        }
        return true;
      })
      .sort((a, b) => {
        const pa = a.dueDate ? new Date(String(a.dueDate)) : null;
        const pb = b.dueDate ? new Date(String(b.dueDate)) : null;
        if (pa && pb) return pa - pb;
        if (pa && !pb) return -1;
        if (!pa && pb) return 1;
        const ca = a.createdAt ? new Date(a.createdAt.seconds ? a.createdAt.seconds * 1000 : a.createdAt) : new Date(0);
        const cb = b.createdAt ? new Date(b.createdAt.seconds ? b.createdAt.seconds * 1000 : b.createdAt) : new Date(0);
        return ca - cb;
      });
  }, [tasks, filterStatus, filterSubject, search]);

  return {
    tasks: filtered,
    rawTasks: tasks,
    subjects,
    loading,
    error,
    filterStatus,
    setFilterStatus,
    filterSubject,
    setFilterSubject,
    search,
    setSearch,
  };
}
