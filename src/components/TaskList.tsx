import { useState } from "react";
import useTaskActions from "../hooks/useTaskActions";
import ModalTask from "./ModalTask";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const { tasks } = useTaskActions();
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenButton = () => {
    setIsOpen(true);
  };

  return (
    <div>
      <button
        className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        onClick={handleOpenButton}
      >
        + Agregar Tarea
      </button>

      {isOpen && <ModalTask setIsOpen={setIsOpen} />}

      <div>
        {tasks.map((task) => {
          return <TaskItem key={task.id} task={task} />;
        })}
      </div>
    </div>
  );
};

export default TaskList;
