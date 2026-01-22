"use client";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface PayModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function PayModal({ isOpen, onClose }: PayModalProps) {
    const [loading, setLoading] = useState(false);

    const handlePay = async () => {
        setLoading(true);
        try {
            const response = await fetch("/api/checkout_sessions", {
                method: "POST",
            });

            if (!response.ok) {
                const error = await response.json();
                console.error(error);
                alert("Error al iniciar el pago");
                return;
            }

            const { url } = await response.json();
            window.location.href = url;

        } catch (error) {
            console.error(error);
            alert("Error al conectar con el servidor de pagos");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Límite de tareas alcanzado</DialogTitle>
                    <DialogDescription>
                        Has alcanzado el límite de 5 tareas gratuitas. Para continuar agregando
                        más tareas, por favor actualiza a la versión Pro.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button onClick={handlePay} disabled={loading}>
                        {loading ? "Redirigiendo..." : "Pagar con Stripe"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
