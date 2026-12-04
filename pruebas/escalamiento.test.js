// Pruebas del Sprint 1 (Práctica 4): plazo de atención y escalamiento automático (RF-014).
// Se escribieron antes del código (TDD).
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { fecha } from '../src/dominio/reloj.js';
import { plazoAtencion, escalarVencidas } from '../src/dominio/escalamiento.js';
import { crearBaseInicial } from '../src/datos/semilla.js';

const T = (s) => fecha(s);
const incidencia = (prioridad, registro, estado = 'Asignado') => ({ folio: 'CF-PRUEBA', prioridad, estado, fecha: T(registro) });

test('CP-01 · PB-01: el plazo vence 4 h hábiles después del registro en prioridad Alta', () => {
  const inc = incidencia('Alta', '2026-10-23 09:14');
  const antes = plazoAtencion(inc, T('2026-10-23 10:00'));
  assert.equal(antes.aplica, true);
  assert.equal(antes.vence, T('2026-10-23 13:14'));
  assert.equal(antes.vencida, false);
  assert.equal(plazoAtencion(inc, T('2026-10-23 13:30')).vencida, true);
});

test('CP-02 · PB-01 (frontera): el fin de semana no cuenta y el vencimiento exacto ya es vencida', () => {
  // Viernes 08:50 + 40 h hábiles: quedan 15 h 10 min del viernes, se saltan sábado y domingo,
  // 24 h del lunes y 50 min del martes.
  const inc = incidencia('Baja', '2026-10-23 08:50');
  const p = plazoAtencion(inc, T('2026-10-26 12:00'));
  assert.equal(p.vence, T('2026-10-27 00:50'));
  assert.equal(p.vencida, false);
  assert.equal(plazoAtencion(inc, T('2026-10-27 00:50')).vencida, true);
});

test('CP-03 · PB-01 (negativa): resueltas, cerradas y duplicadas no tienen plazo vigente', () => {
  for (const estado of ['Resuelto', 'Cerrado', 'Duplicado']) {
    assert.equal(plazoAtencion(incidencia('Alta', '2026-10-20 09:00', estado), T('2026-10-23 10:00')).aplica, false, estado);
  }
});

// ---------- PB-02 · Escalamiento automático ----------

const DEMO = T('2026-10-23 09:38'); // arranque del reloj simulado de la demostración

test('CP-04 · PB-02: al arrancar la demo se escalan solo las incidencias con plazo vencido', () => {
  const base = crearBaseInicial();
  const escaladas = escalarVencidas(base, DEMO);
  assert.deepEqual(escaladas.sort(), ['CF-20261022-0034', 'CF-20261022-0036']);
  for (const folio of escaladas) {
    const i = base.incidencias[folio];
    assert.equal(i.prioridad, 'Alta');
    assert.equal(i.escalamiento.de, 'Media');
    assert.equal(i.escalamiento.fecha, DEMO);
  }
  assert.equal(base.incidencias['CF-20261023-0041'].escalamiento ?? null, null);
});

test('CP-05 · PB-02: Supervisión recibe aviso y la bitácora registra al Sistema', () => {
  const base = crearBaseInicial();
  const avisos = base.avisos.length;
  escalarVencidas(base, DEMO);
  const nuevos = base.avisos.slice(avisos);
  assert.ok(nuevos.some((a) => a.para === 'elena' && a.folio === 'CF-20261022-0034'));
  const fila = base.bitacora.at(-1);
  assert.equal(fila.quien, 'Sistema');
  assert.match(fila.accion, /RF-014/);
});

test('CP-06 · PB-02 (negativa): una incidencia se escala una sola vez', () => {
  const base = crearBaseInicial();
  escalarVencidas(base, DEMO);
  const avisos = base.avisos.length;
  assert.deepEqual(escalarVencidas(base, T('2026-10-23 11:00')), []);
  assert.equal(base.incidencias['CF-20261022-0034'].prioridad, 'Alta');
  assert.equal(base.avisos.length, avisos);
});

test('CP-07 · PB-02 (frontera): una Alta vencida se escala sin subir de Alta y conserva su vencimiento', () => {
  const base = crearBaseInicial();
  const folio = 'CF-20261023-0042'; // Alta registrada 09:14, vence 13:14
  assert.deepEqual(escalarVencidas(base, T('2026-10-23 13:13')).includes(folio), false);
  assert.ok(escalarVencidas(base, T('2026-10-23 13:14')).includes(folio));
  const i = base.incidencias[folio];
  assert.equal(i.prioridad, 'Alta');
  assert.deepEqual([i.escalamiento.de, i.escalamiento.a], ['Alta', 'Alta']);
  // El vencimiento se calcula con la prioridad anterior al escalamiento.
  const media = base.incidencias['CF-20261022-0034'];
  escalarVencidas(base, DEMO);
  assert.equal(plazoAtencion(media, DEMO).vence, T('2026-10-23 05:40'));
});
