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
  getDocs,
  where,
} from "firebase/firestore";
import { db, auth } from "./firebaseConfig";

function ensureAuth() {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");
  return user.uid;
}

export async function createSubject(subject) {
  const uid = ensureAuth();
  const ref = doc(collection(db, "users", uid, "subjects"));

  const allowedColors = ["blue", "green", "purple"];
  const color = allowedColors.includes(subject.color) ? subject.color : "blue";

  const nameLower = (subject.name || "").trim().toLowerCase();

  if (nameLower) {
    const q = query(
      collection(db, "users", uid, "subjects"),
      where("nameLower", "==", nameLower),
    );

    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      const err = new Error("Ya existe una materia con ese nombre.");
      err.code = "duplicate-name";
      throw err;
    }
  }

  const payload = {
    name: subject.name || "",
    nameLower,
    teacher: subject.teacher || "",
    color,
    semester: subject.semester || "",
    schedule: subject.schedule || "",
    createdAt: serverTimestamp(),
  };

  await setDoc(ref, payload);

  return { id: ref.id, ...payload };
}

export function subscribeSubjects(onNext, onError) {
  const uid = ensureAuth();

  const colRef = collection(db, "users", uid, "subjects");
  const q = query(colRef, orderBy("createdAt", "desc"));

  const unsub = onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      onNext(items);
    },
    (err) => {
      if (onError) onError(err);
    },
  );

  return unsub;
}

export async function updateSubject(subjectId, updates) {
  const uid = ensureAuth();

  const ref = doc(db, "users", uid, "subjects", subjectId);

  const allowedColors = ["blue", "green", "purple"];
  const color = allowedColors.includes(updates.color)
    ? updates.color
    : updates.color || "blue";

  let nameLower;

  if (updates.name) {
    nameLower = updates.name.trim().toLowerCase();

    const q = query(
      collection(db, "users", uid, "subjects"),
      where("nameLower", "==", nameLower),
    );

    const snapshot = await getDocs(q);

    const exists = snapshot.docs.some((d) => d.id !== subjectId);

    if (exists) {
      const err = new Error("Ya existe una materia con ese nombre.");
      err.code = "duplicate-name";
      throw err;
    }
  }

  await updateDoc(ref, {
    ...updates,
    ...(nameLower && { nameLower }),
    color,
    updatedAt: serverTimestamp(),
  });

  return { id: subjectId, ...updates };
}

export async function deleteSubject(subjectId, options = { force: false }) {
  const uid = ensureAuth();

  const tasksCol = collection(db, "users", uid, "tasks");
  const q = query(tasksCol, where("subjectId", "==", subjectId));
  const snapshot = await getDocs(q);
  const count = snapshot.size || 0;

  if (count > 0 && !options.force) {
    const err = new Error("La materia tiene tareas relacionadas.");
    err.code = "has-tasks";
    err.tasksCount = count;
    throw err;
  }

  const ref = doc(db, "users", uid, "subjects", subjectId);

  await deleteDoc(ref);

  return true;
}

export default {
  createSubject,
  updateSubject,
  deleteSubject,
  subscribeSubjects,
};
