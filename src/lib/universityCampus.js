/**
 * Corrige la ciudad de los convenios que el portal sitúa en la sede de la
 * universidad y no en el campus donde se estudia (<id>.campus.json, por
 * relationId, comprobado a mano). El resto de datos del portal no se toca.
 * Aparte de lib/universities.js para que el registro lo importe sin ciclos.
 * @param {any} data  <id>.json
 * @param {Record<string, { city: string, lat: number, lng: number }> | null} [campus]
 */
export function applyCampus(data, campus) {
  if (!campus) return data;
  return { ...data, relations: data.relations.map((r) => (campus[r.relationId] ? { ...r, ...campus[r.relationId] } : r)) };
}
