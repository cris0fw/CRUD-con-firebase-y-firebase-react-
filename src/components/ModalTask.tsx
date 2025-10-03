import { useForm } from "react-hook-form";
import { taskZodSchema, type TaskZodSchemaType } from "../schemas/zod.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useTransition } from "react";
import useTaskActions from "../hooks/useTaskActions";

interface Props {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const ModalTask = ({ setIsOpen }: Props) => {
  const [isPending, startTranstision] = useTransition();
  const { createTask } = useTaskActions();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskZodSchemaType>({
    resolver: zodResolver(taskZodSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const onSubmit = handleSubmit((data: TaskZodSchemaType) => {
    startTranstision(async () => {
      try {
        await createTask(data);
      } catch (error) {
        console.log(error);
      }
    });
  });

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Agregar Nueva Tarea</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              {...register("title")}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
              required
            />
          </div>
          {errors?.title?.message && (
            <span className="text-red-500">{errors.title.message}</span>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              {...register("description")}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
              rows={3}
              required
            />
          </div>
          {errors?.description?.message && (
            <span className="text-red-500">{errors.description.message}</span>
          )}

          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
            >
              Cancelar
            </button>
            <button
              disabled={isPending}
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              {isPending ? "Creating" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalTask;
