// ─────────────────────────────────────────────────────────────────────────────
// TMATE — Central Type Definitions
// Añadir nuevos campos aquí los propaga automáticamente a toda la app.
// ─────────────────────────────────────────────────────────────────────────────

// ── Precio de barrio ─────────────────────────────────────────────────────────
export type PriceLevel = '€' | '€€' | '€€€' | '€€€€';

// ── Tipos de programa Erasmus ─────────────────────────────────────────────────
export type ExperienceType = 'erasmus' | 'internship' | 'work-travel' | 'volunteering';

// ── Tipo de programa de intercambio (Erasmus+ vs. bilateral) ──────────────────
// Reino Unido es 'erasmus' (con erasmusFrom "2027-28", erasmusStatus confirmed);
// Suiza sigue 'switzerland_bilateral' con erasmusStatus pending.
export type ErasmusStatus = 'confirmed' | 'pending';
// study_abroad_world: convenios bilaterales en Asia, África y Oceanía.
export type ProgramType = 'erasmus' | 'switzerland_bilateral' | 'study_abroad_usa_canada' | 'study_abroad_latam' | 'study_abroad_world';

// ── Región geográfica ─────────────────────────────────────────────────────────
export type Region =
  | 'Europa del Sur'
  | 'Europa del Norte'
  | 'Europa del Este'
  | 'Europa Central'
  | 'Europa del Oeste'
  | 'Norteamérica'
  | 'Latinoamérica'
  | 'Asia'
  | 'África'
  | 'Oceanía';

// ── Barrio ────────────────────────────────────────────────────────────────────
export interface Neighborhood {
  name: string;
  vibe: string;
  price: PriceLevel;
}

// ── Ciudad base (lo mínimo para cards y listados) ─────────────────────────────
export interface CityBase {
  slug: string;
  name: string;
  nameEn: string;
  country: string;
  emoji: string;
  region: Region;
  tag: string;
  phrase: string;
  costDetail: string;         // ej: "600–900€/mes"
  /** Quién publica la estimación oficial de costDetail (p. ej. "Universidad de Pisa"). Sin ella, el coste es estimación de MAbroad y no lleva «Asequible». */
  costSource?: string;
  /** "loyola": costDetail es la cifra del portal de movilidad de la Universidad Loyola («Según la Universidad Loyola»); no es fuente oficial ni da «Asequible». */
  costBy?: "loyola";
  vibe: string;
  erasmus: number;            // score global 0-100
  weather: string;
  language: string;
  img: string;                // imagen para cards (800px)
  heroImg: string;            // imagen hero (1400px)
  experiences: ExperienceType[];
  programType: ProgramType;
  /** Curso desde el que el destino entra (o prevé entrar) en Erasmus+, p. ej. "2027-28". */
  erasmusFrom?: string;
  /** confirmed: acuerdo cerrado (ya cuenta como Erasmus+); pending: falta aprobación (no cuenta aún). */
  erasmusStatus?: ErasmusStatus;
  /** true: City Match no la sugiere (Exteriores desaconseja viajar); sigue visible en el resto de la web. */
  matchExcluded?: boolean;
}

// ── Ciudad completa (detalle de página) ──────────────────────────────────────
export interface City extends CityBase {
  description: string;
  /** Línea de cercanía de una ficha pequeña junto a una ciudad grande: «A 28 km de Milán». slug: ficha a la que enlaza (si existe). */
  near?: { text: string; slug?: string };
  highlights: string[];
  universities: string[];
  neighborhoods: Neighborhood[];
  tips: string[];
}

// ─── Scores e Insights ───────────────────────────────────────────────────────

export interface ScoreSubcategory {
  label: string;
  score: number;              // 0-10
  desc: string;
}

export interface ScoreItem {
  id: string;                 // identificador único: "coste", "fiesta", etc.
  label: string;
  icon: string;               // emoji
  score: number;              // 0-10
  summary: string;
  color: string;              // hex color para UI
  subcategories: ScoreSubcategory[];
}

// ─── Experiencias reales (src/data/cityExperiences.js) ───────────────────────

/** Tema de un consejo (claves de EXPERIENCE_TOPICS en cityExperiences.js). */
export type ExperienceTopic =
  | 'transporte' | 'alojamiento' | 'ocio' | 'compras' | 'apps' | 'universidad' | 'otros';

/** Un consejo concreto de un estudiante. */
export interface ExperienceTip {
  topic: ExperienceTopic;
  text: string;
}

/**
 * Experiencia real de un estudiante, aprobada a mano. Nunca lleva email.
 * Necesita `text`, `tips` o las dos cosas.
 */
export interface CityExperience {
  name: string;               // nombre o alias elegido por la persona
  anonymous?: boolean;        // true → se publica sin nombre («Estudiante de …»)
  homeUniversity: string;     // universidad de origen
  hostUniversity?: string;    // universidad de destino, si la dio
  course: string;             // curso del intercambio: "2026-27"
  text?: string;              // su experiencia, con sus palabras
  tips?: ExperienceTip[];     // sus consejos, por tema
  rating?: number;            // 1-5, opcional
}

/** Experiencia del fundador: real, pero no cuenta como opinión de la gente. */
export interface FounderExperience {
  name: string;
  role: string;
  studies: string;
  homeUniversity: string;
  hostUniversity: string;
  citySlug: string;
  course: string;             // curso del intercambio: "2026-27"
  photo: string | null;       // retrato en /public (vertical 4:5, 640×800)
  avatar?: string | null;     // recorte cuadrado de la cara (160×160)
  story: string[];            // párrafos de la portada
  short: string;              // versión corta para tarjetas
  tips?: ExperienceTip[];     // sus consejos de la ciudad, por tema
}

/** Experiencia lista para pintar: con su ciudad resuelta. */
export interface ExperienceEntry {
  name: string;               // ya resuelto: el alias o «Estudiante de …» si es anónima
  homeUniversity: string;
  hostUniversity: string;
  course: string;
  text: string;               // '' si solo dejó consejos
  tips: (ExperienceTip & { topicLabel: string })[];
  rating?: number;
  citySlug: string;
  cityName: string;
  cityEmoji: string;
  stayLabel: string;          // «Erasmus en Roma»
  founder?: boolean;
  role?: string;
  photo?: string | null;
}

export interface CityInsights {
  heroImg?: string;
  tagline?: string;
  atmosphere?: string;
  scores: ScoreItem[];
}

// ─── Índice ligero y ficha completa ──────────────────────────────────────────
// Generados en el build por scripts/city-data.mjs (src/data/generated/).

/** Lo que el navegador tiene de TODAS las ciudades desde el primer momento. */
export interface CityIndexEntry extends Pick<City,
  'slug' | 'name' | 'nameEn' | 'country' | 'emoji' | 'programType' | 'region' | 'tag' |
  'phrase' | 'costDetail' | 'vibe' | 'erasmus' | 'weather' | 'language' | 'img' | 'experiences' |
  'erasmusFrom' | 'erasmusStatus' | 'matchExcluded'> {
  /** Nota 0–10 de cada categoría (id de SCORE_CATEGORIES → nota). */
  scores: Record<string, number>;
  /** Nota MAbroad (src/lib/scoring.js): media ponderada de las 8 subnotas; null si falta más del 30 % del peso. */
  overall: number | null;
  /** La misma nota sin redondear (4 decimales): los rankings ordenan por ella. */
  overallExact: number | null;
  /** Subnotas de la nota (id de SUBSCORES → 0–10, null = pendiente) y las que faltan. */
  nota: { subs: Record<SubscoreId, number | null>; pending: SubscoreId[]; extras: Record<ExtraScoreId, number | null> };
  /** Lo que falta al mes tras la beca (getBecaGap): dato aparte, no cuenta en la nota. */
  beca: BecaGap | null;
  /** Subnotas 0–10 para rankings (INDEX_SUBSCORES); falta la clave si la ciudad no tiene ese dato. */
  subscores: { clima?: number; ingles?: number };
  /** 0 pequeña, 1 mediana, 2 grande; null sin dato de población. */
  size: 0 | 1 | 2 | null;
  /** Naturaleza para City Match: 0 poca, 1 algo, 2 mucha (heurística). */
  nature: 0 | 1 | 2;
}

/** Ficha completa de una ciudad, cargada bajo demanda (loadCityDetail). */
export interface CityDetail {
  city: City;
  insights: CityInsights;
  /** Una línea por subnota con el dato concreto y su fuente (desglose de la nota en la ficha). */
  scoring: { detail: Record<SubscoreId | ExtraScoreId, string> };
}

/** Subnotas de la nota MAbroad (SUBSCORES en src/lib/scoring.js). */
export type SubscoreId =
  | 'coste' | 'vida' | 'seguridad' | 'salidas' | 'academico'
  | 'alojamiento' | 'calidad' | 'conectividad';

/** Datos que se enseñan con el desglose pero NO cuentan en la nota (EXTRA_SCORES). */
export type ExtraScoreId = 'idioma';

export interface BecaGap {
  beca: number;            // €/mes de referencia (mínimo SEPIE, SEMP o 0)
  gap: number;             // €/mes que faltan para el coste medio (≥ 0)
  kind: 'erasmus' | 'semp' | 'none';
  group?: 1 | 2 | 3;
  estimated?: boolean;     // grupo estimado (Reino Unido hasta la convocatoria 2027)
}

// ─── Filtros y búsqueda ───────────────────────────────────────────────────────
// Preparado para la feature de filtros avanzados

export interface CityFilters {
  region?: Region | 'Todos';
  maxCost?: number;           // presupuesto máximo €/mes
  minErasmusScore?: number;   // score mínimo Erasmus 0-100
  experiences?: ExperienceType[];
  programType?: ProgramType[];
  query?: string;             // búsqueda por texto
}

export type CitySortKey =
  | 'name'
  | 'erasmus'
  | 'cost_asc'
  | 'cost_desc'
  | 'overall';                // score calculado de insights

// ─── Rankings ─────────────────────────────────────────────────────────────────
// Criterios de src/data/rankings.js (chips del comparador y /ranking/<slug>).

export type RankingSource =
  | { kind: 'cost' }
  | { kind: 'score'; id: string }
  | { kind: 'sub'; id: 'clima' | 'ingles' }
  | { kind: 'nota'; id: SubscoreId }
  | { kind: 'overall' };

export interface RankingCriterion {
  id: string;            // ?orden=<id> en /comparar
  slug: string;          // /ranking/<slug>
  chip: string;          // texto del chip
  label: string;         // nombre corto del dato («Vida social»)
  icon: string;          // clave de CRITERION_ICONS (lib/categoryIcons.js)
  source: RankingSource;
  title: string;         // H1
  seoTitle: string;
  description: string;
  intro: string;
  method: string;        // «Cómo lo calculamos»
}

/** Una ciudad dentro de un ranking: value 0–10, o null si le falta el dato. */
export interface RankedEntry {
  city: CityIndexEntry;
  value: number | null;
  rank: number | null;
}

/** Filtro por programa del comparador (?programa=). */
export type ProgramFilter = 'todos' | 'erasmus' | 'otros';

export interface RankedCity extends City {
  rank: number;
  overallScore: number;       // calculado desde insights.scores
}

// ─── Favoritos ────────────────────────────────────────────────────────────────
// Preparado para la feature de favoritos (localStorage)

export interface FavoritesState {
  slugs: string[];
}

// ─── Comparativa ─────────────────────────────────────────────────────────────
// Preparado para comparar 2-3 ciudades lado a lado

export interface ComparisonState {
  slugs: string[];            // máx 3 ciudades
}

// ─── Guías (/guias) ─────────────────────────────────────────────────────────
// Texto con formato inline: "[texto](url)" = enlace, "**texto**" = negrita.

export type GuideBlock =
  | { type: "p" | "note"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "checklist"; items: string[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "example"; title: string; text?: string; items?: string[] };

export interface GuideSection {
  id: string;
  heading: string;
  blocks: GuideBlock[];
}

export interface Guide {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  datePublished: string; // AAAA-MM-DD
  dateModified: string;  // AAAA-MM-DD
  intro: string;
  sections: GuideSection[];
  sources: { label: string; url: string }[];
  related: { to: string; label: string }[];
}
