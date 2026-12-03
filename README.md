# Equipo02_CAMPUSFIX_Practica3

Prototipo funcional de **CAMPUSFIX**, el sistema para reportar y dar seguimiento a incidencias de infraestructura (aulas, laboratorios, sanitarios, red y mobiliario) de la Universidad Metropolitana del Centro, Campus Centro. La universidad y todos los datos son ficticios.

Práctica 3 de Ingeniería de Software: proceso tradicional, diagrama de Gantt y prototipo asistido por IA. El prototipo se construye sobre el **SRS v1.0** y el **DAS/SDD v1.0** del caso. En la **Práctica 4** el mismo repositorio recibe el incremento del Sprint 1 ([abajo](#práctica-4--sprint-1)).

| | |
|---|---|
| Caso maestro | CAMPUSFIX |
| Equipo | Equipo02 |
| Integrante | Samuel de María Cabrera Flores |
| Versión | 1.0.0-rc.1 · 2 de diciembre de 2026 (Práctica 5) · 0.2.0 · 29 de noviembre de 2026 (Sprint 1, Práctica 4) · 0.1.0 · 19 de noviembre de 2026 (Práctica 3) |

> Es una **demostración parcial** de la fase de Elaboración. No es el sistema completo, no tiene servidor ni seguridad real y no está validado para uso en producción.

## Probar el prototipo
1. Descarga el repositorio (**Code → Download ZIP**) y extrae el ZIP.
2. Entra a la carpeta [`Descarga/`](Descarga) y da doble clic en **`Abrir CAMPUSFIX.bat`** (Windows). En otros sistemas abre `Descarga/CAMPUSFIX/CAMPUSFIX.html` con Chrome, Edge o Firefox.
3. Elige una de las [cuentas de demostración](#cuentas-de-demostración).

## Funcionalidades

Cinco pantallas con navegación real y permisos por rol:

1. **Acceso institucional** (PAN-01): valida el correo institucional y ofrece acceso rápido con cuentas de demostración.
2. **Listado por rol** (PAN-02/03): Mis incidencias (Reportante), Bandeja (Mesa de servicio), Mi tablero (Técnico) y Validaciones (Supervisor), con búsqueda y filtros.
3. **Reportar incidencia** (PAN-05/06/07): asistente de cuatro pasos con errores por campo, fotografía y confirmación con folio.
4. **Detalle con historial** (PAN-04/08/09/10): cronología, notas internas, bitácora y las acciones de cada rol.
5. **Indicadores** (PAN-11): estado, prioridad, ubicación, recurrentes, fallas críticas y exportación CSV.

Funcionalidades verificables:

- Folio único `CF-AAAAMMDD-XXXX` al enviar un reporte (RN-001).
- Validación del formulario por paso y de la foto (JPEG, PNG o WebP de hasta 5 MB).
- Prioridad calculada con una regla intercambiable (patrón Strategy). La matriz es **provisional** hasta que la Dirección apruebe la definitiva (PP-01).
- Máquina de estados de la Tabla 30 del DAS con permisos por rol.
- Detección y vinculación de duplicados que conservan su reportante (RN-003).
- Avisos y bitácora como observadores de los cambios de estado (patrón Observer).
- Cierre con foto o motivo obligatorio (RN-005) y validación del Supervisor.
- Reapertura dentro de 48 horas hábiles (RN-004, RN-009).
- Filtrado por texto, estado y prioridad; indicadores calculados y CSV.

Recorridos completos del DAS: **FLU-01** (reportar), **FLU-02** (validar, vincular duplicado y asignar) y **FLU-03** (diagnosticar, poner en espera, resolver y validar).

### Cuentas de demostración

| Persona | Rol | Para probar |
|---|---|---|
| Lucía Méndez | Reportante | FLU-01 y reapertura |
| Diego Ramírez | Reportante | Reporte duplicado (0048) |
| Ana Salas | Mesa de servicio | FLU-02 con CF-20261023-0042 |
| Javier Torres / María López | Técnico (Plomería) | FLU-03 |
| Elena Ruiz | Supervisor | Validar cierre y reasignar |
| Daniel Ortega | Dirección administrativa | Indicadores |

La demostración arranca el 23 oct 2026 a las 09:38 (reloj simulado). El botón **Reiniciar demo** restaura los datos iniciales.

## Tecnología

- React 19 y Vite 8, JavaScript (ES2022), CSS.
- Estado en memoria con persistencia en `localStorage`; sin backend.
- Pruebas de dominio con el ejecutor nativo de Node (`node --test`).

## Estructura

```text
Descarga/        Abrir CAMPUSFIX.bat + CAMPUSFIX/CAMPUSFIX.html (aplicación en un archivo) e instrucciones de descarga
scripts/         empaquetar.mjs (un solo HTML) y sistema.mjs (pruebas de sistema en Chrome sin ventana)
src/
  dominio/       Reglas de negocio por componente del DAS (COMP-01 a COMP-08)
  datos/         Datos ficticios iniciales tomados del prototipo de Figma
  estado/        Almacén con reloj simulado y rutas por hash
  componentes/   Encabezado, menú, tabla, mensajes, chips y utilidades de foto
  pantallas/     Acceso, Listado, Reportar, Detalle (con un panel por rol) e Indicadores
  estilos/       Hoja de estilos con la guía visual del DAS
pruebas/         Pruebas automatizadas: dominio (P3), escalamiento (P4), calidad, diseño y no funcionales (P5)
docs/
  trazabilidad.md  Componentes y pantallas del DAS → archivos, con pendientes
  ia/              Prompts, iteraciones y reflexión sobre el uso de IA
  capturas/        Diseño (D1–D5), prototipo (P01–P12) e iteración (I1)
  figuras/         Gantt, trazabilidad y despliegue actualizado (PNG y .drawio)
```

## Proceso y plan

El proyecto sigue **RUP adaptado con un ciclo de prototipado en Elaboración**. Este prototipo corresponde a la segunda iteración de Elaboración (hito LCA): es un piloto del frontend, no la fase de Construcción.

![Diagrama de Gantt del proyecto](docs/figuras/gantt.png)

El despliegue actual y el pendiente están en [`docs/figuras/despliegue-actualizado.png`](docs/figuras/despliegue-actualizado.png).

## Práctica 4 · Sprint 1

Sprint comprimido de una sesión (29 nov 2026) sobre el commit de partida `2029adc`, en la rama `sprint-1` ([PR #5](https://github.com/SamuelCFlores/Equipo02_CAMPUSFIX_Practica3/pull/5)).

- **Sprint Goal:** que una incidencia que excede su plazo de atención se vea como vencida y se escale sola, sin romper FLU-01 a FLU-03.
- **Incremento (RF-014):** plazo de atención por prioridad (Alta 4, Media 16, Baja 40 horas hábiles, **provisionales**), escalamiento automático una sola vez (la prioridad sube un nivel, aviso a Supervisión y al técnico, registro en bitácora), marca «Vencida» y filtro «Solo vencidas» en los listados del personal, y plazo o aviso de escalamiento en el detalle.
- **Cómo verlo:** entra como Elena Ruiz (Supervisor) → *Todas las incidencias*. Al arrancar la demo, CF-20261022-0034 y CF-20261022-0036 ya excedieron su plazo y aparecen escaladas.
- **Pruebas:** `npm test` ejecuta 22 pruebas (15 de la Práctica 3 como regresión y 7 nuevas en `pruebas/escalamiento.test.js`). Las salidas fechadas están en [`docs/sprint-1/salidas/`](docs/sprint-1/salidas).
- **Registro del Sprint** (Planning, puntos de control, revisión y retrospectiva): [`docs/sprint-1/registro.md`](docs/sprint-1/registro.md). Tablero: issues #1 a #4 con etiquetas `kanban:`.
- **Integración:** en el Sprint 1 no había CI; desde la Práctica 5 hay GitHub Actions (ver abajo).

## Práctica 5 · Calidad, pruebas y liberación

- **Línea base inicial:** etiqueta `p5-inicial` (732fcad). Rama de trabajo `p5-calidad`.
- **Defectos:** DEF-001 ([#6](https://github.com/SamuelCFlores/Equipo02_CAMPUSFIX_Practica3/issues/6), plazo de una incidencia reabierta) y DEF-002 ([#7](https://github.com/SamuelCFlores/Equipo02_CAMPUSFIX_Practica3/issues/7), bitácora modificable), corregidos con TDD.
- **Pruebas:** `npm test` (32 automatizadas) y `node scripts/sistema.mjs` (6 de sistema y usabilidad). Salidas en [`docs/p5/salidas/`](docs/p5/salidas) y capturas en [`docs/p5/evidencias/`](docs/p5/evidencias).
- **CI:** [`.github/workflows/ci.yml`](.github/workflows/ci.yml) con `npm ci`, `npm test` y `npm run build`.
- **Manual y notas:** [`MANUAL.md`](MANUAL.md) y [`NOTAS_DE_VERSION.md`](NOTAS_DE_VERSION.md). Versión evaluada: etiqueta `v1.0.0-rc.1`.

## Uso de inteligencia artificial

Se usaron dos herramientas, en este orden:

1. **Claude Design** (Claude Opus 5.5) para definir una identidad visual propia y cinco pantallas base a partir de las reglas de estilo del DAS. Prompt en [`docs/ia/01-prompt-diseno.md`](docs/ia/01-prompt-diseno.md); capturas D1 a D5.
2. **Claude Code** (Claude Opus 5.5) para implementar el prototipo funcional. Prompt en [`docs/ia/02-prompt-implementacion.md`](docs/ia/02-prompt-implementacion.md). Los commits llevan la línea `Co-Authored-By: Claude`.

Las iteraciones y correcciones están en [`docs/ia/03-iteraciones-y-reflexion.md`](docs/ia/03-iteraciones-y-reflexion.md): errores que encontraron las pruebas, la regla RN-010 que faltaba tras revisar el SRS y los ajustes después de comparar con Figma (capturas antes y después).

La IA generó código y textos; el integrante definió el alcance, eligió qué usar del SRS, del DAS y de Figma, y revisó los resultados. No se cargaron datos personales reales ni contraseñas en ninguna herramienta.

## Limitaciones

Ver [`docs/trazabilidad.md`](docs/trazabilidad.md). En resumen: sin servidor, base de datos, directorio institucional ni correo; las notificaciones son avisos dentro de la aplicación; la regla de prioridad y el calendario laboral son provisionales; falta la configuración de catálogos (RF-025). El escalamiento (RF-014) se agregó en el Sprint 1 con plazos provisionales.
