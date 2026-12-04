// Práctica 5 · pruebas no funcionales del dominio (desempeño y seguridad). La usabilidad se prueba en
// el navegador con scripts/sistema.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';

import { crearBaseInicial } from '../src/datos/semilla.js';
import { USUARIOS, usuario, puede } from '../src/dominio/accesos.js';
import { fecha } from '../src/dominio/reloj.js';
import * as inc from '../src/dominio/incidencias.js';
import { tablero } from '../src/dominio/asignacion.js';
import { escalarVencidas } from '../src/dominio/escalamiento.js';
import { ErrorPermiso } from '../src/dominio/nucleo.js';

const T = (s) => fecha(s);

test('CP-17 · RNF-001 desempeño: consulta de folios y tablero en ≤ 2.0 s (5 mediciones)', () => {
  const tiempos = [];
  for (let i = 0; i < 5; i++) {
    const base = crearBaseInicial();
    const t0 = performance.now();
    escalarVencidas(base, T('2026-10-23 09:38'));
    for (const u of USUARIOS) inc.propias(base, u);
    tablero(base, 'javier');
    tiempos.push(performance.now() - t0);
  }
  console.log('RNF-001 tiempos (ms):', tiempos.map((t) => t.toFixed(3)).join(', '));
  assert.ok(Math.max(...tiempos) <= 2000);
});

test('CP-18 · RF-002 seguridad: cada acción protegida se bloquea para los roles sin permiso', () => {
  const base = crearBaseInicial();
  const ahora = T('2026-10-23 09:40');
  const f = 'CF-20261023-0042';
  const intentos = [
    () => inc.iniciarRevision(base, usuario('lucia'), f, ahora),
    () => inc.iniciarRevision(base, usuario('javier'), f, ahora),
    () => inc.agregarNota(base, usuario('lucia'), f, 'Nota no permitida', ahora),
    () => inc.agregarNota(base, usuario('daniel'), f, 'Nota no permitida', ahora),
    () => inc.aceptarReapertura(base, usuario('lucia'), 'CF-20261021-0029', ahora),
    () => inc.diagnosticar(base, usuario('ana'), f, {}, ahora),
  ];
  let bloqueados = 0;
  for (const intento of intentos) {
    try { intento(); } catch (e) { if (e instanceof ErrorPermiso) bloqueados++; }
  }
  console.log(`RF-002 intentos no autorizados bloqueados: ${bloqueados} de ${intentos.length}`);
  assert.equal(bloqueados, intentos.length);
  assert.equal(puede(null, 'reportar'), false);
});

test('CP-19 · RNF-004 seguridad: el reportante no recibe el 100 % de las notas internas', () => {
  const base = crearBaseInicial();
  const f = 'CF-20261023-0042';
  inc.agregarNota(base, usuario('ana'), f, 'Nota interna 1', T('2026-10-23 09:41'));
  inc.agregarNota(base, usuario('elena'), f, 'Nota interna 2', T('2026-10-23 09:42'));
  const vista = inc.vistaPara(usuario('lucia'), base.incidencias[f]);
  assert.equal(vista.notas.length, 0);
  assert.equal(JSON.stringify(vista).includes('Nota interna'), false);
});

test('CP-20 · RNF-005 seguridad: la bitácora de auditoría no se puede modificar', () => {
  const base = crearBaseInicial();
  escalarVencidas(base, T('2026-10-23 09:38'));
  const registro = base.bitacora[0];
  assert.ok(registro, 'hay registros en la bitácora');
  const original = registro.accion;
  try { registro.accion = 'alterado'; } catch { /* un objeto congelado lanza en modo estricto */ }
  try { base.bitacora.pop(); } catch { /* un arreglo congelado lanza */ }
  assert.equal(registro.accion, original, 'el registro no debe cambiar');
});
