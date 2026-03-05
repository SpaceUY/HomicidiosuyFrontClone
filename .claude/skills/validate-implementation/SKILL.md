---
name: validate-implementation
description: Validate implemented frontend code against a plan's acceptance criteria and this repo's coding standards. Use when the user asks to "/validate", "validate implementation", "check against acceptance criteria", or to review a completed feature/PR for alignment with the plan and .cursor/rules (frontend, code-style-and-solid, architecture-and-folders).
metadata:
  author: homicidios-front
  version: "1.0"
---

# Validación de implementación vs plan y estándares

Este skill guía una revisión sistemática de una implementación frontend (React/TS) contra:

- Los **acceptance criteria** del plan actual.
- Los **estándares del proyecto**, especialmente:
  - `.cursor/rules/frontend.mdc`
  - `.cursor/rules/code-style-and-solid.mdc`
  - `.cursor/rules/architecture-and-folders.mdc`
  - (y otros `.cursor/rules/*.mdc` relevantes si existen).

El objetivo es dar una respuesta tipo checklist, con evidencia concreta (archivos y, cuando sea útil, líneas).

---

## 1. Identificar el alcance de la validación

1. **Determinar qué se está validando**:
   - Leer el contexto de la conversación (plan activo, último resumen, mensaje del usuario).
   - Si el usuario menciona una feature, ticket o PR concreto, usar ese nombre como título del informe.
2. **Obtener los acceptance criteria**:
   - Si el plan ya está en el chat (modo plan de Claude), reutilizar esa sección.
   - Si no está claro:
     - Pedir al usuario que pegue o confirme los acceptance criteria.
3. **Delimitar el código relevante**:
   - Priorizar:
     - Archivos tocados en este cambio (diff de git, PR, rama actual) si esa info está disponible.
     - En su defecto, usar:
       - Rutas o archivos mencionados en el plan.
       - Búsquedas por nombre de feature, componentes o textos de UI usando herramientas de búsqueda (Grep/Glob).

---

## 2. Cargar estándares del proyecto

Antes de revisar el código, leer los archivos de reglas relevantes para entender el “contrato” del proyecto:

- ` .cursor/rules/architecture-and-folders.mdc`
- ` .cursor/rules/frontend.mdc`
- ` .cursor/rules/code-style-and-solid.mdc`
- Otros `.cursor/rules/*.mdc` si el contexto lo sugiere (por ejemplo, testing, performance, etc.).

Usar estos documentos como fuente de verdad para:

- Estructura de carpetas (modular, `src/modules`, `src/common`, `src/views`, etc.).
- Stack y patrones de React/TypeScript, Query, Zustand, Tailwind/Shadcn.
- Estilo de código, SOLID, DRY.
- Accesibilidad, pruebas, performance, etc.

No reescribir todo su contenido en la respuesta; solo aplicar sus reglas y citar los puntos relevantes cuando haya desviaciones.

---

## 3. Revisar aceptación de criterios funcionales

Para cada acceptance criterion del plan:

1. **Localizar la implementación**:
   - Buscar componentes, hooks, vistas y servicios mencionados en el plan.
   - Usar las herramientas de búsqueda para encontrar:
     - Textos de UI relevantes.
     - Nombres de componentes o hooks.
     - Rutas o endpoints mencionados.
2. **Verificar comportamiento** (a nivel estático / razonamiento):
   - Comprobar que haya lógica y UI suficientes para cumplir lo descrito.
   - Revisar flujos básicos: entradas del usuario, validaciones, manejo de errores, estados de carga.
   - Verificar que rutas, parámetros, y shape de los datos coinciden razonablemente con lo esperado.
3. **Asignar un estado por criterio**:
   - **PASS**: claramente implementado y consistente con el criterio.
   - **FAIL**: falta la funcionalidad, está incompleta o contradice el criterio.
   - **UNCLEAR**: no hay suficiente evidencia estática; detallar qué falta comprobar o preguntar al usuario.

Al documentar, siempre que sea posible, enlazar evidencia: archivos concretos (y, si ayuda, rangos de líneas aproximados).

---

## 4. Revisar estándares de código y arquitectura

Sobre los **archivos relevantes** (idealmente los modificados en la feature):

1. **Arquitectura y estructura de carpetas** (`architecture-and-folders.mdc`):
   - Verificar que los archivos viven en:
     - `src/modules/<modulo>/...` para lógica específica de feature.
     - `src/common/...` para componentes/hooks reutilizables.
     - `src/views`, `src/routes`, `src/services`, etc., según corresponda.
   - Señalar violaciones evidentes (por ejemplo, lógica de negocio global en rutas, assets duplicados, vistas con demasiada responsabilidad).

2. **Reglas de frontend** (`frontend.mdc`):
   - Confirmar que:
     - Se usa TypeScript y se evita `any` innecesario.
     - Componentes tienen responsabilidad clara y no son excesivamente grandes.
     - Se sigue la convención de nombres (por ejemplo `isLoading`, `handleX`, `userList`).
     - Se usa Tailwind/Shadcn correctamente (sin CSS innecesario ni clases caóticas).
     - La estructura modular (`/common`, `/features`, `/views`, `/routes`) se respeta en lo posible.
   - Señalar puntos concretos donde no se cumpla (archivo + breve explicación).

3. **Estilo de código y SOLID** (`code-style-and-solid.mdc`):
   - Comprobar:
     - SRP: funciones/componentes con una única responsabilidad.
     - No mezclar lógica de negocio, UI y side effects en la misma función cuando se pueda evitar.
     - Uso correcto de estado (sin mutaciones directas, `setState(prev => ...)` cuando proceda).
     - DRY: lógica duplicada que debería extraerse a hooks/utils.
   - Anotar violaciones claras con ejemplos concretos de archivos.

4. **Otras reglas relevantes**:
   - Si hay reglas específicas de testing, performance, accesibilidad, etc., revisarlas para esta feature (por ejemplo: componentes críticos tienen tests, uso de skeletons, navegación por teclado, etc.).

No es necesario listar cada regla que sí se cumple; centrarse en violaciones o riesgos para mantener la respuesta manejable.

---

## 5. Formato de salida

Responder siempre con una estructura clara y escaneable, por ejemplo:

## /validate – <nombre de feature o plan>

### Summary
- **Status**: PASS | FAIL | MIXED
- **Scope**: archivos/rutas principales revisados
- **Notes**: breve resumen de lo más importante (1–3 frases)

### Acceptance criteria
| # | Criterion | Status | Evidence (files) | Notes |
|---|-----------|--------|------------------|-------|
| 1 | ...       | PASS   | `src/...`        | ...   |
| 2 | ...       | FAIL   | `src/...`        | ...   |
| 3 | ...       | UNCLEAR| —                | Need clarification about ... |

### Code standards
- **Architecture & folders**: PASS/FAIL – explicación corta (+ archivos relevantes).
- **Frontend rules**: PASS/FAIL – puntos clave (nombres, patrones React/TS, etc.).
- **Code style & SOLID**: PASS/FAIL – puntos clave (SRP, DRY, estado, etc.).
- **Other rules** (testing, performance, a11y, etc.): solo si aplican.

### Recommended follow-ups
- **Must fix before merge**:
  - Item 1 (archivo + motivo).
  - Item 2...
- **Nice to have**:
  - Refactor/cleanup sugeridos.
  - Mejoras de tests, documentación, etc.
