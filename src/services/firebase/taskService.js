import {
  collection,
  doc,
  setDoc,
  query,
  orderBy,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  onSnapshot,
  getDoc,
} from "firebase/firestore";
import { db, auth } from "./firebaseConfig";

function ensureAuth() {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");
  return user.uid;
}

export async function createTask(task) {
  const uid = ensureAuth();

  if (!task.title || !task.title.trim()) {
    const err = new Error("El título de la tarea es obligatorio.");
    err.code = "missing-title";
    throw err;
  }

  if (!task.subjectId) {
    const err = new Error("La tarea debe pertenecer a una materia.");
    err.code = "missing-subject";
    throw err;
  }

  // ensure subject exists
  const subjectRef = doc(db, "users", uid, "subjects", task.subjectId);
  const subSnap = await getDoc(subjectRef);
  if (!subSnap.exists()) {
    const err = new Error("La materia seleccionada no existe.");
    err.code = "invalid-subject";
    throw err;
  }

  const payload = {
    title: task.title.trim(),
    description: task.description || "",
    subjectId: task.subjectId,
    subjectName: task.subjectName || subSnap.data().name || "",
    priority: task.priority || "low",
    dueDate: task.dueDate || null,
    completed: !!task.completed,
    createdAt: serverTimestamp(),
  };

  const ref = doc(collection(db, "users", uid, "tasks"));
  await setDoc(ref, payload);

  return { id: ref.id, ...payload };
}

export function subscribeTasks(onNext, onError) {
  const uid = ensureAuth();
  const colRef = collection(db, "users", uid, "tasks");
  const q = query(colRef, orderBy("createdAt", "desc"));

  const unsub = onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      onNext(items);
    },
    (err) => {
      if (onError) onError(err);
    },
  );

  return unsub;
}

export async function updateTask(taskId, updates) {
  const uid = ensureAuth();
  const ref = doc(db, "users", uid, "tasks", taskId);

  if (updates.subjectId) {
    // ensure subject exists
    const subjectRef = doc(db, "users", uid, "subjects", updates.subjectId);
    const subSnap = await getDoc(subjectRef);
    if (!subSnap.exists()) {
      const err = new Error("La materia seleccionada no existe.");
      err.code = "invalid-subject";
      throw err;
    }
    updates.subjectName = updates.subjectName || subSnap.data().name || "";
  }

  await updateDoc(ref, {
    ...updates,
    updatedAt: serverTimestamp(),
  });

  return { id: taskId, ...updates };
}

export async function deleteTask(taskId) {
  const uid = ensureAuth();
  const ref = doc(db, "users", uid, "tasks", taskId);
  await deleteDoc(ref);
  return true;
}

export default {
  createTask,
  subscribeTasks,
  updateTask,
  deleteTask,
};
