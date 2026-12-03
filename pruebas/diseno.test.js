// Práctica 5 · casos diseñados con técnicas sistemáticas (Documento 5, fase 6).
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { crearBaseInicial } from '../src/datos/semilla.js';
import { fecha } from '../src/dominio/reloj.js';
import { validarPaso } from '../src/dominio/incidencias.js';
import { MatrizImpactoUrgencia } from '../src/dominio/reglaPrioridad.js';
import { plazoAtencion, escalarVencidas } from '../src/dominio/escalamiento.js';

const T = (s) => fecha(s);
const paso2 = (descripcion) => validarPaso(2, { titulo: 'Fuga', categoriaSugerida: 'Plomería', descripcion });

test('CP-08 · RF-003 partición y frontera: descripción de 14, 15 y 16 caracteres; vacía y solo espacios', () => {
  assert.ok(paso2('').descripcion, 'vacía: clase inválida');
  assert.ok(paso2('               ').descripcion, 'solo espacios: clase inválida');
  assert.ok(paso2('a'.repeat(14)).descripcion, '14: inválida (límite − 1)');
  assert.equal(paso2('a'.repeat(15)).descripcion, undefined, '15: válida (límite)');
  assert.equal(paso2('a'.repeat(16)).descripcion, undefined, '16: válida (límite + 1)');
  assert.ok(paso2('   ' + 'a'.repeat(14) + '   ').descripcion, 'los espacios no cuentan');
});

test('CP-09 · RF-010 tabla de decisión: impacto + urgencia (9 reglas y entradas fuera de rango)', () => {
  const r = new MatrizImpactoUrgencia();
  const esperado = { 2: 'Baja', 3: 'Baja', 4: 'Media', 5: 'Alta', 6: 'Alta' };
  for (const i of [1, 2, 3]) for (const u of [1, 2, 3]) assert.equal(r.calcular({ impacto: i, urgencia: u }).prioridad, esperado[i + u], `${i}+${u}`);
  assert.throws(() => r.calcular({ impacto: 0, urgencia: 2 }));
  assert.throws(() => r.calcular({ impacto: 2, urgencia: 4 }));
});

test('CP-10 · RF-014 frontera del plazo Alta (4 h hábiles): 3 h 59 min, 4 h y 4 h 01 min', () => {
  const inc = { estado: 'En revisión', prioridad: 'Alta', fecha: T('2026-10-23 09:00'), historial: [] };
  assert.equal(plazoAtencion(inc, T('2026-10-23 12:59')).vencida, false);
  assert.equal(plazoAtencion(inc, T('2026-10-23 13:00')).vencida, true);
  assert.equal(plazoAtencion(inc, T('2026-10-23 13:01')).vencida, true);
});

test('CP-11 · caja blanca de escalarVencidas: los cuatro caminos independientes (V(G) = 4)', () => {
  const base = crearBaseInicial();
  const ahora = T('2026-10-23 09:38');
  // Camino 1: ya escalada → continue. Camino 2: sin plazo (Cerrado) → continue.
  // Camino 3: con plazo no vencido → continue. Camino 4: vencida → se escala.
  const lista = Object.values(base.incidencias);
  const cerrada = lista.find((i) => i.estado === 'Cerrado');
  assert.ok(cerrada, 'existe un caso del camino 2');
  const escaladas = escalarVencidas(base, ahora);
  assert.ok(escaladas.length > 0, 'camino 4 recorrido');
  assert.equal(escaladas.includes(cerrada.folio), false);
  const vigente = lista.find((i) => !escaladas.includes(i.folio) && plazoAtencion(i, ahora).aplica);
  assert.ok(vigente, 'camino 3 recorrido');
  assert.deepEqual(escalarVencidas(base, ahora), [], 'camino 1: la segunda pasada no vuelve a escalar');
});
