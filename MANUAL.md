# Manual de ejecución · CAMPUSFIX v1.0.0-rc.1

Prototipo frontend académico (Equipo02, Ingeniería de Software, FCC BUAP). Sin servidor, base de datos,
directorio institucional ni correo. Todos los datos son ficticios.

## 1. Requisitos

| Elemento | Versión verificada | Nota |
|---|---|---|
| Node.js | 24.16.0 (local) y 22 (GitHub Actions) | Se requiere Node 20.19 o superior por Vite 8. |
| npm | 11.13.0 | Incluido con Node. |
| Navegador | Google Chrome (escritorio) | Las pruebas de sistema usan Chrome sin ventana en `C:\Program Files\Google\Chrome\Application\chrome.exe`. |
| Git | cualquiera reciente | Para clonar y cambiar de versión. |

## 2. Instalación desde una copia limpia

```bash
git clone https://github.com/SamuelCFlores/Equipo02_CAMPUSFIX_Practica3.git
cd Equipo02_CAMPUSFIX_Practica3
git checkout v1.0.0-rc.1
npm ci
```

## 3. Ejecución

```bash
npm run dev          # servidor de desarrollo en http://localhost:5173/
npm run build        # compilación en dist/
npm run preview      # sirve dist/ en http://localhost:4173/
```

Sin instalar nada: abrir `Descarga/Abrir CAMPUSFIX.bat` (Windows) o `Descarga/CAMPUSFIX/CAMPUSFIX.html` con Chrome o Edge.

## 4. Pruebas

```bash
npm test                                        # 32 pruebas automatizadas de dominio (node --test)
node scripts/sistema.mjs http://localhost:5173/ # 6 pruebas de sistema y usabilidad en Chrome sin ventana
```

`scripts/sistema.mjs` necesita el servidor de desarrollo en marcha y Chrome instalado en la ruta indicada.
Escribe `docs/p5/evidencias/sistema-final.json` y una captura por caso. El CI (`.github/workflows/ci.yml`)
ejecuta `npm ci`, `npm test` y `npm run build` en cada push a `main`, `sprint-1` y `p5-calidad`.

## 5. Datos ficticios de ejemplo

| Cuenta | Rol | Para probar |
|---|---|---|
| lucia.mendez@umc.edu.mx | Reportante | Reportar (FLU-01) y solicitar reapertura de CF-20261021-0029 |
| ana.salas@umc.edu.mx | Mesa de servicio | Validar, vincular 0048 y asignar CF-20261023-0042 (FLU-02) |
| javier.torres@umc.edu.mx | Técnico | Diagnosticar, poner en espera y resolver (FLU-03) |
| elena.ruiz@umc.edu.mx | Supervisor | Validar cierre; filtro «Solo vencidas» (RF-014) |
| daniel.ortega@umc.edu.mx | Dirección | Indicadores y CSV |

Cualquier contraseña no vacía es aceptada (no hay autenticación real). La demostración arranca el 23 oct 2026
a las 09:38 con un reloj simulado; **Reiniciar demo** restaura los datos.

## 6. Limitaciones

- Sin backend: el estado vive en `localStorage`; la inmutabilidad de la bitácora es solo del dominio (DEF-002).
- Plazos de atención (RF-014) y matriz de prioridad (RF-010) provisionales, sin aprobación de la Dirección.
- Calendario hábil provisional de lunes a viernes, 24 h por día; sin días festivos.
- Sin pruebas con usuarios reales ni auditoría formal de accesibilidad (WCAG 2.1 AA).
- RF-025 (catálogos) pendiente; RF-001 y RF-020 simulados.
- Liberación exclusivamente académica: no es certificación ISO ni autorización de producción.
