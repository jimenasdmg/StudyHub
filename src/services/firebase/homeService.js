import {
  doc,
  collection,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { db, auth } from "./firebaseConfig";

function ensureAuth() {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");
  return user.uid;
}

export function subscribeHome(onNext, onError) {
  const uid = ensureAuth();

  const userRef = doc(db, "users", uid);
  const subjectsCol = collection(db, "users", uid, "subjects");
  const subjectsQuery = query(subjectsCol, orderBy("createdAt", "asc"));
  const tasksCol = collection(db, "users", uid, "tasks");
  const tasksQuery = query(tasksCol);

  let latestUser = null;
  let latestSubjects = [];
  let latestTasks = [];

  const emit = () => {
    try {
      const subjectCount = latestSubjects.length;
      const tasksTotal = latestTasks.length;
      const pending = latestTasks.filter((t) => !t.completed);
      const completed = latestTasks.filter((t) => !!t.completed);

      const parseDate = (d) => {
        if (!d) return null;
        if (d instanceof Date) return d;
        const s = String(d);
        const parsed = new Date(s);
        if (isNaN(parsed.getTime())) return null;
        return parsed;
      };

      let nextDueTask = null;
      const pendingWithDate = pending
        .map((t) => ({ ...t, _due: parseDate(t.dueDate) }))
        .filter((t) => t._due !== null);
      if (pendingWithDate.length > 0) {
        pendingWithDate.sort((a, b) => a._due - b._due);
        nextDueTask = pendingWithDate[0];
      }
      let nextSubject = null;
      if (latestSubjects.length === 0) nextSubject = null;
      else {
        const withSchedule = latestSubjects.find(
          (s) => s.schedule && String(s.schedule).trim().length > 0,
        );
        nextSubject = withSchedule || latestSubjects[0];
      }

      const payload = {
        user: latestUser,
        subjectCount,
        tasksTotal,
        pendingCount: pending.length,
        completedCount: completed.length,
        nextDueTask,
        nextSubject,
        subjects: latestSubjects,
        tasks: latestTasks,
      };

      onNext(payload);
    } catch (e) {
      if (onError) onError(e);
    }
  };

  const unsubUser = onSnapshot(
    userRef,
    (snap) => {
      latestUser = snap.exists() ? snap.data() : null;
      emit();
    },
    (err) => onError && onError(err),
  );

  const unsubSubjects = onSnapshot(
    subjectsQuery,
    (snap) => {
      latestSubjects = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      emit();
    },
    (err) => onError && onError(err),
  );

  const unsubTasks = onSnapshot(
    tasksQuery,
    (snap) => {
      latestTasks = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      emit();
    },
    (err) => onError && onError(err),
  );

  return () => {
    try {
      unsubUser && unsubUser();
      unsubSubjects && unsubSubjects();
      unsubTasks && unsubTasks();
    } catch (e) {
      // ignore
    }
  };
}

export default { subscribeHome };
