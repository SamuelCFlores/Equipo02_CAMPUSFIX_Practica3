# Sprint 1 · Registro de eventos (Práctica 4)

Registro real, escrito durante el Sprint. Horas locales de Puebla (UTC−6) del domingo 29 de noviembre de 2026.

**Sprint comprimido.** La guía propone un Sprint de cinco días; este se ejecutó en una sola sesión de trabajo
(timebox de 3 horas, 20:55 a 23:55) porque la práctica vence hoy. Los «Daily» son puntos de control de 5 minutos
dentro de la sesión, no reuniones de días distintos. No se reporta nada que no haya ocurrido.

**Equipo.** Samuel de María Cabrera Flores ejerce Product Owner, Scrum Master y Developer (trabajo individual,
igual que en la Práctica 3). Claude Code (IA) apoya como conductor en la programación por parejas; Samuel es el
navegante y el revisor humano. No hay otros integrantes.

**Commit de partida:** `2029adc` (rama `main`, cierre de la Práctica 3). **Rama del Sprint:** `sprint-1`.

## Sprint Planning · 20:55–20:57

- **Por qué es valioso:** la trazabilidad de la Práctica 3 deja el RF-014 (escalamiento) como pendiente. Sin él,
  una incidencia puede quedar sin atención en la bandeja sin que nadie lo note.
- **Sprint Goal:** «Que una incidencia que excede su plazo de atención se vea como vencida y se escale sola,
  sin romper los flujos FLU-01 a FLU-03».
- **Elementos seleccionados:** PB-01 (#1, 3 pts), PB-02 (#2, 5 pts), PB-03 (#3, 3 pts), PB-04 (#4, 2 pts) = 13 puntos.
- **Capacidad:** 3 horas de una persona con apoyo de IA. Plan de tareas: 3.25 h estimadas; se acepta el riesgo
  y PB-04 es lo primero que se recorta (queda como pendiente si no cabe).
- **Supuesto del PO:** plazos provisionales de atención por prioridad (Alta 4, Media 16, Baja 40 horas hábiles,
  contadas desde el registro con el calendario provisional del prototipo). Pendientes de aprobación de la
  Dirección, igual que la matriz de prioridad (PP-01).

| Tarea | Elemento | Estimación (h) |
|---|---|---|
| T1 Plazos provisionales y criterios | PB-01 | 0.25 |
| T2 TDD `plazoAtencion` | PB-01 | 0.50 |
| T3 TDD `escalarVencidas`, aviso y bitácora | PB-02 | 0.75 |
| T4 Integrar el escalamiento en el almacén | PB-02 | 0.25 |
| T5 Marca «Vencida» y filtro en el listado | PB-03 | 0.50 |
| T6 Plazo y escalamiento en el detalle | PB-03 | 0.25 |
| T7 Regresión (pruebas y build) | PB-04 | 0.25 |
| T8 Revisión de código por Samuel y ajustes | PB-04 | 0.25 |
| T9 README y trazabilidad | PB-04 | 0.25 |
| **Total** | | **3.25** |

## Daily (puntos de control)

| Hora | Hecho desde el anterior | Siguiente | Impedimentos | Trabajo restante (h) |
|---|---|---|---|---|
| 20:57 | Planning; issues #1 a #4 creados. | T1 y T2 (TDD). | El tablero de GitHub Projects necesita el permiso `project` en `gh`; Samuel lo autoriza. | 3.25 |
| 21:10 | T2 (TDD Red 20:57, Green 20:57, Refactor 20:58), T3 (20:59), T4 a T6 (21:00), T7 y T9 (21:02). PR #5 abierto. Tablero con etiquetas `kanban:` en los issues. | T8: revisión de Samuel en el PR y su cambio como conductor. | Sigue sin el permiso `project`; se decide usar etiquetas como tablero. T8 espera al único revisor humano (bloqueo visible en el issue #4). | 0.25 |
