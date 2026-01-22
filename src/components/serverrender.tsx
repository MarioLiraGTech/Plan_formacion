import FormTask from "./form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { client } from "../sanity/lib/client";

export default async function ServerRender() {
    const data = await client.fetch(`*[_type == "textos" && keyword == "warning"][0]{
        descripcion
    }`);

    const errorMessage = data?.descripcion || "La tarea no puede estar vacía";

    return (
        <div className="container mx-auto p-4 mt-10">
            <Card>
                <CardHeader>
                    <CardTitle>Gestor de Tareas</CardTitle>
                    <CardDescription>
                        Esta sección se renderizó desde el servidor. Gestiona tus pendientes aquí.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <FormTask errorMessage={errorMessage} />
                </CardContent>
            </Card>
        </div>
    )
}