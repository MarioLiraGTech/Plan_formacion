# Aprendizajes del Equipo

Este documento recopila las lecciones aprendidas durante el desarrollo, los desafíos enfrentados y qué haríamos diferente en futuras iteraciones. Es un espacio vivo para compartir conocimiento.

### 💡 Qué aprendí
*   Cómo integrar **Convex** con **Next.js** para tener una base de datos reactiva que actualiza la UI automáticamente sin necesidad de `useEffect` o re-fetching manual.
*   La configuración de **Sanity Studio** embebido dentro de una ruta de Next.js (`/studio`) y cómo definir esquemas de contenido programáticamente.
*   El uso de Stripe ya que al principio uno no sabe por dónde empezar.

### 🚧 Qué fue difícil
*   La curva de aprendizaje con stripe, al final resulto ser problemas de la cache, pero tengo que practicar el uso de stripe.

### 🔄 Qué haría distinto
*   Definiría los esquemas de datos (Schema Design) con más detalle antes de empezar a codificar para evitar refactorizaciones tempranas.
*   Mejoraría la separación de componentes de UI (Dumb components) de la lógica de negocio para hacerlos más reutilizables.
