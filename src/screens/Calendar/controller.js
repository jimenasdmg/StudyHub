import { useEffect, useState, useRef, useMemo } from "react";
import * as taskService from "../../services/firebase/taskService";
import * as subjectService from "../../services/firebase/subjectService";

function getCreatedAtDate(task) {
  if (!task.createdAt) {
    return new Date(0);
  }

  return new Date(
    task.createdAt.seconds ? task.createdAt.seconds * 1000 : task.createdAt,
  );
}

function compareTasksByDate(firstTask, secondTask) {
  const firstDueDate = firstTask.dueDate
    ? new Date(String(firstTask.dueDate))
    : null;

  const secondDueDate = secondTask.dueDate
    ? new Date(String(secondTask.dueDate))
    : null;

  if (firstDueDate && secondDueDate) {
    return firstDueDate - secondDueDate;
  }

  if (firstDueDate && !secondDueDate) {
    return -1;
  }

  if (!firstDueDate && secondDueDate) {
    return 1;
  }

  const firstCreatedAt = getCreatedAtDate(firstTask);
  const secondCreatedAt = getCreatedAtDate(secondTask);

  return firstCreatedAt - secondCreatedAt;
}

export default function useCalendarController() {
  const [tasks, setTasks] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filterStatus, setFilterStatus] = useState("all");
  const [filterSubject, setFilterSubject] = useState(null);
  const [search, setSearch] = useState("");

  const tasksUnsub = useRef(null);
  const subjectsUnsub = useRef(null);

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
      },
    );

    subjectsUnsub.current = subjectService.subscribeSubjects(
      (items) => {
        setSubjects(items || []);
      },
      (err) => {
        console.log("[Calendar] subjects error:", err);
      },
    );

    return () => {
      if (tasksUnsub.current) {
        tasksUnsub.current();
      }

      if (subjectsUnsub.current) {
        subjectsUnsub.current();
      }
    };
  }, []);

  const filtered = useMemo(() => {
    return tasks
      .filter((task) => {
        if (filterStatus === "pending" && task.completed) {
          return false;
        }

        if (filterStatus === "completed" && !task.completed) {
          return false;
        }

        if (filterSubject && task.subjectId !== filterSubject) {
          return false;
        }

        if (search.trim()) {
          const searchText = search.trim().toLowerCase();

          const matchesTitle = (task.title || task.name || "")
            .toLowerCase()
            .includes(searchText);

          const matchesSubject = (task.subjectName || "")
            .toLowerCase()
            .includes(searchText);

          return matchesTitle || matchesSubject;
        }

        return true;
      })
      .sort(compareTasksByDate);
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
