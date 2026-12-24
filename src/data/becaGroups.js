// ─────────────────────────────────────────────────────────────────────────────
// Grupos de países e importes de la beca de movilidad (FUENTE ÚNICA para la
// calculadora /beca-erasmus y el dato «Te faltan ~X €/mes tras la beca» de
// la ficha y el comparador, ver getBecaGap en src/lib/scoring.js).
//
// Grupos y tarifas base del SEPIE (KA131), iguales en las dos convocatorias:
//  - 2026 (curso 2026-27): https://www.sepie.es/doc/convocatoria/2026/infofinanciacioneplus2026.pdf
//  - 2027 (curso 2027-28): https://www.sepie.es/doc/convocatoria/2027/info_financiacion_eplus27_v1.pdf
//    (versión 1, 16-12-2026, apartado 3.3.2)
// Única diferencia: Reino Unido y Suiza son países asociados desde 2027; en
// 2026 están en el mismo grupo 1, pero como países no asociados.
// Última verificación contra las fuentes: 24-12-2026.
// ─────────────────────────────────────────────────────────────────────────────

export const GROUP1 = [
  "Alemania", "Austria", "Bélgica", "Dinamarca", "Finlandia",
  "Francia", "Irlanda", "Islandia", "Italia", "Liechtenstein",
  "Luxemburgo", "Noruega", "Países Bajos", "Reino Unido", "Suecia", "Suiza",
];
export const GROUP2 = [
  "Chipre", "Chequia", "Eslovaquia", "Eslovenia", "España",
  "Estonia", "Grecia", "Letonia", "Malta", "Portugal",
];
export const GROUP3 = [
  "Bulgaria", "Croacia", "Hungría", "Lituania", "Macedonia del Norte",
  "Polonia", "Rumanía", "Serbia", "Turquía",
];

/** Mínimo mensual del SEPIE por grupo (cada universidad fija su importe dentro del rango). */
export const SEPIE_MIN_MONTHLY = { 1: 350, 2: 300, 3: 250 };

// Países que son del programa desde la convocatoria 2027 (curso 2027-28). En la
// de 2026 (curso 2026-27) figuran como no asociados: solo hay beca Erasmus+ si la
// universidad dedica a esas plazas parte de sus fondos (máximo, el 20 %).
export const JOINED_2027 = ["Reino Unido", "Suiza"];

// Nombre del país en la tabla del SEPIE cuando cities.js usa otro.
export const SEPIE_NAMES = { "República Checa": "Chequia" };

/**
 * Ayudas complementarias de las comunidades autónomas a la beca Erasmus+.
 * La calculadora las enseña según la universidad elegida en «Mi universidad»
 * (registry.js → region, ownership): si `onlyPublic` y la universidad es
 * privada, sale en gris, con el importe tachado y «No aplica».
 *
 * Junta de Andalucía: Orden de 26 de mayo de 2025, de la Consejería de
 * Universidad, Investigación e Innovación (BOJA núm. 103, de 2 de junio de
 * 2025), curso 2025/2026, solo para el estudiantado de las Universidades
 * Públicas de Andalucía. Aportación base (todo el alumnado Erasmus+) y
 * especial (becarios de carácter general del Ministerio, refugiados…), en
 * €/mes por grupo de países, hasta 9 meses. Última orden publicada para
 * universidades. OJO: sus grupos de países NO son los del SEPIE (p. ej.
 * Alemania, Francia o Italia están en su grupo 2).
 */
export const REGIONAL_AIDS = [
  {
    id: "junta-andalucia",
    region: "Andalucía",
    name: "Ayuda complementaria de la Junta de Andalucía",
    onlyPublic: true,
    notApplicable: "solo para universidades públicas andaluzas",
    course: "2025/2026",
    base: { 1: 263, 2: 203, 3: 105 },
    special: { 1: 210, 2: 152, 3: 79 },
    maxMonths: 9,
    // Clasificación propia de la orden (apartado Tercero), con los nombres de
    // país de src/data/cities.js.
    groups: {
      1: ["Dinamarca", "Finlandia", "Irlanda", "Islandia", "Liechtenstein", "Luxemburgo", "Noruega", "Suecia", "Reino Unido"],
      2: ["Alemania", "Austria", "Bélgica", "Chipre", "Eslovaquia", "Eslovenia", "Estonia", "Francia", "Grecia", "Italia", "Letonia", "Malta", "Países Bajos", "Portugal", "República Checa"],
      3: ["Bulgaria", "Croacia", "Hungría", "Lituania", "Polonia", "Macedonia del Norte", "Rumanía", "Serbia", "Turquía"],
    },
    source: "Orden de 26 de mayo de 2025 (BOJA núm. 103, 2/6/2025)",
    url: "https://www.juntadeandalucia.es/boja/2025/103/51",
  },
];
