// ─────────────────────────────────────────────────────────────────────────────
// SICUE: intercambio entre universidades españolas. Una sola fuente para la
// ficha, el filtro «España (SICUE)» de la home y /tipos-de-intercambio.
//
// - Plazo nacional del curso 2027-28: convocatoria de Crue (30/11/2026). Cada
//   universidad puede ampliarlo en su convocatoria, nunca acortarlo.
// - Beca Luisa de Medrano: bases en la Orden CNU/880/2026 (BOE-A-2026-18012).
//   Su artículo 4 pide estar matriculado en «universidades españolas», sin
//   distinguir entre públicas y privadas. La convocatoria del curso 2026-27 es
//   la de 13/11/2026 (BOE-B-2026-37866): 900 €/mes. La del curso 2027-28 NO ha
//   salido: no se promete.
// Consultado el 24/12/2026. Al pasar el plazo, `npm run caducidades` lo avisa.
// ─────────────────────────────────────────────────────────────────────────────

export const SICUE = {
  course: "2027-28",
  window: "del 29 de enero al 12 de febrero de 2027",
  url: "https://www.crue.org/sicue",
  callUrl: "https://www.crue.org/wp-content/uploads/2026/11/00.-Convocatoria_SICUE_2027-2028-1.pdf",
  medranoUrl: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-18012",
  medranoCallUrl: "https://www.ciencia.gob.es/Convocatorias/2026/MDR26.html",
};
