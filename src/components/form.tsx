"use client"

import { useState, type FormEvent } from "react";
import { ListTask } from "./list";
import { PayModal } from "./PayModal";
import { ZodError } from "zod";
import { createTaskSchema } from "../schema/task";
import { useTaskActions } from "../functions/useTaskConvex";
import { OrganizationProfile, Protect } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormTaskProps {
    errorMessage?: string;
}

export default function FormTask({ errorMessage }: FormTaskProps) {
    //Funciones globales a usar
    const { addTask } = useTaskActions();

    const [isPayModalOpen, setIsPayModalOpen] = useState(false);
    //Declaracion para almacenar el error que nos de zod, ya sea nulo o string
    const [localErrorMessage, setErrorMessage] = useState<string | null>(null);

    function handleAdd(data: FormEvent<HTMLFormElement>): void {
        //Evitamos que se recargue la pagina
        data.preventDefault();

        const dataform = new FormData(data.currentTarget);
        const taskname = dataform.get("task");

        //Limpiamos los datos de error, para que no interfiera
        setErrorMessage(null);

        //Verificamos los datos
        const schema = createTaskSchema(errorMessage);
        try {
            schema.parse({
                task: taskname
            });
        } catch (error) {
            //Checamos si es eror que me dio zod, en la validacion y si si es, lo almacenamos para saver que es
            if (error instanceof ZodError) {
                //Almacenamos el error que nos dio zod 
                const mensaje = error.issues[0].message;
                setErrorMessage(mensaje);
            }
            return;
        }

        //Usamos el hook
        addTask(taskname as string)
            .then(() => {
                // Optional: Reset form
                (data.target as HTMLFormElement).reset();
            })
            .catch((error) => {
                if (error.message.includes("LIMIT_REACHED")) {
                    setIsPayModalOpen(true);
                } else {
                    console.error(error);
                    setErrorMessage("Error al guardar la tarea");
                }
            });
    }

    return (
        <div className="space-y-6">
            <PayModal isOpen={isPayModalOpen} onClose={() => setIsPayModalOpen(false)} />
            <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-4 items-end">
                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="task">Nueva Tarea</Label>
                    <Input
                        type="text"
                        name="task"
                        id="task"
                        placeholder="Escribe una tarea para registrar..."
                    />
                </div>
                <Button type="submit" className="w-full sm:w-auto">
                    Guardar
                </Button>
            </form>

            {localErrorMessage && (
                <p className="text-sm font-medium text-destructive">
                    {localErrorMessage}
                </p>
            )}

            <div className="my-6 border-t pt-6">
                <ListTask />

                <Protect role="org:admin">
                    <OrganizationProfile routing="hash" />
                </Protect>
            </div>
        </div>
    )
}