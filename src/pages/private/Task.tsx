import { Suspense } from "react";
import TaskList from "../../components/TaskList";

const Task = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold">Task...</h1>
      <Suspense fallback={<div>Loading task...</div>}>
        <TaskList />
      </Suspense>
    </div>
  );
};

export default Task;
