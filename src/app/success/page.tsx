"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAction } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Confetti from "react-confetti";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get("session_id");
    const verifyPayment = useAction(api.stripe.verifyPayment);
    const router = useRouter();
    const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

    useEffect(() => {
        if (!sessionId) {
            setStatus("error");
            return;
        }

        const verify = async () => {
            try {
                const result = await verifyPayment({ sessionId });
                if (result === "success") {
                    setStatus("success");
                } else {
                    setStatus("error");
                }
            } catch (error) {
                console.error(error);
                setStatus("error");
            }
        };

        verify();
    }, [sessionId, verifyPayment]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            {status === "success" && <Confetti recycle={false} numberOfPieces={500} />}
            <Card className="w-full max-w-md mx-4">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        {status === "loading" && (
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                        )}
                        {status === "success" && (
                            <CheckCircle className="h-16 w-16 text-green-500" />
                        )}
                        {status === "error" && (
                            <div className="h-16 w-16 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-2xl font-bold">
                                !
                            </div>
                        )}
                    </div>
                    <CardTitle className="text-2xl">
                        {status === "loading" && "Verificando pago..."}
                        {status === "success" && "¡Pago Exitoso!"}
                        {status === "error" && "Error en la verificación"}
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                    <p className="text-muted-foreground">
                        {status === "loading" && "Por favor espera mientras confirmamos tu transacción."}
                        {status === "success" && "Tu cuenta ha sido actualizada a Premium. Ahora puedes agregar tareas ilimitadas."}
                        {status === "error" && "Hubo un problema al verificar tu pago. Por favor contacta a soporte."}
                    </p>
                    <Button
                        className="w-full"
                        onClick={() => router.push("/todolist")}
                        disabled={status === "loading"}
                    >
                        Volver al inicio
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
