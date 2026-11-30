// COMP-02 · Escalamiento de incidencias por tiempo vencido (RF-014). Sprint 1, Práctica 4.
// Plazos PROVISIONALES de atención por prioridad, en horas hábiles desde el registro, pendientes de
// aprobación de la Dirección (igual que la matriz de prioridad, PP-01).
import { plazoHabil } from './reloj.js';

export const PLAZO_ATENCION_HORAS = { Alta: 4, Media: 16, Baja: 40 };

/** Estados en los que ya no corre el plazo de atención: el técnico terminó o no hay atención propia. */
const SIN_PLAZO = ['Resuelto', 'Cerrado', 'Duplicado'];

/** Plazo de atención vigente: cuándo vence y si ya venció en `ahora`. */
export function plazoAtencion(inc, ahora) {
  if (SIN_PLAZO.includes(inc.estado)) return { aplica: false };
  const { vence, vencido, horasRestantes } = plazoHabil(inc.fecha, PLAZO_ATENCION_HORAS[inc.prioridad], ahora);
  return { aplica: true, vence, vencida: vencido, horasRestantes };
}
