// ─────────────────────────────────────────────────────────────────────────────
// npm run caducidades — textos de la web con una fecha ya pasada o a menos de
// 30 días, para revisarlos a mano. No cambia nada ni rompe el build.
//
//   npm run caducidades                    fecha de hoy, 30 días
//   npm run caducidades -- --dias=60       otro margen
//   npm run caducidades -- --fecha=2027-02-01
//   npm run caducidades -- --todo          también lo que se da por estable
//
// Recorre los textos de src/data, src/pages y src/components (sin comentarios,
// URLs ni datos generados o de portales). Que un texto salga no significa que
// sea falso: «Otoño de 2026 desde el 17 de agosto» es un calendario pasado y
// «hasta marzo de 2027» solo hay que mirarlo cuando llegue.
// Lo que no caduca (cifras con su fecha de referencia, historia…) está en STABLE.
// ─────────────────────────────────────────────────────────────────────────────

import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const M = MONTHS.join("|");

// Último día de cada estación, para «otoño de 2026» y parecidos.
const SEASONS = { primavera: [5, 20], verano: [8, 22], otoño: [11, 21], invierno: [2, 20] };

const day = (y, m, d) => new Date(Date.UTC(y, m, d));
const lastOfMonth = (y, m) => day(y, m + 1, 0);
// «desde enero de 2027», «cambian en enero de 2027»: cuenta el primer día del mes.
const STARTS = /(?:desde|a partir de|cambian? en|suben? en|bajan? en)\s*$/i;

// Cada forma de escribir una fecha → el último día en que el texto sigue siendo verdad.
const FORMS = [
  { re: new RegExp(`(\\d{1,2})(?:º|\\.º)? de (${M})(?: de| del) (20\\d\\d)`, "gi"), end: (m) => day(+m[3], MONTHS.indexOf(m[2].toLowerCase()), +m[1]) },
  { re: /\b(\d{1,2})[-/](\d{1,2})[-/](20\d\d)\b/g, end: (m) => day(+m[3], +m[2] - 1, +m[1]) },
  { re: new RegExp(`(?:(principios|mediados|finales) de )?\\b(${M})(?: de| del)? (20\\d\\d)`, "gi"), end: (m, before) => {
    const y = +m[3], mo = MONTHS.indexOf(m[2].toLowerCase()), part = m[1]?.toLowerCase();
    if (part === "principios" || (!part && STARTS.test(before))) return day(y, mo, 1);
    return part === "mediados" ? day(y, mo, 15) : lastOfMonth(y, mo);
  } },
  // Curso académico: «2025-26», «2025/2026»… acaba el 31 de agosto.
  { re: /\b(20\d\d)[-/–](20)?(\d\d)\b(?![-/]\d)/g, end: (m) => (+m[3] === (+m[1] + 1) % 100 ? day(+m[1] + 1, 7, 31) : null) },
  { re: /\b(primavera|verano|otoño|invierno) (?:de |del )?(20\d\d)\b/gi, end: (m) => day(+m[2], ...SEASONS[m[1].toLowerCase()]) },
  // Año suelto: solo un plazo («hasta 2028») o un precio de ese año («63 €/mes en 2026»).
  { re: /\b(?:hasta|durante|antes de|finales de) (20\d\d)\b/gi, end: (m) => day(+m[1], 11, 31) },
  { re: /(?:[€£$]|EUR|USD|wones|coronas|NOK|SEK|DKK|CHF)(?:\/mes| al mes| el mes)? en (20\d\d)\b/g, end: (m) => day(+m[1], 11, 31) },
];

// Contextos con fecha que no caducan. Se miran en el trozo de texto alrededor de la fecha.
const STABLE = [
  /cambio (?:de referencia )?del BCE/i,            // conversión con su fecha
  /según el (?:Census|INE|instituto)|habitantes a \d/i,
  /consultad[oa]s? (?:en|el)|datos? de|fuente:|BOJA|BOE|sin fecha|LAST_UPDATED/i,
  /estudiantes (?:en|a|\()|fundad|creada? |se creó|nació|funciona como universidad desde|abrió|inaugur|cerró|firm(?:ó|aron)|cerraron|detalló|aprob(?:ó|aron)/i,
  /costSource|datePublished|dateModified|SRC\./,   // fuentes con su año
  /convocatoria|guía del programa|THE 20\d\d/i,
];

/** Fechas de un texto: [{ text, index, end }] (sin repetir las que se solapan). */
export function findDates(text) {
  const found = [];
  for (const { re, end } of FORMS) {
    for (const m of text.matchAll(re)) {
      const to = end(m, text.slice(0, m.index));
      if (!to || Number.isNaN(+to)) continue;
      const a = m.index, b = a + m[0].length;
      if (found.some((f) => a < f.index + f.text.length && b > f.index)) continue;
      found.push({ text: m[0], index: a, end: to });
    }
  }
  return found.sort((x, y) => x.index - y.index);
}

/** ¿El contexto de la fecha es de los que no caducan? */
export const isStable = (context) => STABLE.some((re) => re.test(context));

/** Textos de un archivo con la fecha pasada o a menos de `days` días. */
export function scan(source, { today, days = 30, all = false }) {
  const limit = new Date(+today + days * 86400000);
  // Una fecha de hace más de tres años es historia, no un dato por renovar.
  const floor = new Date(+today - 3 * 365 * 86400000);
  const out = [];
  let slug = null;
  source.split(/\r?\n/).forEach((raw, i) => {
    slug = raw.match(/^\s+slug: "([^"]+)"/)?.[1] ?? raw.match(/^ {2}"?([a-z][a-z-]+)"?: [[{]/)?.[1] ?? slug;
    if (/^\s*(\/\/|\/?\*|\{\/\*)/.test(raw)) return;
    const line = raw.replace(/https?:\/\/[^\s"'`)]+/g, (u) => " ".repeat(u.length)).replace(/\/\/ .*$/, "");
    for (const d of findDates(line)) {
      if (d.end > limit || d.end < floor) continue;
      const context = line.slice(Math.max(0, d.index - 70), d.index + d.text.length + 45).trim();
      if (!all && isStable(context)) continue;
      out.push({ line: i + 1, slug, date: d.end, text: d.text, context });
    }
  });
  return out;
}

function* files(dir) {
  for (const f of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, f.name);
    if (f.isDirectory()) {
      if (!["generated", "scoring", "universities"].includes(f.name)) yield* files(p);
    } else if (/\.jsx?$/.test(f.name) && !/^(wikimediaPhotos|flagSprite|cityReviews|cityPopulation)\.js$/.test(f.name)) yield p;
  }
}

function main() {
  const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
  const today = arg("fecha") ? new Date(`${arg("fecha")}T00:00:00Z`) : new Date(new Date().toISOString().slice(0, 10));
  const days = Number(arg("dias") ?? 30);
  const all = process.argv.includes("--todo");
  const rows = [];
  for (const dir of ["src/data", "src/pages", "src/components"]) {
    for (const p of files(join(ROOT, dir))) {
      const file = relative(ROOT, p).replace(/\\/g, "/");
      for (const r of scan(readFileSync(p, "utf8"), { today, days, all })) rows.push({ file, ...r });
    }
  }
  const show = (title, list) => {
    console.log(`\n${title}: ${list.length}`);
    for (const r of list.sort((a, b) => a.date - b.date)) {
      const where = r.slug && r.file.startsWith("src/data/") ? ` (${r.slug})` : "";
      console.log(`  ${r.date.toISOString().slice(0, 10)}  ${r.file}:${r.line}${where}\n      …${r.context}…`);
    }
  };
  show("Fecha ya pasada", rows.filter((r) => r.date < today));
  show(`Caduca en menos de ${days} días`, rows.filter((r) => r.date >= today));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
