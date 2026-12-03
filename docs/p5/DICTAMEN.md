# Dictamen de liberación académica · CAMPUSFIX

| Campo | Valor |
|---|---|
| Proyecto | CAMPUSFIX · Equipo02 |
| Versión evaluada | v1.0.0-rc.1 · commit 7f500b0 · 2 de diciembre de 2026 |
| Dictamen | **NO APROBADO** para v1.0.0-academica en esta fecha. Se libera la candidata v1.0.0-rc.1. |

## Criterios

| Criterio | Resultado | Cumple |
|---|---|---|
| Funciones críticas con pruebas obligatorias aprobadas | Automatizadas aprobadas; aceptación CA-01 a CA-03 no ejecutada | No |
| Defectos críticos abiertos | Ninguno | Sí |
| Defectos altos que impidan el uso | Ninguno (DEF-001 corregido y cerrado) | Sí |
| Tasa de aprobación ≥ 90 % | 100 % (38 de 38 ejecuciones con resultado, corte final) | Sí |
| Casos críticos 100 % ejecutados | 15 de 18 (83.3 %; CA-01 a CA-03 sin ejecutar) | No |
| Suite automatizada satisfactoria | 32 de 32 (node --test), 6 de 6 (sistema, Chrome y Edge), CI en verde | Sí |
| Documentación consistente | README, MANUAL y notas en 1.0.0-rc.1 | Sí |
| Repositorio reproducible | Etiqueta v1.0.0-rc.1; verificado desde una copia limpia | Sí |

## Justificación

Los escenarios de aceptación con un usuario que no implementó el flujo, definidos como críticos antes de ejecutar,
no se han realizado, y el código no tiene revisión humana (PR #9). No se ocultan estos pendientes.

## Para aprobar (EV-01)

1. Samuel ejecuta CA-01 a CA-03 (Documento 5, sección 6.2) y registra resultado y observaciones.
2. Samuel revisa el PR #9 (y el PR #5) con la lista de la RTF (sección 5.2) y lo fusiona a `main`.
3. Se repiten `npm test` y `node scripts/sistema.mjs`, se etiqueta `v1.0.0-academica` y se actualiza este dictamen.

Responsables: Samuel de María Cabrera Flores (responsable de calidad); Claude Code (apoyo de IA).
Aceptación interna: pendiente de revisión. La revisión docente no se presume.
Liberación exclusivamente académica: no es certificación ISO, autorización de producción ni garantía de seguridad real.
