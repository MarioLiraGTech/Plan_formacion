import { useMutation, useQuery } from "convex/react";
import { api } from "./../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { type Task } from "../schema/task";

export const useTaskActions = () => {
  const readquery = useQuery(api.tasks.read.read) || ([] as Task[]);
  const createMutation = useMutation(api.tasks.create.create);
  const deleteMutation = useMutation(api.tasks.delete.remove);
  const checkMutation = useMutation(api.tasks.update.checked);

  const addTask = async (text: string) => {
    const a = await createMutation({ task: text });
    return a;
  };

  const deleteTask = async (taskId: Id<"tasks">) => {
    return await deleteMutation({ id: taskId });
  };

  const checkTask = async (taskId: Id<"tasks">) => {
    return await checkMutation({ id: taskId });
  };

  return {
    addTask,
    deleteTask,
    checkTask,
    readquery
  };
};