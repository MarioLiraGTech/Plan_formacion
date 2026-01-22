import { useTaskActions } from "../functions/useTaskConvex";
import { type Task } from "./../schema/task";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export function Listunit({ task }: { task: Task }) {
    //Funciones globales a usar
    const { deleteTask, checkTask } = useTaskActions();

    return (
        <div className="flex items-center space-x-2 w-full p-2 hover:bg-accent/50 rounded-lg transition-colors group">
            <Checkbox
                id={`task-${task._id}`}
                checked={task.check}
                onCheckedChange={() => checkTask(task._id)}
            />
            <label
                htmlFor={`task-${task._id}`}
                className={`flex-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${task.check ? 'line-through text-muted-foreground' : ''}`}
            >
                {task.task}
            </label>
            <Button
                variant="ghost"
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => deleteTask(task._id)}
            >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Borrar</span>
            </Button>
        </div>
    )
}