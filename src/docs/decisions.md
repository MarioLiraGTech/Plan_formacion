# Registro de Decisiones Técnicas (ADR)

Este documento registra las decisiones técnicas significativas tomadas durante el desarrollo del proyecto, su contexto y las consecuencias.

## 1. Uso de Convex como Backend y Base de Datos

*   **Contexto**: Necesitábamos una solución backend que permitiera iteraciones rápidas, sincronización en tiempo real y tipado seguro de extremo a extremo con TypeScript.
*   **Decisión**: Utilizar [Convex](https://www.convex.dev/).
*   **Por qué se tomó**:
    *   Ofrece una base de datos reactiva en tiempo real ("live queries") sin configuración adicional.
    *   Elimina la necesidad de gestionar una API layer separada (API Routes de Next.js se usan mínimamente).
    *   Integración excelente con TypeScript.
*   **Alternativas descartadas**:
    *   *Supabase*: Descartado por preferencia de la DX de Convex para funciones TypeScript puras vs SQL.
    *   *Firebase*: Descartado por la complejidad creciente en la gestión de esquemas y tipos.
    *   *Backend propio (Node/Express, .NET core, Flask, Django)*: Descartado por el tiempo de desarrollo, mantenimiento requerido, y comodidad del desarrollador.

## 2. Integración de Sanity como Headless CMS

*   **Contexto**: Se requería un sistema para gestionar contenido estático o dinámico (blogs, configuraciones, textos) separado de la lógica de negocio de la aplicación.
*   **Decisión**: Integrar [Sanity.io](https://www.sanity.io/).
*   **Por qué se tomó**:
    *   EL studio permite una rapida integracion para el poder modificar componentes sin necesidad de codificar.

## 3. Autenticación con Clerk

*   **Contexto**: Necesidad de un sistema de gestión de usuarios seguro, rápido de implementar y con soporte para múltiples estrategias de login.
*   **Decisión**: Utilizar [Clerk](https://clerk.com/).
*   **Por qué se tomó**:
    *   Componentes de UI pre-construidos (SignIn, UserButton) de alta calidad.
    *   Excelente integración con Next.js y Middleware para protección de rutas.
    *   Gestión de sesiones simplificada.

## 4. UI con Tailwind CSS y Shadcn/ui

*   **Contexto**: Necesidad de construir una interfaz moderna, accesible y coherente visualmente con rapidez.
*   **Decisión**: Utilizar Tailwind CSS junto con componentes de Shadcn/ui.
*   **Por qué se tomó**:
    *   Shadcn/ui porque el desarrollador queria comodidad al momento de codificar y eficiencia.

## 5. Stripe para Pagos

*   **Contexto**: Implementar pago único para desbloquear funcionalidades premium.
*   **Decisión**: Usar Stripe.
*   **Por qué se tomó**:
    *   Porque funciona correctamente en muchas partes del mundo.
