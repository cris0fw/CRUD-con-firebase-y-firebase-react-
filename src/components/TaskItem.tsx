import type { Task } from "../types/task.schema";
import useTaskActions from "../hooks/useTaskActions";
import { useTransition } from "react";

interface Props {
  task: Task;
}

const TaskItem = ({ task }: Props) => {
  const { deleteTask, toggleTaskCompletion } = useTaskActions();
  const [isPending, startTranstion] = useTransition();

  const handleDelete = async () => {
    startTranstion(async () => {
      try {
        await deleteTask(task.id);
      } catch (error) {
        console.log(error);
      }
    });
  };

  const handleUpdate = async () => {
    startTranstion(async () => {
      try {
        await toggleTaskCompletion(task.id);
      } catch (error) {
        console.log(error);
      }
    });
  };

  return (
    <div
      className={`${
        task.completed ? "bg-gray-400" : "bg-white"
      } shadow-md rounded-2xl mt-10 px-4 py-7 flex justify-between gap-4 border`}
    >
      {/* Título y descripción */}
      <div>
        <h2 className="text-lg font-semibold">{task.title}</h2>
        <p
          className={`${
            task.completed ? "line-through text-gray-500" : "text-black"
          }`}
        >
          {task.description}
        </p>
      </div>

      {/* Botones */}
      <div className="flex gap-2">
        <button
          onClick={handleUpdate}
          disabled={isPending}
          className="px-3 py-1 rounded-lg text-sm bg-blue-500 text-white hover:bg-blue-600 transition"
        >
          {isPending ? "Updating task" : "Update Task"}
        </button>
        <button
          disabled={isPending}
          onClick={handleDelete}
          className="px-3 py-1 rounded-lg text-sm bg-red-500 text-white hover:bg-red-600 transition"
        >
          {isPending ? "Deleting task..." : "Delete task"}
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
