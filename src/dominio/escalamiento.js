// COMP-02 · Escalamiento de incidencias por tiempo vencido (RF-014). Sprint 1, Práctica 4.
// Plazos PROVISIONALES de atención por prioridad, en horas hábiles desde el registro, pendientes de
// aprobación de la Dirección (igual que la matriz de prioridad, PP-01).
import { horasHabilesEntre, sumarHorasHabiles } from './reloj.js';

export const PLAZO_ATENCION_HORAS = { Alta: 4, Media: 16, Baja: 40 };

export function plazoAtencion(inc, ahora) {
  if (['Resuelto', 'Cerrado', 'Duplicado'].includes(inc.estado)) return { aplica: false };
  const horas = PLAZO_ATENCION_HORAS[inc.prioridad];
  const vence = sumarHorasHabiles(inc.fecha, horas).toISOString();
  const usadas = horasHabilesEntre(inc.fecha, ahora);
  return { aplica: true, vence, vencida: usadas >= horas, horasRestantes: Math.max(0, horas - usadas) };
}
