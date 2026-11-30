// Pruebas del Sprint 1 (Práctica 4): plazo de atención y escalamiento automático (RF-014).
// Se escribieron antes del código (TDD).
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { fecha } from '../src/dominio/reloj.js';
import { plazoAtencion } from '../src/dominio/escalamiento.js';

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
