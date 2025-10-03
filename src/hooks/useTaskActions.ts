import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { useFirestore, useFirestoreCollectionData, useUser } from "reactfire";
import type { Task } from "../types/task.schema";

const useTaskActions = () => {
  const { data: user } = useUser();

  if (!user) {
    throw new Error("User not authenticated");
  }

  const db = useFirestore();
  const taskCollectionRef = collection(db, "task");

  // Me trae las tareas / documentos que solo pertenecen al usuario autenticado
  const taskQuery = query(taskCollectionRef, where("userId", "==", user!.uid));

  // Leer tareas
  const { status, data: tasks } = useFirestoreCollectionData(taskQuery, {
    idField: "id",
    suspense: true,
  });

  //   CREATE
  const createTask = async (data: { title: string; description?: string }) => {
    const newTask = {
      ...data,
      completed: false,
      userId: user!.uid,
    };

    return await addDoc(taskCollectionRef, newTask);
  };

  //DELETE
  const deleteTask = async (taskId: string) => {
    const taskDoc = doc(db, "task", taskId);
    return await deleteDoc(taskDoc);
  };

  //Toggle task completion actualizar tarea
  const toggleTaskCompletion = async (taskId: string) => {
    const task = tasks.find((task) => task.id === taskId);
    if (!task) throw new Error("Task not found");
    const taskDocRef = doc(db, "task", taskId);
    return await updateDoc(taskDocRef, {
      completed: !task.completed,
    });
  };

  return {
    tasks: tasks as Task[],
    isLoading: status === "loading",
    createTask,
    deleteTask,
    toggleTaskCompletion,
  };
};

export default useTaskActions;
