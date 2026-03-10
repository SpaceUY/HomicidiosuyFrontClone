---
name: feature-documentation
description: Enforce and write feature documentation in a shared docs file. Use when adding or changing features, writing "docs", "documentar feature", "release notes", "features.md", or when asked to document new functionality.
license: MIT
metadata:
  author: homicidios-front
  version: "1.0"
---

# Documentación obligatoria de nuevas features

Toda feature nueva o cambio grande debe documentarse en un archivo `.md` compartido. No se considera terminada una feature sin su entrada de documentación.

## Ubicación

- Archivo central: `docs/features.md` (o la ruta que el proyecto defina).
- Enlazar desde ahí a documentos más específicos si hace falta.

## Contenido mínimo por feature

Cada entrada debe incluir:

| Sección | Qué incluir |
|--------|--------------|
| **Título** | Nombre claro de la feature |
| **Contexto y objetivo** | Por qué se hizo, problema que resuelve |
| **Alcance funcional** | Qué puede hacer el usuario, escenarios principales |
| **Impacto técnico** | Endpoints/API, modelos/estado global, dependencias nuevas/removidas |
| **UI/UX** | Pantallas (views/rutas), componentes principales |
| **Rollout y riesgos** | Flags, migraciones, compatibilidad hacia atrás |
| **Testing** | Casos clave (unitarios, e2e, manuales), riesgos o limitaciones |

## Uso de tokens y analítica

- **Objetivo:** Mantener `docs/features.md` escaneable y eficiente cuando se usa como contexto (menos tokens = respuestas más rápidas y baratas).
- **Reglas:**
  - Evitar párrafos largos; preferir listas y tablas.
  - No duplicar texto que ya está en el código o en otros docs; enlazar o referenciar.
  - Resumir en 1–3 líneas por subsección cuando baste; detalle solo donde aporte.
  - Incluir solo **archivos y rutas concretas** (módulo/archivo) en lugar de descripciones genéricas.
- **Tamaño orientativo por feature:** Apuntar a ~150–400 palabras por entrada; ampliar solo si la feature es muy grande o crítica.

## Analítica de tokens (recomendaciones)

- **Al documentar:** Si el equipo mide uso de tokens por sesión o por contexto cargado, considerar:
  - Tamaño de `docs/features.md` (líneas/palabras) como proxy de tokens cuando se inyecta entero.
  - Mantener un índice o “resumen por feature” (1 línea) en la parte superior para que el modelo pueda elegir qué bloques cargar.
- **Estructura token-efficient:** Encabezados claros (## Nombre de feature) y subsecciones fijas permiten recortar o incluir solo las secciones relevantes en lugar del archivo completo.

## Buenas prácticas

- Formato consistente: una sección por feature con **fecha** y **autor**.
- Actualizar la sección cuando la feature se modifique de forma relevante.
- Referenciar **módulo** y **archivos principales** para facilitar navegación.