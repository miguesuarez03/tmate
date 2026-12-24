// ─────────────────────────────────────────────────────────────────────────────
// TMATE — Core utilities library
// Todas las operaciones sobre ciudades viven aquí.
// Añadir features nuevas = añadir funciones aquí, no tocar páginas.
//
// Datos: el navegador NO descarga src/data/cities.js ni insights.js. Trabaja
// con el índice ligero que genera scripts/city-data.mjs en el build
// (CITY_INDEX: lo justo para tarjetas, buscador, rankings, mapa, City Match y
// Comparar) y pide la ficha completa de una ciudad con loadCityDetail(slug)
// solo cuando hace falta (página de la ciudad, desglose del coste en Beca…).
// ─────────────────────────────────────────────────────────────────────────────

import { CITY_INDEX } from '../data/generated/cityIndex';
import { SCORE_CATEGORIES } from '../data/scoreCategories';
import { CITY_EXPERIENCES, FOUNDER_EXPERIENCE, EXPERIENCE_TOPICS } from '../data/cityExperiences';
import { RANKING_CRITERIA, RANKING_TOP } from '../data/rankings';
import { MAP_COUNTRIES } from '../data/mapCountries';
import { DEUTSCHLAND_TICKET, SEMESTER_TICKET_CITIES } from '../data/transportPasses';
import { CITY_REVIEWS } from '../data/cityReviews';
import { COASTAL_CITIES } from '../data/coastalCities';
import { CITY_SIZE_LIMITS, costSourceLabel } from './cityMetrics';
import { SUBSCORES, EXTRA_SCORES } from './scoring';
import { DEFAULT_OG_IMAGE, getCityOgImage } from './seo';

/** @typedef {import('../types').City} City */
/** @typedef {import('../types').CityIndexEntry} CityIndexEntry */
/** @typedef {import('../types').CityDetail} CityDetail */
/** @typedef {import('../types').CityFilters} CityFilters */
/** @typedef {import('../types').CitySortKey} CitySortKey */
/** @typedef {import('../types').CityInsights} CityInsights */

// Alias interno: el resto del módulo trabaja con las entradas del índice.
const CITIES = CITY_INDEX;
const BY_SLUG = new Map(CITY_INDEX.map((c) => [c.slug, c]));

// ─── LOOKUP ───────────────────────────────────────────────────────────────────

/** Todas las ciudades (entradas del índice ligero), en el orden de cities.js. */
export function getAllCities() {
  return CITY_INDEX;
}

/** Devuelve una ciudad (entrada del índice) por slug. Lanza si no existe y throwIfMissing=true. */
export function getCityBySlug(slug, throwIfMissing = false) {
  const city = BY_SLUG.get(slug);
  if (!city && throwIfMissing) throw new Error(`City not found: "${slug}"`);
  return city ?? null;
}

// ─── FICHA COMPLETA (bajo demanda) ───────────────────────────────────────────
// Un chunk por ciudad (src/data/generated/cities/<slug>.js): datos completos
// de cities.js + sus insights. Se guardan en memoria una vez cargados, así que
// el prerender, la hidratación (main.jsx los pide antes de hidratar) y las
// visitas repetidas los leen de forma síncrona con getLoadedCityDetail.

/** @type {Map<string, { promise: Promise<CityDetail>, value?: CityDetail, error?: unknown }>} */
const detailCache = new Map();

/**
 * Carga la ficha completa de una ciudad. Devuelve null si el slug no existe.
 * @param {string} slug
 * @returns {Promise<CityDetail | null>}
 */
export function loadCityDetail(slug) {
  if (!BY_SLUG.has(slug)) return Promise.resolve(null);
  let entry = detailCache.get(slug);
  if (!entry || entry.error) {
    entry = {};
    entry.promise = import(`../data/generated/cities/${slug}.js`).then(
      (mod) => (entry.value = mod.default),
      (err) => { entry.error = err; throw err; }
    );
    detailCache.set(slug, entry);
  }
  return entry.promise;
}

/** Ficha completa ya cargada, o null si aún no se ha pedido / no ha llegado. */
export function getLoadedCityDetail(slug) {
  return detailCache.get(slug)?.value ?? null;
}

/** Error de la última carga fallida de esa ficha (p. ej. sin conexión), o null. */
export function getCityDetailError(slug) {
  return detailCache.get(slug)?.error ?? null;
}

/**
 * Devuelve true si la ciudad es elegible para Erasmus+ (no es un intercambio
 * bilateral). Incluye los que entran en el curso 2027-28 (Reino Unido y Suiza).
 * Es del país, no de tu plaza: el convenio de una universidad con una ciudad
 * Erasmus+ puede ser bilateral (ver bilateralOnly en hooks/useUniversity.jsx).
 */
export function isErasmusEligible(city) {
  return city.programType === 'erasmus';
}

/**
 * Destino SICUE: intercambio entre universidades españolas. No es Erasmus+ (sin
 * esa beca) y va aparte: sin universidad elegida solo sale con el filtro
 * «España (SICUE)»; con «Mi universidad», si tiene convenio allí, es un destino
 * más (ver isIncluded en hooks/useUniversity.jsx).
 */
export function isSicue(city) {
  return city?.programType === 'sicue';
}

const SICUE_SLUGS = new Set(CITIES.filter(isSicue).map((c) => c.slug));

/** ¿Es un destino SICUE? Por slug, para los filtros. */
export function isSicueSlug(slug) {
  return SICUE_SLUGS.has(slug);
}

/** Destinos fuera de España: los que se cuentan y se listan sin universidad elegida. */
export function getAbroadCities() {
  return CITIES.filter((c) => !isSicue(c));
}

/**
 * Ciudades que City Match puede sugerir: todas menos las marcadas con
 * `matchExcluded` (Exteriores desaconseja viajar). Estas siguen visibles en el
 * listado, la ficha, el mapa y el comparador.
 */
export function getMatchCities() {
  return CITIES.filter((c) => !c.matchExcluded);
}

/**
 * Destino que entra en Erasmus+ en un curso concreto. Devuelve null si la
 * ciudad ya era del programa, o { from, label }:
 *  - Reino Unido: «Erasmus+ desde 2027-28».
 *  - Suiza (erasmusUntil): «Erasmus+ en 2027-28». Su Parlamento solo ha aprobado
 *    la financiación de 2027, así que no se prometen más cursos.
 * @param {{ erasmusFrom?: string, erasmusUntil?: string }} city
 */
export function getErasmusTransition(city) {
  if (!city?.erasmusFrom) return null;
  const from = city.erasmusFrom;
  return { from, label: `Erasmus+ ${city.erasmusUntil === from ? 'en' : 'desde'} ${from}` };
}

/**
 * Línea de cercanía de una ficha pequeña junto a una ciudad grande
 * («A 28 km de Milán»). Devuelve null si la ficha no la tiene, o
 * { text, href }: href enlaza a la ficha de la ciudad grande solo si existe.
 * @param {{ near?: { text: string, slug?: string } }} city
 */
export function getNearLine(city) {
  if (!city?.near?.text) return null;
  const target = city.near.slug ? getCityBySlug(city.near.slug) : null;
  return { text: city.near.text, href: target ? `/city/${target.slug}` : null };
}

/**
 * Etiqueta corta del programa para tablas y tarjetas: «Erasmus+»,
 * «Erasmus+ desde 2027-28», «SICUE» o «Bilateral».
 */
export function getProgramLabel(city) {
  if (isErasmusEligible(city)) return getErasmusTransition(city)?.label ?? 'Erasmus+';
  return isSicue(city) ? 'SICUE' : 'Bilateral';
}

// ─── PAÍSES (mapa, beca) ──────────────────────────────────────────────────────

/**
 * El Estado al que pertenece un país de cities.js: «Escocia (Reino Unido)» →
 * «Reino Unido». Es el que cuenta para la beca y el que agrupa el mapa.
 * @param {string} country
 */
export function getStateCountry(country) {
  return country?.match(/\(([^)]+)\)$/)?.[1] ?? country;
}

/**
 * País con el que la ciudad sale en el mapa: el territorio si tiene encuadre
 * propio en MAP_COUNTRIES (Curazao, en el Caribe, lejos de Países Bajos) y, si
 * no, el Estado (Escocia va dentro de Reino Unido).
 * @param {string} country
 */
export function getMapCountry(country) {
  const territory = country?.replace(/ \([^)]+\)$/, "");
  return territory && territory !== country && MAP_COUNTRIES[territory] ? territory : getStateCountry(country);
}

/**
 * Países con destinos para el mapa de la portada: nombre, bandera (la más
 * repetida entre sus ciudades, así Reino Unido lleva la británica aunque tenga
 * ciudades escocesas), número de ciudades y su posición en MAP_COUNTRIES
 * (null si falta: tests/flags.test.mjs lo detecta). Por orden alfabético.
 */
export function getMapCountries() {
  const byCountry = new Map();
  for (const city of CITY_INDEX) {
    const name = getMapCountry(city.country);
    if (!byCountry.has(name)) byCountry.set(name, []);
    byCountry.get(name).push(city);
  }
  return [...byCountry.entries()]
    .map(([name, cities]) => {
      const flags = new Map();
      for (const c of cities) flags.set(c.emoji, (flags.get(c.emoji) || 0) + 1);
      const flag = [...flags.entries()].sort((a, b) => b[1] - a[1])[0][0];
      const pos = MAP_COUNTRIES[name] || null;
      return { name, short: pos?.short || name, flag, count: cities.length, position: pos };
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));
}

// ─── TAMAÑO DE CIUDAD ─────────────────────────────────────────────────────────

/** Umbrales de población oficial (CITY_POPULATION) para cada tamaño. */
export { CITY_SIZE_LIMITS };

/**
 * Tamaño de la ciudad según su población oficial: 0 pequeña (<300.000 hab.),
 * 1 mediana (300.000 – 1 millón), 2 grande (1 millón o más).
 * Devuelve null si la ciudad no tiene dato de población. Precalculado en el
 * índice (citySizeFromPopulation en lib/cityMetrics.js).
 */
export function getCitySize(city) {
  return BY_SLUG.get(city.slug)?.size ?? null;
}

/**
 * Nota MAbroad de una ciudad: media ponderada, con pesos fijos, de sus 8
 * subnotas con fuente (src/lib/scoring.js, criterio en docs/scoring.md),
 * precalculada en el índice. null si le falta más del 30 % del peso (ninguna
 * ciudad está así hoy). Si cambias el cálculo, actualiza MethodologyNote.
 * userRatings queda preparado para combinar valoraciones reales de usuarios
 * (50 %) cuando existan.
 * @returns {number | null}
 */
export function getOverallScore(slug, userRatings = null) {
  const base = BY_SLUG.get(slug)?.overall ?? null;
  if (base == null || !userRatings || userRatings.length === 0) return base;
  const userAvg = parseFloat((userRatings.reduce((a, b) => a + b, 0) / userRatings.length).toFixed(1));
  return parseFloat(((base + userAvg) / 2).toFixed(1));
}

/**
 * Desglose de la nota MAbroad: una fila por subnota (en el orden de
 * SUBSCORES) con su nota (null = pendiente) y peso, más la nota final y si es
 * provisional (le falta alguna subnota), y los datos aparte que NO cuentan
 * (extras: idioma). Lo pintan ScoreBreakdown y el comparador.
 * @returns {{ overall: number | null, provisional: boolean, pending: string[],
 *   rows: Array<{ id: string, label: string, weight: number, kind: string, source: string, score: number | null }>,
 *   extras: Array<{ id: string, label: string, kind: string, source: string, score: number | null }> } | null}
 */
export function getScoreBreakdown(slug) {
  const entry = BY_SLUG.get(slug);
  if (!entry?.nota) return null;
  const { subs, pending, extras = {} } = entry.nota;
  const num = (v) => (typeof v === "number" ? v : null);
  return {
    overall: entry.overall ?? null,
    provisional: pending.length > 0,
    pending,
    rows: SUBSCORES.map((s) => ({ ...s, score: num(subs[s.id]) })),
    extras: EXTRA_SCORES.map((s) => ({ ...s, score: num(extras[s.id]) })),
  };
}

/**
 * Lo que falta cada mes tras la beca, con el coste medio de la ficha: dato
 * aparte, NO cuenta en la nota. Erasmus+: mínimo del SEPIE del grupo del país;
 * fuera de Erasmus+: 0 € (no hay beca común). Ver getBecaGap en lib/scoring.js.
 * @returns {{ beca: number, gap: number, kind: "erasmus" | "none", group?: number } | null}
 */
export function getBecaGapForCity(slug) {
  return BY_SLUG.get(slug)?.beca ?? null;
}

/** Texto corto de la beca de referencia usada en getBecaGapForCity. */
export function getBecaGapNote(gap) {
  if (!gap) return "";
  if (gap.kind === "erasmus") {
    return `con el mínimo de la beca Erasmus+ (${gap.beca} €/mes, grupo ${gap.group})`;
  }
  return "sin beca común: depende de tu universidad";
}

const SCORE_CATEGORY_IDS = SCORE_CATEGORIES.map((c) => c.id);

/**
 * Devuelve un mapa { [categoriaId]: { id, label, icon, color, score } } para
 * una ciudad, con las notas del índice. Se usa en la home, el mapa, el
 * comparador y City Match — vive aquí para no duplicar la misma lógica en
 * varias páginas. El resumen y el desglose de cada categoría solo están en la
 * ficha completa (loadCityDetail).
 */
export function getScoreMap(slug) {
  const scores = BY_SLUG.get(slug)?.scores ?? {};
  const map = {};
  SCORE_CATEGORIES.forEach((cat) => {
    map[cat.id] = typeof scores[cat.id] === "number" ? { ...cat, score: scores[cat.id] } : null;
  });
  return map;
}

// ─── FILTROS ──────────────────────────────────────────────────────────────────

/**
 * Filtra y ordena ciudades.
 * @param {CityFilters} filters
 * @param {CitySortKey} sortKey
 * @returns {City[]}
 */
export function filterCities(filters = {}, sortKey = 'name') {
  let result = [...CITIES];

  // Filtro por región
  if (filters.region && filters.region !== 'Todos') {
    result = result.filter(c => c.region === filters.region);
  }

  // Filtro por búsqueda de texto
  if (filters.query && filters.query.trim()) {
    const q = filters.query.trim().toLowerCase();
    result = result.filter(c =>
      c.name.toLowerCase().includes(q)    ||
      c.nameEn.toLowerCase().includes(q)  ||
      c.country.toLowerCase().includes(q) ||
      c.tag.toLowerCase().includes(q)     ||
      c.phrase.toLowerCase().includes(q)
    );
  }

  // Filtro por tipos de experiencia
  if (filters.experiences?.length) {
    result = result.filter(c =>
      filters.experiences.some(exp => c.experiences.includes(exp))
    );
  }

  // Filtro por tipo de programa
  if (filters.programType?.length) {
    result = result.filter(c => filters.programType.includes(c.programType));
  }

  // Filtro por score mínimo Erasmus
  if (filters.minErasmusScore != null) {
    result = result.filter(c => c.erasmus >= filters.minErasmusScore);
  }

  // Ordenación
  return sortCities(result, sortKey);
}

/**
 * Ordena un array de ciudades por criterio.
 * @param {City[]} cities
 * @param {CitySortKey} key
 * @returns {City[]}
 */
export function sortCities(cities, key = 'name') {
  const sorted = [...cities];

  switch (key) {
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name, 'es'));

    case 'erasmus':
      return sorted.sort((a, b) => b.erasmus - a.erasmus);

    case 'overall':
      return sorted.sort((a, b) => (getOverallScore(b.slug) ?? 0) - (getOverallScore(a.slug) ?? 0));

    // Ordena por el mínimo del rango "600–900€/mes". parseMinCost entiende los
    // miles: "1.200–1.800€" es 1200, no 120.
    case 'cost_asc':
      return sorted.sort((a, b) => parseMinCost(a.costDetail) - parseMinCost(b.costDetail));

    case 'cost_desc':
      return sorted.sort((a, b) => parseMinCost(b.costDetail) - parseMinCost(a.costDetail));

    default:
      return sorted;
  }
}

// ─── RANKINGS ─────────────────────────────────────────────────────────────────

/**
 * Devuelve todas las ciudades rankeadas por overallScore.
 * Listo para una página /rankings futura.
 * @returns {Array<City & { rank: number, overallScore: number }>}
 */
export function getRankedCities() {
  return CITIES
    .map(city => ({
      ...city,
      overallScore: getOverallScore(city.slug),
    }))
    .sort((a, b) => b.overallScore - a.overallScore)
    .map((city, i) => ({ ...city, rank: i + 1 }));
}

// ─── CRITERIOS DE RANKING (src/data/rankings.js) ─────────────────────────────
// Los chips de orden del comparador, las pestañas de la home y las páginas
// /ranking/<slug> usan estas funciones: así un ranking dice lo mismo en
// todas partes.

/** @typedef {import('../types').RankingCriterion} RankingCriterion */
/** @typedef {import('../types').RankedEntry} RankedEntry */
/** @typedef {import('../types').ProgramFilter} ProgramFilter */

const CRITERIA_BY_ID = new Map(RANKING_CRITERIA.map((c) => [c.id, c]));
const CRITERIA_BY_SLUG = new Map(RANKING_CRITERIA.map((c) => [c.slug, c]));

export { RANKING_TOP };
export const RANKINGS_PATH = '/ranking';

/** @returns {RankingCriterion[]} */
export function getRankingCriteria() {
  return RANKING_CRITERIA;
}

/** Criterio por id (?orden= del comparador), o null. */
export function getCriterion(id) {
  return CRITERIA_BY_ID.get(id) ?? null;
}

/** Criterio por slug (/ranking/<slug>), o null. */
export function getCriterionBySlug(slug) {
  return CRITERIA_BY_SLUG.get(slug) ?? null;
}

export function getRankingPath(criterion) {
  return `${RANKINGS_PATH}/${criterion.slug}`;
}

/** Rango de puntos medios de coste de todas las ciudades (para normalizar a 0–10). */
let costRange = null;
function getCostRange() {
  if (!costRange) {
    const mids = CITIES.map((c) => getCostMidpoint(c.costDetail)).filter((m) => m > 0);
    costRange = { min: Math.min(...mids), max: Math.max(...mids) };
  }
  return costRange;
}

const round1 = (n) => Math.round(n * 10) / 10;

/**
 * Valor 0–10 de una ciudad en un criterio (más alto = mejor para un
 * estudiante), o null si a esa ciudad le falta el dato. En «Más baratas» el
 * 10 es la ciudad con el coste mensual más bajo de todas y el 0 la más cara
 * (punto medio de costDetail, escala lineal).
 * @param {CityIndexEntry} city
 * @param {string} criterionId
 * @returns {number | null}
 */
export function getCriterionValue(city, criterionId) {
  const crit = CRITERIA_BY_ID.get(criterionId);
  const entry = city && BY_SLUG.get(city.slug);
  if (!crit || !entry) return null;
  const { source } = crit;
  switch (source.kind) {
    case 'cost': {
      const mid = getCostMidpoint(entry.costDetail);
      if (!mid) return null;
      const { min, max } = getCostRange();
      return max > min ? round1((10 * (max - mid)) / (max - min)) : 10;
    }
    case 'score':
      return typeof entry.scores?.[source.id] === 'number' ? entry.scores[source.id] : null;
    case 'sub':
      return typeof entry.subscores?.[source.id] === 'number' ? entry.subscores[source.id] : null;
    case 'nota':
      return typeof entry.nota?.subs?.[source.id] === 'number' ? entry.nota.subs[source.id] : null;
    case 'overall':
      // Las notas provisionales (les falta alguna subnota) no entran en los
      // rankings: van al final, sin puesto, hasta que tengan todos sus datos.
      return entry.nota?.pending?.length ? null : entry.overall ?? null;
    default:
      return null;
  }
}

/**
 * Cómo se enseña el valor de una ciudad en un criterio: en coste, su rango en
 * euros tal cual está en la ficha («600–900€/mes»); en el resto, la nota.
 */
export function formatCriterionValue(city, criterionId, value = getCriterionValue(city, criterionId)) {
  const kind = CRITERIA_BY_ID.get(criterionId)?.source.kind;
  if (kind === 'cost') return city.costDetail;
  if (value == null) {
    return kind === 'overall' && BY_SLUG.get(city?.slug)?.nota?.pending?.length ? 'Nota provisional' : 'Sin dato';
  }
  return `${formatScore(value)}/10`;
}

/**
 * Ordena ciudades por un criterio, de mejor a peor. Las que no tienen el dato
 * van al final (rank null), por nombre. Empates: en coste, el mínimo más bajo
 * y luego la nota global sin redondear; en el resto, la nota global sin
 * redondear (overallExact); el nombre solo si también empatan ahí.
 * Determinista (mismo orden en el prerender y en el cliente).
 * @param {string} criterionId
 * @param {{ cities?: CityIndexEntry[] }} [options]
 * @returns {RankedEntry[]}
 */
export function rankCities(criterionId, { cities = CITIES } = {}) {
  const isCost = CRITERIA_BY_ID.get(criterionId)?.source.kind === 'cost';
  const rows = cities.map((city) => ({
    city,
    value: getCriterionValue(city, criterionId),
    // En coste se ordena por el euro exacto (el 0–10 redondeado empataría más).
    // En la nota global se ordena por la nota sin redondear (overallExact).
    key: isCost ? -getCostMidpoint(city.costDetail)
      : CRITERIA_BY_ID.get(criterionId)?.source.kind === 'overall' && getCriterionValue(city, criterionId) != null
        ? BY_SLUG.get(city.slug)?.overallExact ?? getCriterionValue(city, criterionId)
        : getCriterionValue(city, criterionId),
  }));
  rows.sort((a, b) => {
    if ((a.value == null) !== (b.value == null)) return a.value == null ? 1 : -1;
    if (a.value == null) return a.city.name.localeCompare(b.city.name, 'es');
    if (b.key !== a.key) return b.key - a.key;
    if (isCost) {
      const byMin = parseMinCost(a.city.costDetail) - parseMinCost(b.city.costDetail);
      if (byMin) return byMin;
    }
    const exact = (c) => BY_SLUG.get(c.slug)?.overallExact ?? c.overall ?? 0;
    const byOverall = exact(b.city) - exact(a.city);
    if (byOverall) return byOverall;
    return a.city.name.localeCompare(b.city.name, 'es');
  });
  let rank = 0;
  return rows.map(({ city, value }) => ({ city, value, rank: value == null ? null : ++rank }));
}

/** Filtros por programa del comparador (?programa=). */
export const PROGRAM_FILTERS = ['todos', 'erasmus', 'otros', 'sicue'];

/**
 * @param {CityIndexEntry[]} cities
 * @param {ProgramFilter} program  'erasmus' (con Reino Unido y Suiza en 2027-28),
 *   'otros' (convenios bilaterales, fuera de Erasmus+), 'sicue' (España) o 'todos'.
 * @param {(slug: string) => boolean} [bilateral]  con «Mi universidad»: ciudades
 *   Erasmus+ en las que tu universidad solo tiene convenio bilateral.
 */
export function filterByProgram(cities, program = 'todos', bilateral = () => false) {
  const erasmus = (c) => isErasmusEligible(c) && !bilateral(c.slug);
  if (program === 'erasmus') return cities.filter(erasmus);
  if (program === 'otros') return cities.filter((c) => !erasmus(c) && !isSicue(c));
  if (program === 'sicue') return cities.filter(isSicue);
  return cities;
}

/**
 * Ranking que enseña /ranking/<slug> (y el top 5 de la home): solo destinos
 * con beca Erasmus+, los títulos dicen «ciudades Erasmus».
 * @returns {RankedEntry[]}
 */
export function getErasmusRanking(criterionId, limit = RANKING_TOP, include = null) {
  // `include(slug)`: filtro extra (modo «Mi universidad»: solo tus destinos).
  const cities = CITIES.filter((c) => isErasmusEligible(c) && (!include || include(c.slug)));
  return rankCities(criterionId, { cities })
    .filter((r) => r.rank != null)
    .slice(0, limit);
}

/** Número de destinos con beca Erasmus+ (lo que abarca cada ranking). */
/**
 * Transporte con precio oficial para el desglose de la beca: en Alemania, el
 * Deutschland-Ticket (con el Deutschlandsemesterticket como opción más barata
 * si la universidad lo incluye). null en el resto de países.
 * @param {Date | null} [today] fecha para elegir el precio vigente. Sin ella,
 *   el anterior al cambio: es lo que usa el primer render (hidratación).
 * @returns {{ amount: number, desc: string, source: string, sourceLabel: string } | null}
 */
export function getOfficialTransport(city, today = null) {
  if (!city || city.country !== DEUTSCHLAND_TICKET.country) return null;
  const t = DEUTSCHLAND_TICKET;
  const fmt = (n) => n.toLocaleString("es-ES", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });
  const base = `${t.name}: ${fmt(t.monthly)} €/mes (${fmt(t.next.monthly)} € desde el ${t.next.from}), bus, tranvía, metro y regionales de toda Alemania.`;
  const semester = SEMESTER_TICKET_CITIES[city.slug];
  // Medianoche local del día del cambio.
  const changed = today && today >= new Date(`${t.next.since}T00:00:00`);
  return {
    amount: changed ? t.next.monthly : t.monthly,
    desc: semester
      ? `${base} Más barato: ${semester} incluye el Deutschlandsemesterticket en la cuota semestral.`
      : base,
    source: t.source,
    sourceLabel: t.sourceLabel,
  };
}

export function getErasmusCityCount(include = null) {
  return CITIES.filter((c) => isErasmusEligible(c) && (!include || include(c.slug))).length;
}

/** Metadatos SEO de /ranking/<slug> (mismos en cliente y prerender). */
export function getRankingMeta(criterion) {
  return { title: criterion.seoTitle, description: criterion.description };
}

/**
 * Top N ciudades por score Erasmus.
 * @param {number} n
 * @returns {City[]}
 */
export function getTopCities(n = 5) {
  return [...CITIES]
    .sort((a, b) => b.erasmus - a.erasmus)
    .slice(0, n);
}

// ─── REGIÓN ───────────────────────────────────────────────────────────────────

/** Devuelve las regiones únicas disponibles (+ "Todos"). */
export function getRegions() {
  const regions = Array.from(new Set(CITIES.map(c => c.region))).sort();
  return ['Todos', ...regions];
}

/** Ciudades de la misma región, excluyendo la actual. */
export function getCitiesByRegion(region, excludeSlug = null) {
  return CITIES.filter(c => c.region === region && c.slug !== excludeSlug);
}

// ─── CIUDADES RELACIONADAS ────────────────────────────────────────────────────

/** Máximo de ciudades del mismo país entre las similares (para variar). */
const SIMILAR_MAX_PER_COUNTRY = 2;

/**
 * Ciudades parecidas a una dada, para los enlaces internos de su ficha
 * («Otros destinos que te pueden gustar»). Puntúa cada ciudad por:
 *  - mismo tipo de programa (Erasmus+, América…) y misma región,
 *  - presupuesto mensual mínimo parecido (costDetail),
 *  - nota global parecida (getOverallScore) y mismo tamaño (getCitySize),
 *  - tipos de experiencia y etiqueta en común.
 * Como mucho 2 del mismo país, para que no salgan siempre las mismas: antes
 * se devolvían las primeras del país por orden del fichero, y la mayoría de
 * fichas (p. ej. casi todas las italianas) no recibían ningún enlace.
 * Determinista (mismo resultado en el prerender y en el cliente).
 * @param {City} city
 * @param {number} limit
 * @returns {City[]}
 */
export function getRelatedCities(city, limit = 4, include = null) {
  const baseCost = parseMinCost(city.costDetail || "");
  const baseOverall = getOverallScore(city.slug);
  const baseSize = getCitySize(city);
  const baseExperiences = city.experiences || [];

  // Una ficha SICUE se parece a otras SICUE, y las demás no las enseñan.
  // `include(slug)`: modo «Mi universidad», solo destinos de tu universidad y grado.
  const scored = CITIES
    .filter((c) => c.slug !== city.slug && (include ? include(c.slug) : isSicue(c) === isSicue(city)))
    .map((c) => {
      let score = 0;
      if (c.programType === city.programType) score += 4;
      if (c.region === city.region) score += 3;
      if (c.country === city.country) score += 1;
      const cost = parseMinCost(c.costDetail || "");
      if (baseCost && cost) score += Math.max(0, 3 - Math.abs(cost - baseCost) / 150);
      score += Math.max(0, 2 - Math.abs(getOverallScore(c.slug) - baseOverall));
      const size = getCitySize(c);
      if (size != null && size === baseSize) score += 1;
      const shared = (c.experiences || []).filter((e) => baseExperiences.includes(e)).length;
      score += Math.min(shared, 2) * 0.5;
      if (c.tag && c.tag === city.tag) score += 0.5;
      return { c, score };
    })
    .sort((a, b) => b.score - a.score || a.c.name.localeCompare(b.c.name, "es"));

  const result = [];
  const perCountry = {};
  for (const { c } of scored) {
    if (!isSicue(city) && (perCountry[c.country] ?? 0) >= SIMILAR_MAX_PER_COUNTRY) continue;
    result.push(c);
    perCountry[c.country] = (perCountry[c.country] ?? 0) + 1;
    if (result.length === limit) break;
  }
  return result;
}

/**
 * Todas las ciudades fuera de España agrupadas por región (orden alfabético
 * dentro de cada una), para el directorio «Todos los destinos» de la home:
 * garantiza que cada ficha tenga al menos un enlace interno rastreable (las
 * SICUE lo tienen en /universidades/<id>).
 * @returns {Array<{ region: string, cities: City[] }>}
 */
export function getCitiesGroupedByRegion() {
  const groups = {};
  for (const c of getAbroadCities()) (groups[c.region] ??= []).push(c);
  return Object.keys(groups)
    .sort((a, b) => a.localeCompare(b, "es"))
    .map((region) => ({
      region,
      cities: groups[region].sort((a, b) => a.name.localeCompare(b.name, "es")),
    }));
}

// ─── FAVORITOS ────────────────────────────────────────────────────────────────
// Persistencia en localStorage. Preparado para conectar a un backend futuro.

const FAVORITES_KEY = 'tmate:favorites';

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  } catch {
    return [];
  }
}

export function toggleFavorite(slug) {
  const favs = getFavorites();
  const next = favs.includes(slug)
    ? favs.filter(s => s !== slug)
    : [...favs, slug];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  return next;
}

export function isFavorite(slug) {
  return getFavorites().includes(slug);
}

export function getFavoriteCities() {
  const slugs = getFavorites();
  return slugs.map(s => getCityBySlug(s)).filter(Boolean);
}

// ─── COMPARATIVA ─────────────────────────────────────────────────────────────
// Preparado para la feature /compare?cities=berlin,lisboa

const COMPARE_KEY = 'tmate:compare';
const MAX_COMPARE = 3;

export function getCompareCities() {
  try {
    return JSON.parse(sessionStorage.getItem(COMPARE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function toggleCompare(slug) {
  const current = getCompareCities();
  const next = current.includes(slug)
    ? current.filter(s => s !== slug)
    : current.length < MAX_COMPARE
      ? [...current, slug]
      : current; // silently ignore if at max
  sessionStorage.setItem(COMPARE_KEY, JSON.stringify(next));
  return next;
}

export function clearCompare() {
  sessionStorage.removeItem(COMPARE_KEY);
}

// ─── FECHA DE REVISIÓN ───────────────────────────────────────────────────────

const REVIEW_MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/**
 * Última revisión de los datos de una ficha (src/data/cityReviews.js, sale de
 * las tandas de VERIFICACION.md), o null si aún no ha pasado por ninguna.
 * @returns {{ iso: string, label: string } | null}  label: «13 de noviembre de 2026»
 */
export function getCityReview(slug) {
  const iso = CITY_REVIEWS[slug];
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  return { iso, label: `${d} de ${REVIEW_MONTHS[m - 1]} de ${y}` };
}

// ─── EXPERIENCIAS REALES ─────────────────────────────────────────────────────
// Solo lo aprobado a mano en src/data/cityExperiences.js. El fichero se edita
// a mano, así que aquí se descarta cualquier entrada incompleta o de una
// ciudad que no existe en vez de romper la página.

/** @typedef {import('../types').ExperienceEntry} ExperienceEntry */

const str = (v) => String(v ?? '').trim();

/** Consejos válidos (tema conocido y texto), con la etiqueta de su tema. */
function toTips(tips) {
  if (!Array.isArray(tips)) return [];
  return tips
    .filter(t => t && EXPERIENCE_TOPICS[t.topic] && str(t.text))
    .map(t => ({ topic: t.topic, topicLabel: EXPERIENCE_TOPICS[t.topic], text: str(t.text) }));
}

/** Año en que empieza un curso «2026-27» (para ordenar). */
function courseStart(course) {
  return Number(String(course || '').slice(0, 4)) || 0;
}

/**
 * Nombre que se publica: el alias o, si la persona prefiere salir anónima
 * (`anonymous: true`), «Estudiante de <universidad>».
 */
function publicName(exp) {
  if (exp.anonymous) return str(exp.homeUniversity) ? `Estudiante de ${str(exp.homeUniversity)}` : 'Estudiante anónimo';
  return str(exp.name);
}

function toEntry(slug, exp) {
  const city = getCityBySlug(slug);
  if (!city || !exp) return null;
  const name = publicName(exp);
  const text = str(exp.text);
  const tips = toTips(exp.tips);
  if (!name || (!text && !tips.length)) return null;
  const rating = Number(exp.rating);
  return {
    name,
    homeUniversity: str(exp.homeUniversity),
    hostUniversity: str(exp.hostUniversity),
    course: str(exp.course),
    text,
    tips,
    ...(rating >= 1 && rating <= 5 ? { rating: Math.round(rating) } : {}),
    citySlug: slug,
    cityName: city.name,
    cityEmoji: city.emoji,
    stayLabel: `${isErasmusEligible(city) ? 'Erasmus' : 'Intercambio'} en ${city.name}`,
  };
}

/** Experiencias reales de una ciudad (sin la del fundador), la más reciente primero. */
export function getCityExperiences(slug) {
  return (CITY_EXPERIENCES[slug] || [])
    .map(exp => toEntry(slug, exp))
    .filter(Boolean)
    .sort((a, b) => courseStart(b.course) - courseStart(a.course));
}

/** Todas las experiencias reales de todas las ciudades, la más reciente primero. */
export function getAllExperiences() {
  return Object.keys(CITY_EXPERIENCES)
    .flatMap(slug => getCityExperiences(slug))
    .sort((a, b) => courseStart(b.course) - courseStart(a.course));
}

/** La experiencia del fundador como tarjeta (versión corta), con su ciudad. */
export function getFounderEntry() {
  const f = FOUNDER_EXPERIENCE;
  const city = getCityBySlug(f.citySlug);
  return {
    name: f.name,
    homeUniversity: f.homeUniversity,
    hostUniversity: f.hostUniversity,
    course: f.course || '',
    text: f.short,
    tips: toTips(f.tips),
    citySlug: f.citySlug,
    cityName: city?.name || f.hostUniversity,
    cityEmoji: city?.emoji || '',
    stayLabel: `Erasmus en ${f.hostUniversity}`,
    founder: true,
    role: f.role,
    photo: f.avatar || f.photo,
  };
}

/**
 * Lo que enseña la ficha de una ciudad: en la ciudad del fundador, su
 * experiencia va primera; después, las reales.
 */
export function getCityExperienceCards(slug) {
  const real = getCityExperiences(slug);
  return slug === FOUNDER_EXPERIENCE.citySlug ? [getFounderEntry(), ...real] : real;
}

// ─── SEO HELPERS ─────────────────────────────────────────────────────────────

/**
 * Genera meta tags para una ciudad.
 * Usar en un futuro hook useSEO() o con react-helmet.
 * @param {City} city
 * @param {number} overallScore
 */
// Genera el <title> de una ficha de ciudad con un presupuesto de 60 caracteres:
// intenta la versión más completa (con país) y va recortando hasta que quepa.
// Nombres de ciudad muy largos (p. ej. "Cartagena de Indias") o países largos
// ("República Dominicana") harían que una plantilla fija se pasara de 60
// caracteres y Google la truncara en el buscador — por eso el fallback en capas
// en vez de una única plantilla.
function buildCityTitle(city, type) {
  const withCountry = `${city.name} ${type}: guía, coste y vida en ${city.country} | MAbroad`;
  if (withCountry.length <= 60) return withCountry;
  const noCountry = `${city.name} ${type}: guía, coste y vida | MAbroad`;
  if (noCountry.length <= 60) return noCountry;
  const short = `${city.name} ${type}: guía completa | MAbroad`;
  if (short.length <= 60) return short;
  return `${city.name} ${type} | MAbroad`;
}

export function getCityMeta(city, overallScore) {
  const eligible = isErasmusEligible(city);
  const type = eligible ? 'Erasmus' : isSicue(city) ? 'SICUE' : 'Intercambio';
  return {
    title: buildCityTitle(city, type),
    description: `Todo sobre ${eligible ? 'el Erasmus' : 'estudiar'} en ${city.name}: coste de vida ${city.costDetail}, scores por categoría, barrios, universidades y consejos. Puntuación MAbroad: ${formatScore(overallScore)}/10.`,
    keywords: eligible
      ? `Erasmus ${city.name}, ${city.nameEn} Erasmus, estudiar en ${city.country}, ${city.tag}`
      : `Estudiar en ${city.name}, ${city.nameEn} ${isSicue(city) ? 'SICUE' : 'intercambio'}, estudiar en ${city.country}, ${city.tag}`,
    ogImage: getCityOgImage(city),
  };
}

/**
 * Genera meta tags para la homepage.
 */
export function getHomeMeta() {
  return {
    title: 'MAbroad — Descubre y compara tu ciudad Erasmus ideal',
    description: `Tu guía para elegir ciudad Erasmus: ${getAbroadCities().length} destinos con scores por categoría, comparador y guías locales. Gratis.`,
    keywords: 'Erasmus ciudades, mejores destinos Erasmus, guía Erasmus Europa, MAbroad',
    ogImage: DEFAULT_OG_IMAGE,
  };
}

// ─── UTILS ────────────────────────────────────────────────────────────────────

/** Parsea el coste mínimo mensual de un string tipo "600–900€/mes". */
export function parseMinCost(costDetail) {
  const match = costDetail.match(/\d{1,3}(?:\.\d{3})*/);
  return match ? parseInt(match[0].replace(/\./g, ""), 10) : 0;
}

/** Parsea el coste máximo mensual. */
export function parseMaxCost(costDetail) {
  const matches = costDetail.match(/\d{1,3}(?:\.\d{3})*/g);
  return matches ? parseInt(matches[matches.length - 1].replace(/\./g, ""), 10) : 0;
}

/** Presupuesto mínimo (€/mes) hasta el que una ciudad se etiqueta como «Asequible». */
export const AFFORDABLE_MAX_COST = 500;

/** ¿El coste de la ciudad viene de una fuente oficial (`costSource` en cities.js)? */
export function hasOfficialCost(city) {
  if (city?.costBy === "loyola") return false; // cifra del portal de Loyola: nunca es fuente oficial
  return typeof city?.costSource === "string" && city.costSource.trim() !== "";
}

/** Texto de la procedencia del coste en la ficha: la fuente oficial, «Según la Universidad Loyola» o «Estimación MAbroad». */
export function getCostSourceLabel(city) {
  return costSourceLabel(city);
}

/**
 * ¿Es asequible? Solo si el coste tiene fuente oficial y el mínimo del rango
 * de costDetail (entiende los miles) no pasa de AFFORDABLE_MAX_COST. Un coste
 * estimado por MAbroad nunca lleva la etiqueta «Asequible».
 */
export function isAffordable(city) {
  if (!hasOfficialCost(city)) return false;
  const min = parseMinCost(city.costDetail || "");
  return min > 0 && min <= AFFORDABLE_MAX_COST;
}

/** Un decimal español, idéntico en servidor y cliente. */
export function formatScore(score) {
  return typeof score === "number" && Number.isFinite(score)
    ? score.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 })
    : "—";
}

/** Color y nivel de una nota de 0 a 10. */
export function getScoreLevel(score) {
  // Umbrales sobre la nota tal como se enseña (un decimal): 7,95 cuenta como 8,0.
  const shown = Math.round(score * 10) / 10;
  // Fondos de las pastillas: contraste AA con texto blanco, también en ámbar.
  if (shown >= 8) return { label: 'Excelente', color: '#22C55E', background: '#15803D' };
  if (shown >= 7) return { label: 'Muy buena', color: '#3F7A7D', background: '#3F7A7D' };
  if (shown >= 6) return { label: 'Buena', color: '#F59E0B', background: '#B45309' };
  return { label: 'Mejorable', color: '#EF4444', background: '#B91C1C' };
}

/** Total de ciudades. */
export const CITY_COUNT = CITIES.length;

// ─── BÚSQUEDA FUZZY ─────────────────────────────────────────────────────────
// Sin librería externa: con ~150 ciudades, normalizar tildes/mayúsculas +
// distancia de Levenshtein es más que suficiente y no añade peso al bundle
// (una alternativa tipo fuse.js aporta indexado avanzado que aquí no hace
// falta, para un dataset de este tamaño la búsqueda es instantánea).

/** Quita tildes/diacríticos y normaliza mayúsculas para comparar sin errores
 *  de ortografía tipo "Munchen" vs "Múnich". La usan los tres buscadores
 *  (home, comparador y SearchableInput). */
export function normalizeForSearch(str) {
  return str
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/** Distancia de edición (Levenshtein) entre dos strings. */
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const curr = [i];
    for (let j = 1; j <= n; j++) {
      curr[j] = a[i - 1] === b[j - 1]
        ? prev[j - 1]
        : 1 + Math.min(prev[j - 1], prev[j], curr[j - 1]);
    }
    prev = curr;
  }
  return prev[n];
}

/** «Escocia (Reino Unido)» se encuentra por «escocia» y por «reino unido». */
const countryKeys = (city) => normalizeForSearch(city.country).split(/[()]/).map((k) => k.trim()).filter(Boolean);

/** Letras a partir de las que el principio de un país ya cuenta («ital»). */
const COUNTRY_MIN_PREFIX = 4;

const byPopularity = (a, b) => (b.erasmus ?? 0) - (a.erasmus ?? 0) || a.name.localeCompare(b.name, 'es');

/**
 * Sugerencias de la home y la ciudad que se abriría sin elegir ninguna.
 * Por nombre: exacta > empieza por > contiene. El país va antes que las
 * erratas: salen todas sus ciudades, las más populares primero (sin límite) y
 * no se abre ninguna. Si es un país, o una ciudad que no está entre tus
 * destinos, no se toleran erratas.
 * `include(slug)`: modo «Mi universidad», solo tus destinos. Sin él, todas
 * menos las SICUE.
 */
function matchCities(query, limit, include) {
  const q = normalizeForSearch(query);
  if (!q) return { list: [], best: null };
  const allowed = include ? CITIES.filter((c) => include(c.slug)) : getAbroadCities();

  const scored = [];
  for (const city of allowed) {
    const name = normalizeForSearch(city.name);
    if (name === q) scored.push({ city, score: 0 });
    else if (name.startsWith(q)) scored.push({ city, score: 1 });
    else if (name.includes(q)) scored.push({ city, score: 2 });
  }

  // Se mira en todas las ciudades, no solo en las tuyas: si buscas una ciudad
  // o un país que no está entre tus destinos, no se propone otro parecido.
  const exactName = CITIES.some((c) => normalizeForSearch(c.name) === q);
  const fullCountry = !exactName && CITIES.some((c) => countryKeys(c).includes(q));
  const inCountry = (key) => fullCountry ? key === q : key.startsWith(q);
  const isCountry = fullCountry || (q.length >= COUNTRY_MIN_PREFIX && CITIES.some((c) => countryKeys(c).some(inCountry)));

  const hiddenExact = exactName && !scored.some((s) => s.score === 0);
  if (!isCountry && !hiddenExact) {
    const threshold = q.length <= 3 ? 1 : q.length <= 6 ? 2 : 3;
    const found = new Set(scored.map((s) => s.city));
    for (const city of allowed) {
      if (found.has(city)) continue;
      const dist = levenshtein(q, normalizeForSearch(city.name));
      if (dist <= threshold) scored.push({ city, score: 3 + dist });
    }
  }

  scored.sort((a, b) => a.score - b.score || a.city.name.length - b.city.name.length);
  const byName = scored.slice(0, limit).map((s) => s.city);
  if (!isCountry) return { list: byName, best: byName[0] ?? null };

  const ofCountry = allowed.filter((c) => countryKeys(c).some(inCountry)).sort(byPopularity);
  // País entero («México»): primero sus ciudades. A medio escribir, primero
  // los nombres que coinciden («aust»: Austin antes que Austria).
  const list = fullCountry ? [...new Set([...ofCountry, ...byName])] : [...new Set([...byName, ...ofCountry])];
  return { list, best: fullCountry ? null : byName[0] ?? null };
}

/**
 * Busca ciudades por nombre o país tolerando tildes/mayúsculas y errores
 * tipográficos (ej. "rama" encuentra "Roma").
 * @param {string} query
 * @param {number} limit  tope de coincidencias por nombre (las de un país salen todas)
 * @returns {City[]}
 */
export function searchCities(query, limit = 6, include = null) {
  return matchCities(query, limit, include).list;
}

/** Ciudad que abre Enter / «Explorar» sin elegir sugerencia: exacta si
 *  existe, si no la más parecida. Ninguna si lo escrito es un país. */
export function findBestCityMatch(query, include = null) {
  return matchCities(query, 1, include).best;
}

// ─── ETIQUETAS DE LA CABECERA DE LA FICHA ───────────────────────────────────

// Palabras completas y sin tildes: buscando trozos, «cuarta parte» daba
// «Cultural». «Cerca del mar» no sale de los textos: ver data/coastalCities.js.
const MOOD_WORDS = {
  foodie: ['gastro', 'gastronomia', 'gastronomico', 'gastronomica', 'gastronomicos', 'gastronomicas', 'pasta'],
  sol: ['sol', 'soleado', 'soleada', 'mediterraneo', 'mediterranea'],
  bici: ['bici', 'bicis', 'bicicleta', 'bicicletas', 'ciclable', 'ciclables', 'ciclista', 'ciclistas'],
  cultura: ['cultura', 'cultural', 'culturales'],
  arte: ['arte', 'artes', 'museo', 'museos'],
  tech: ['tech', 'startup', 'startups', 'fintech', 'technology', 'technologies'],
};

const wordsOf = (text) => normalizeForSearch(text || '').split(/[^a-z0-9]+/);
const hasWord = (text, list) => wordsOf(text).some((w) => list.includes(w));

/** Nota de vida social a partir de la que sale «Gran vida social». */
export const SOCIAL_TAG_MIN = 8;

/** Claves de las etiquetas de la cabecera (como mucho 5), por orden. */
export function getMoodTagKeys(city) {
  const highlights = city.highlights || [];
  const inHighlights = (list) => highlights.some((h) => hasWord(h, list));
  const tags = [];
  if (city.erasmus >= 90) tags.push('erasmus');
  if (isAffordable(city)) tags.push('barato');
  if (hasWord(city.vibe, MOOD_WORDS.foodie) || inHighlights(MOOD_WORDS.foodie)) tags.push('foodie');
  if (hasWord(city.weather, MOOD_WORDS.sol)) tags.push('sol');
  if (inHighlights(MOOD_WORDS.bici)) tags.push('bici');
  if (COASTAL_CITIES.has(city.slug)) tags.push('playa');
  if (hasWord(city.vibe, MOOD_WORDS.cultura) || inHighlights(MOOD_WORDS.arte)) tags.push('arte');
  if (inHighlights(MOOD_WORDS.tech)) tags.push('tech');
  if ((getScoreMap(city.slug).vida_social?.score ?? 0) >= SOCIAL_TAG_MIN) tags.push('fiesta');
  return tags.slice(0, 5);
}

// ─── COMPARADOR ─────────────────────────────────────────────────────────────

/**
 * Ventaja mínima en la nota global (tal como se muestra, con un decimal) para
 * decir que una ciudad tiene la «mejor puntuación». Por debajo es un empate
 * técnico: las notas son una valoración editorial y una o dos décimas no
 * distinguen de verdad dos ciudades.
 */
export const COMPARE_MIN_LEAD = 0.3;

/**
 * ¿Quién va por delante en una comparativa?
 * @param {number[]} overallScores  nota global de cada ciudad comparada
 * @returns {{ winnerIdx: number, tiedIdx: number[] }}
 *   winnerIdx: índice de la ganadora clara, o -1 si no la hay.
 *   tiedIdx:   si no hay ganadora, las que quedan a menos de minLead de la
 *              mejor (empate técnico); vacío si hay ganadora.
 */
export function getCompareLeader(overallScores, minLead = COMPARE_MIN_LEAD) {
  const shown = overallScores.map((s) => Math.round(s * 10) / 10);
  if (shown.length < 2) return { winnerIdx: shown.length - 1, tiedIdx: [] };
  const max = Math.max(...shown);
  const gapTo = (s) => Math.round((max - s) * 10) / 10; // sin ruido de coma flotante
  const leaders = shown.filter((s) => s === max).length;
  const second = Math.max(...shown.filter((s) => s !== max), -Infinity);
  if (leaders === 1 && gapTo(second) >= minLead) return { winnerIdx: shown.indexOf(max), tiedIdx: [] };
  return {
    winnerIdx: -1,
    tiedIdx: shown.map((s, i) => (gapTo(s) < minLead ? i : -1)).filter((i) => i !== -1),
  };
}

/** Punto medio (€/mes) del rango de coste de una ficha: «600–900€/mes» → 750. */
export function getCostMidpoint(costDetail) {
  const min = parseMinCost(costDetail || "");
  const max = parseMaxCost(costDetail || "");
  return min && max ? (min + max) / 2 : min || max;
}

/** Ventaja mínima en una categoría para citarla como punto fuerte en el veredicto. */
export const COMPARE_MIN_CATEGORY_GAP = 0.5;

/**
 * Veredicto de una comparativa: lo que se dice arriba del todo, antes de los
 * datos. No inventa nada: sale de las mismas notas y rangos de coste que se
 * ven debajo.
 * @param {City[]} cities  2 o 3 ciudades, en el orden en que se comparan
 * @returns {{
 *   overall: number[],
 *   winnerIdx: number, tiedIdx: number[],
 *   cost: { cheapestIdx: number[], priciestIdx: number[], middleIdx: number[], diff: number },
 *   strengths: { id: string, label: string, gap: number }[][],
 * }}
 *   cost.diff: diferencia entre los puntos medios de los rangos de la más
 *              barata y la más cara, redondeada a 5 €. cheapestIdx/priciestIdx
 *              son listas porque puede haber empate (dos ciudades con el mismo
 *              punto medio); middleIdx, las que quedan ESTRICTAMENTE entre ambas.
 *   strengths[i]: hasta 2 categorías (sin contar el coste, que ya va en euros)
 *              en las que la ciudad i supera a TODAS las demás por al menos
 *              COMPARE_MIN_CATEGORY_GAP, de mayor a menor ventaja.
 */
export function buildCompareVerdict(cities) {
  const overall = cities.map((c) => getOverallScore(c.slug) ?? 0);
  const maps = cities.map((c) => getScoreMap(c.slug));

  const mids = cities.map((c) => getCostMidpoint(c.costDetail));
  const minMid = Math.min(...mids);
  const maxMid = Math.max(...mids);
  const idxWhere = (test) => mids.map((m, i) => (test(m) ? i : -1)).filter((i) => i !== -1);
  const cheapestIdx = idxWhere((m) => m === minMid);
  const priciestIdx = idxWhere((m) => m === maxMid);
  const middleIdx = idxWhere((m) => m > minMid && m < maxMid);
  const diff = Math.round((maxMid - minMid) / 5) * 5;

  const strengths = cities.map((_, i) =>
    SCORE_CATEGORY_IDS
      .filter((id) => id !== "coste")
      .map((id) => {
        const own = maps[i][id]?.score;
        if (typeof own !== "number") return null;
        const best = Math.max(...maps.filter((_, j) => j !== i).map((m) => m[id]?.score ?? 0));
        const gap = Math.round((own - best) * 10) / 10;
        return gap >= COMPARE_MIN_CATEGORY_GAP ? { id, label: maps[i][id].label, gap } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.gap - a.gap)
      .slice(0, 2)
  );

  return { overall, ...getCompareLeader(overall), cost: { cheapestIdx, priciestIdx, middleIdx, diff }, strengths };
}
