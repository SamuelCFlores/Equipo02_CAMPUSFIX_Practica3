# Notas de versión

## v1.0.0-rc.1 · 2 de diciembre de 2026 (Práctica 5)

Candidata de liberación académica. Dictamen: **no aprobado para v1.0.0-academica** en esta fecha; ver
el Documento 5 (sección 13). Pendientes: validación con un usuario que no implementó el prototipo y
revisión humana de los pull requests.

**Correcciones**
- DEF-001 (#6): el plazo de atención de una incidencia reabierta corre desde la reapertura y no desde el
  registro original; antes se escalaba al instante. TDD: 257b76f (Red), 7e58c92 (Green), a4d04b3 (Refactor).
- DEF-002 (#7): los registros de la bitácora de auditoría se congelan en el dominio (RNF-005). d69e772.
- El pie de página decía «Prototipo de la Práctica 3»; ahora muestra la versión.

**Calidad**
- Suite de 32 pruebas automatizadas (antes 22) y 6 pruebas de sistema en Chrome sin ventana (`scripts/sistema.mjs`).
- Integración continua con GitHub Actions (`.github/workflows/ci.yml`).
- Manual de ejecución (`MANUAL.md`) y evidencias en `docs/p5/`.

**Limitaciones conocidas:** ver `MANUAL.md`, sección 6.

## v0.2.0 · 29 de noviembre de 2026 (Práctica 4, Sprint 1)
- RF-014: plazo de atención por prioridad y escalamiento automático (rama `sprint-1`, PR #5).

## v0.1.0 · 19 de noviembre de 2026 (Práctica 3)
- Prototipo con cinco pantallas, FLU-01 a FLU-03 y 15 pruebas de dominio.
