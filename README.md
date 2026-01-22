# Proyecto de Gestión de Tareas con CMS y Pagos

Este proyecto es una aplicación moderna de gestión de tareas (Todo List) que integra funcionalidades avanzadas como suscripciones premium, autenticación segura y gestión de contenidos.

## Qué es el proyecto
Es una plataforma que permite a los usuarios registrar y gestionar sus tareas diarias. El proyecto abarca una integración completa de múltiples servicios SaaS para ofrecer una experiencia robusta:
- **Gestión de Tareas**: Listado, creación y edición de tareas en tiempo real.
- **Modelo Freemium**: Los usuarios tienen un límite de tareas gratuitas. Para registrar más, deben actualizar a una cuenta Premium mediante un pago único.
- **CMS Integrado**: Panel de administración de contenidos (Sanity Studio) accesible desde `/studio`.
- **Autenticación**: Gestión de usuarios y sesiones segura.

## Stack
El proyecto utiliza un stack moderno y escalable (T3 Stack o similar, orientado a Serverless):

- **Frontend**: 
  - [Next.js 16](https://nextjs.org/) (App Router)
  - [React 19](https://react.dev/)
  - [Tailwind CSS](https://tailwindcss.com/)
  - [Shadcn/UI](https://ui.shadcn.com/) (Componentes UI)
- **Backend & Base de Datos**: 
  - [Convex](https://www.convex.dev/) (Real-time DB & Backend Functions)
- **CMS (Gestión de Contenido)**: 
  - [Sanity](https://www.sanity.io/)
- **Autenticación**: 
  - [Clerk](https://clerk.com/)
- **Pagos**: 
  - [Stripe](https://stripe.com/)
- **Lenguaje**: TypeScript

## Cómo correrlo local

Sigue estos pasos para levantar el entorno de desarrollo:

1.  **Instalar dependencias**:
    Asegúrate de usar `pnpm` (recomendado).
    ```bash
    pnpm install
    ```

2.  **Configurar variables de entorno**:
    Crea un archivo `.env.local` en la raíz del proyecto y configura las siguientes variables (necesitarás cuentas en los servicios mencionados):

    ```env
    # Convex (Se configuran automáticamente al hacer login con npx convex dev, pero referencia)
    CONVEX_DEPLOYMENT=
    NEXT_PUBLIC_CONVEX_URL=

    # Clerk Auth
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
    CLERK_SECRET_KEY=sk_test_...

    # Stripe Payments
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
    STRIPE_SECRET_KEY=sk_test_...
    STRIPE_WEBHOOK_SECRET=whsec_...

    # Sanity CMS
    NEXT_PUBLIC_SANITY_PROJECT_ID=
    NEXT_PUBLIC_SANITY_DATASET=
    NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
    ```

3.  **Iniciar el Backend (Convex)**:
    En una terminal dedicada, corre el servidor de desarrollo de Convex. Esto sincronizará tus funciones y esquemas.
    ```bash
    pnpm dlx convex dev
    ```

4.  **Iniciar el Frontend (Next.js)**:
    En otra terminal, inicia la aplicación web.
    ```bash
    pnpm run dev
    ```

5.  **Abrir**: Visita `http://localhost:3000` en tu navegador.

## Arquitectura General

El proyecto utiliza la estructura de carpetas de Next.js App Router combinada con la arquitectura de Convex.

- **`src/app/`**: Contiene las rutas de la aplicación (Pages), Layouts y API Routes.
  - `/todolist`: Vista principal de gestión de tareas.
  - `/studio`: Ruta montada para Sanity Studio.
  - `/api/webhooks`: Endpoints para webhooks (ej. Stripe).
- **`convex/`**: Cerebro del backend. Aquí reside la lógica de negocio y base de datos.
  - `schema.ts`: Definición del esquema de la base de datos (Tasks, Users).
  - `tasks/`, `user/`: Funciones (queries/mutations) para interactuar con los datos.
  - `stripe.ts`: Lógica de integración con Stripe.
  - `http.ts`: Manejo de endpoints HTTP expuestos por Convex (ej. webhooks).
- **`src/sanity/`**: Configuración del CMS.
  - `schemaTypes/`: Definición de los tipos de contenido gestionables.
  - `structure.ts`: Configuración de la estructura del desk (opcional).
- **`src/components/`**: Componentes de React reutilizables, construidos con Tailwind y Shadcn/ui.
- **`src/lib/`**: Utilidades compartidas (ej. `utils.ts` para clases CSS).
