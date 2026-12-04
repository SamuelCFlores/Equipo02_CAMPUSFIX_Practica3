// COMP-02 · Escalamiento de incidencias por tiempo vencido (RF-014). Sprint 1, Práctica 4.
// Plazos PROVISIONALES de atención por prioridad, en horas hábiles desde el registro, pendientes de
// aprobación de la Dirección (igual que la matriz de prioridad, PP-01).
import { plazoHabil, fechaLarga } from './reloj.js';
import { emitir } from './nucleo.js';

export const PLAZO_ATENCION_HORAS = { Alta: 4, Media: 16, Baja: 40 };

/** Prioridad que resulta al escalar: sube un nivel; Alta se queda en Alta. */
export const PRIORIDAD_ESCALADA = { Baja: 'Media', Media: 'Alta', Alta: 'Alta' };

/** Estados en los que ya no corre el plazo de atención: el técnico terminó o no hay atención propia. */
const SIN_PLAZO = ['Resuelto', 'Cerrado', 'Duplicado'];

/**
 * Momento desde el que corre el plazo de atención: la última reapertura, si la hubo; si no, el
 * registro. Así una incidencia reabierta recibe un plazo nuevo (DEF-001, Práctica 5).
 */
export function inicioDelPlazo(inc) {
  const reaperturas = (inc.historial ?? []).filter((h) => h.estado === 'Reabierto');
  return reaperturas.length ? reaperturas[reaperturas.length - 1].fecha : inc.fecha;
}

/**
 * Plazo de atención vigente: cuándo vence y si ya venció en `ahora`. Después de un escalamiento se
 * sigue midiendo con la prioridad original, para que el vencimiento mostrado no cambie.
 */
export function plazoAtencion(inc, ahora) {
  if (SIN_PLAZO.includes(inc.estado)) return { aplica: false };
  const prioridad = inc.escalamiento?.de ?? inc.prioridad;
  const horas = PLAZO_ATENCION_HORAS[prioridad];
  const { vence, vencido, horasRestantes } = plazoHabil(inicioDelPlazo(inc), horas, ahora);
  return { aplica: true, horas, vence, vencida: vencido, horasRestantes };
}

/**
 * Escala una sola vez cada incidencia cuyo plazo venció: sube su prioridad, lo deja registrado en la
 * incidencia y avisa a los observadores (Supervisión y Bitácora). Devuelve los folios escalados.
 */
export function escalarVencidas(base, ahora) {
  const escaladas = [];
  for (const inc of Object.values(base.incidencias)) {
    if (inc.escalamiento) continue;
    const plazo = plazoAtencion(inc, ahora);
    if (!plazo.aplica || !plazo.vencida) continue;
    const de = inc.prioridad;
    const a = PRIORIDAD_ESCALADA[de];
    inc.escalamiento = { fecha: ahora, vencio: plazo.vence, de, a };
    inc.prioridad = a;
    escaladas.push(inc.folio);
    emitir(base, {
      tipo: 'escalamiento',
      folio: inc.folio,
      usuario: null,
      fecha: ahora,
      detalle: `Plazo de ${plazo.horas} h hábiles vencido el ${fechaLarga(plazo.vence)}; prioridad ${de} → ${a}.`,
    });
  }
  return escaladas;
}
