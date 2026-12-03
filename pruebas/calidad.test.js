// Pruebas de la Práctica 5 (aseguramiento de la calidad). Cada prueba lleva el ID del catálogo del
// Documento 5. Se escribieron antes de la corrección correspondiente cuando aplica (TDD).
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { crearBaseInicial } from '../src/datos/semilla.js';
import { usuario } from '../src/dominio/accesos.js';
import { fecha } from '../src/dominio/reloj.js';
import * as inc from '../src/dominio/incidencias.js';
import { plazoAtencion, escalarVencidas } from '../src/dominio/escalamiento.js';

const U = (id) => usuario(id);
const T = (s) => fecha(s);
const REABIERTA = 'CF-20261021-0029'; // Cerrada el 22 oct 17:30, prioridad Baja

function reabrir(base) {
  inc.solicitarReapertura(base, U('lucia'), REABIERTA, 'La silla sigue rota', T('2026-10-23 10:00'));
  inc.aceptarReapertura(base, U('ana'), REABIERTA, T('2026-10-23 10:05'));
}

test('CP-21 · DEF-001: el plazo de una incidencia reabierta corre desde la reapertura', () => {
  const base = crearBaseInicial();
  reabrir(base);
  const p = plazoAtencion(base.incidencias[REABIERTA], T('2026-10-23 10:06'));
  assert.equal(p.vencida, false);
  assert.equal(p.vence, T('2026-10-27 02:05')); // viernes 10:05 + 40 h hábiles (sin sábado ni domingo)
});

test('CP-22 · DEF-001: reabrir no provoca un escalamiento inmediato', () => {
  const base = crearBaseInicial();
  reabrir(base);
  assert.equal(escalarVencidas(base, T('2026-10-23 10:06')).includes(REABIERTA), false);
});
