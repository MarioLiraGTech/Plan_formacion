import z from "zod";

export const createTaskSchema = (errorMessage: string = "La tarea no puede estar vacía") => z.object({
    _id: z.any().optional(),
    task: z.string().min(1, errorMessage),
    check: z.boolean().optional(),
});

export type Task = z.infer<ReturnType<typeof createTaskSchema>>;
