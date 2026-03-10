# Skill: Validar implementación contra reglas del proyecto

Usar esta skill cuando se pida **validar la implementación**, **revisar cumplimiento de reglas**, **auditar código contra estándares del proyecto** o **verificar que el código cumple las Cursor Rules**.

Al validar, revisar el código (archivos indicados o cambios recientes) contra **todas** las reglas siguientes. Para cada regla, comprobar los puntos listados y reportar incumplimientos con archivo y línea o fragmento cuando sea posible.

---

## 1. Arquitectura y carpetas (architecture-and-folders)

- [ ] **Módulos en `src/modules`**: Las features están en `src/modules/<modulo>/` con subcarpetas: `components/`, `views/`, `hooks/`, `routes/`, `store/`, `types/`, `helpers/`.
- [ ] **Compartido en `src/common`**: Lo que se usa en más de un módulo está en `src/common` (components, hooks, helpers, types, etc.).
- [ ] **Estructura base**: `src/assets/` para estáticos; `src/common/` para compartido; `src/services/` para API no ligada a un módulo; `src/routes/` y `src/store/` si aplica.
- [ ] **Vistas vs componentes**: Las páginas/rutas viven en `views/`; las piezas reutilizables en `components/`.
- [ ] **Tamaño de archivos**: Ningún componente supera ~300 líneas; si supera, hay que extraer subcomponentes o hooks.
- [ ] **Assets**: Imágenes, fuentes y estilos globales en `src/assets/`; no hay duplicados innecesarios en módulos.

---

## 2. Estilo de código y SOLID (code-style-and-solid)

- [ ] **SRP**: Cada componente/hook/función tiene una responsabilidad clara; no se mezcla lógica de negocio, UI y side effects en la misma función.
- [ ] **Componentes funcionales**: Se usan componentes funcionales con hooks, no clases.
- [ ] **Nombres descriptivos**: Variables/funciones claros (`isLoading`, `userList`, `handleSubmit`); se evitan `data`, `info`, `handle` genéricos y abreviaturas crípticas.
- [ ] **Estado**: Se usa `setState(prev => ...)` cuando el nuevo estado depende del anterior; no se muta estado directamente.
- [ ] **DRY**: No hay lógica repetida de fetching, parseo o validación; está centralizada en hooks/helpers compartidos.
- [ ] **Composición**: Se prefiere composición y `children` sobre prop drilling; contenedores reciben `children` cuando tiene sentido.
- [ ] **Documentación**: JSDoc/TS en componentes complejos o reutilizables; no comentarios obvios.
- [ ] **Funciones**: Funciones acotadas (~20–30 líneas); 0–2 parámetros o objeto de opciones; sin efectos secundarios ocultos.
- [ ] **Sin magia**: Constantes con nombre para números/cadenas repetidos (`MAX_ITEMS`, `STATUS_PENDING`).
- [ ] **Anidación**: Poca anidación; early returns y funciones con nombre en lugar de bloques anidados profundos.
- [ ] **Consistencia**: Mismo estilo de nombres, orden de props y estructura en archivos similares.

---

## 3. Data fetching y API (data-fetching-and-api)

- [ ] **React Query**: Uso de React Query como solución principal de fetching/caching; `useQuery` para GET, `useMutation` para escritura.
- [ ] **QueryClient**: QueryClient global con `staleTime` razonable (p. ej. 5 min).
- [ ] **Query keys**: `queryKey` descriptivos y consistentes.
- [ ] **Invalidación**: Tras mutaciones se invalida con `queryClient.invalidateQueries` (o equivalente).
- [ ] **Axios**: Una única instancia con `baseURL` desde env; interceptores para token y 401/403; no duplicar configuración por archivo.
- [ ] **RTK Query**: Solo si ya hay Redux Toolkit; con `tagTypes`, `providesTags`/`invalidatesTags` y API centralizada.
- [ ] **Estados de carga/error**: Se manejan explícitamente `isLoading`, `isError` y empty states.
- [ ] **JSX**: Lógica compleja de datos no está en el JSX; está en hooks o helpers.

---

## 4. Estado, formularios y fechas (state-management-forms-and-dates)

- [ ] **TypeScript**: Componentes nuevos en TypeScript; se evita `any`; `noImplicitAny` activo en tsconfig.
- [ ] **Tipos**: Interfaces/tipos definidos cerca de su uso o en común si se comparten entre features.
- [ ] **Estado global**: Preferencia por Zustand; React Context solo para estado acotado a una feature.
- [ ] **Prop drilling**: Evitar muchos niveles; usar composición o context.
- [ ] **Estado local**: Formularios y estado de UI lo más local posible al componente que lo usa.
- [ ] **Componentes controlados**: Componentes reutilizables reciben estado y setters por props (controlados).
- [ ] **Formularios**: Formik o React Hook Form en formularios complejos; validación y errores visibles, no silenciosos.
- [ ] **Fechas**: date-fns para fechas; importar solo las funciones necesarias; usar API inmutable.

---

## 5. UI, ShadCN, Tailwind y accesibilidad (ui-shadcn-tailwind-and-accessibility)

- [ ] **ShadCN/UI**: Componentes base de UI desde ShadCN/UI.
- [ ] **Tailwind**: Layout y estilos con Tailwind; personalización alineada con identidad del proyecto.
- [ ] **Mobile-first**: Uso de breakpoints `sm`, `md`, `lg`, `xl` donde aplique.
- [ ] **Clases**: Clases legibles; expresiones repetidas extraídas a componente o helper.
- [ ] **Teclado**: Todos los elementos interactivos navegables por teclado.
- [ ] **aria-label**: Botones de icono y controles sin texto tienen `aria-label` (o equivalente accesible).
- [ ] **Contraste y semántica**: Contraste mínimo 4.5:1 y HTML semántico.
- [ ] **Estados loading/error**: Donde aplique, regiones `aria-live` para loading y error.
- [ ] **Tipografía**: Fuentes, tamaños y jerarquía de headings estandarizados; no variantes ad‑hoc por componente.

---

## Cómo ejecutar la validación

1. **Alcance**: Si el usuario indica archivos o una feature, limitar la revisión a esos archivos/carpetas; si no, revisar los archivos tocados en la tarea o en `src/` según convenga.
2. **Recorrer las 5 secciones** arriba y marcar cada ítem como cumplido o no.
3. **Reportar**:
   - Resumen: cuántos ítems por regla están OK y cuántos fallan.
   - Por cada incumplimiento: regla, ítem, archivo(s) y, si aplica, línea o fragmento de código.
   - Sugerencias concretas de cambio (refactors, movimientos de archivos, nombres, etc.).
4. **No inventar incumplimientos**: Si algo no aplica al código revisado (p. ej. no hay formularios ni fechas), indicar "N/A" para esos ítems en lugar de fallar.

Al terminar, dar un veredicto claro: **Cumple** / **Cumple con observaciones** / **No cumple**, y listar las acciones prioritarias para acercarse al cumplimiento total.
