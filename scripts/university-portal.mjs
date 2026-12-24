// `npm run universities:portal`: vuelve a sacar los convenios del portal público
// de movilidad (MoveOn) de una universidad, sin iniciar sesión, y los junta con
// src/data/universities/<id>.json.
//
//   npm run universities:portal                      solo compara e imprime
//   npm run universities:portal -- --escribir        además guarda los cambios
//   npm run universities:portal -- --escribir --febrero
//       marca con `february: true` los convenios que siguen en el portal cuando
//       ya enseña solo los de la convocatoria extraordinaria
//   … -- --uni=loyola --ciudad=3668:Chía             ciudad de un convenio nuevo
//
// Reglas:
//   · Nunca borra un convenio: los que ya no salen se quedan como estaban.
//   · Si la respuesta no es completa o no cuadra, no toca nada y sale con error.
//   · `--febrero` se niega si faltan menos de 10 convenios: la universidad dice
//     que en la extraordinaria no abren todos, y uno o dos menos puede ser solo
//     limpieza. Si aun así es la lista de febrero, añade `--confirmar`.
//   · No trae datos personales: los campos de KEEP están recortados a mano y se
//     conservan, y si otro texto cambia y trae un correo, se para para revisarlo.
//   · Deja fuera los convenios de personal («STA») y los de la propia universidad.
// Después: `npm run universities:match` (empareja con las fichas).

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** Del portal a nuestros campos: [bloque, etiqueta]. El nombre y la ciudad no se pisan. */
const FIELDS = {
  agreementName: ["relations", "Nombre"],
  agreementType: ["relations", "Tipo de convenio"],
  languageRequirement: ["relations", "Requisito de idioma"],
  monthlyCost: ["relations", "Coste de vida mensual"],
  rentPrice: ["relations", "Precio alquiler aproximado"],
  notes: ["relations", "Observaciones"],
  url: ["institutions", "URL"],
};

/** Textos recortados a mano porque el portal nombra a personas o da su correo: no se pisan. */
const KEEP = {
  loyola: { 236: ["notes"], 558: ["monthlyCost"], 562: ["monthlyCost"], 567: ["monthlyCost"], 1102: ["notes"] },
};
/** Con menos ausentes, la lista no parece la reducida de febrero. */
const MIN_MISSING = 10;
const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/;

const ENTITIES = { "&amp;": "&", "&quot;": '"', "&#039;": "'", "&#39;": "'", "&lt;": "<", "&gt;": ">", "&nbsp;": " " };
const same = (a, b) => (a ?? "").replace(/\s+/g, " ").trim() === (b ?? "").replace(/\s+/g, " ").trim();

/** Texto del portal: sin HTML (de un enlace, su dirección) y vacío si solo hay un punto. */
export function portalText(value) {
  if (value == null) return null;
  const text = String(value)
    .replace(/<a [^>]*href='([^']*)'[^>]*>[^<]*<\/a>/g, "$1")
    .replace(/<br\s*\/?>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(?:amp|quot|#0?39|lt|gt|nbsp);/g, (e) => ENTITIES[e] ?? e)
    .trim();
  return text === "" || text === "." ? null : text;
}

function field(row, [section, label]) {
  return (row.informatics?.[0]?.[section] ?? []).find((x) => x.shortname === label)?.fullname ?? null;
}

const degreesOf = (row) => (portalText(field(row, ["relations", "Grado"])) ?? "").split("||").map((x) => x.trim()).filter(Boolean);
const factsheetsOf = (row) =>
  [...String(field(row, ["relations", "Factsheet"]) ?? "").matchAll(/data-id='(\d+)'[^>]*>([^<]*)</g)].map((m) => ({ id: m[1], title: m[2].trim() }));

/** Grado del portal → id nuestro, aprendido de los convenios que ya teníamos. */
export function learnDegrees(relations) {
  const map = new Map();
  for (const r of relations) {
    for (const raw of r.degreesRaw ?? []) {
      const ids = new Set(r.degreeIds);
      map.set(raw, map.has(raw) ? new Set([...map.get(raw)].filter((x) => ids.has(x))) : ids);
    }
  }
  return new Map([...map].filter(([, ids]) => ids.size === 1).map(([raw, ids]) => [raw, [...ids][0]]));
}

/**
 * Junta lo que dice hoy el portal con lo que teníamos.
 * @param {any} data   <id>.json
 * @param {any[]} rows `labelvalue` del portal
 * @param {{ cities?: Record<string, string>, february?: boolean, date: string }} opts
 */
export function mergePortal(data, rows, { cities = {}, february = false, sure = false, date }) {
  const report = { added: [], changed: [], missing: [], skipped: [], kept: [], errors: [] };
  const keep = KEEP[data.university.id] ?? {};
  const byId = new Map(rows.map((r) => [String(r.relation_id), r]));
  const known = new Map(data.relations.map((r) => [r.relationId, r]));
  const degrees = learnDegrees(data.relations);

  const relations = data.relations.map((old) => {
    const { february: _, ...rel } = old;
    const row = byId.get(rel.relationId);
    if (!row) {
      report.missing.push(rel);
      return rel;
    }
    for (const [key, path] of Object.entries(FIELDS)) {
      const next = portalText(field(row, path));
      if (same(rel[key], next)) continue;
      if (keep[rel.relationId]?.includes(key)) {
        report.kept.push([rel.relationId, key]);
        continue;
      }
      if (next && EMAIL.test(next)) report.errors.push(`${rel.relationId}: ${key} trae un correo; quítalo a mano y añádelo a KEEP`);
      report.changed.push([rel.relationId, key, rel[key], next]);
      rel[key] = next;
    }
    const major = portalText(field(row, ["relations", "Major (real)"]) ?? field(row, ["relations", "Major"]));
    if (!same(rel.major, major)) {
      report.changed.push([rel.relationId, "major", rel.major, major]);
      rel.major = major;
    }
    rel.factsheets = factsheetsOf(row);
    const raw = degreesOf(row);
    if (raw.slice().sort().join("|") !== (rel.degreesRaw ?? []).slice().sort().join("|")) {
      const unknown = raw.filter((d) => !degrees.has(d));
      if (unknown.length) report.errors.push(`${rel.relationId}: grados sin equivalencia: ${unknown.join(", ")}`);
      report.changed.push([rel.relationId, "degrees", (rel.degreesRaw ?? []).join(" | "), raw.join(" | ")]);
      rel.degreesRaw = raw;
      rel.degreeIds = [...new Set(raw.map((d) => degrees.get(d)).filter(Boolean))];
      rel.degreesUnspecified = raw.length === 0;
    }
    if (february) rel.february = true;
    return rel;
  });

  for (const row of rows) {
    const id = String(row.relation_id);
    if (known.has(id)) continue;
    const name = portalText(field(row, FIELDS.agreementName)) ?? "";
    const university = portalText(String(row.flagname).replace(`${row.country_fullname} - `, ""));
    const own = new RegExp(`\\b${data.university.shortName}\\b`, "i").test(university) && row.country === "ES";
    if (/\bSTA\b/.test(name) || own) {
      report.skipped.push([id, name, own ? "es la propia universidad" : "convenio de personal (STA)"]);
      continue;
    }
    const raw = degreesOf(row);
    const unknown = raw.filter((d) => !degrees.has(d));
    if (unknown.length) report.errors.push(`${id}: grados sin equivalencia: ${unknown.join(", ")}`);
    const city = cities[id] ?? data.relations.find((r) => r.institutionId === String(row.core_id))?.city;
    if (!city) {
      report.errors.push(`${id}: ${university} no tiene ciudad: pásala con --ciudad=${id}:<ciudad>`);
      continue;
    }
    const rel = {
      relationId: id,
      institutionId: String(row.core_id),
      countryCode: row.country,
      country: row.country_fullname,
      university,
      universityEn: portalText(field(row, ["institutions", "Universidad (inglés)"])),
      erasmusCode: portalText(field(row, ["institutions", "CÓDIGO ERASMUS"]))?.replace(/\s+/g, " ") ?? null,
      url: portalText(field(row, FIELDS.url)),
      lat: Number(row.latitude),
      lng: Number(row.longitude),
      agreementName: name,
      agreementType: portalText(field(row, FIELDS.agreementType)),
      languageRequirement: portalText(field(row, FIELDS.languageRequirement)),
      monthlyCost: portalText(field(row, FIELDS.monthlyCost)),
      rentPrice: portalText(field(row, FIELDS.rentPrice)),
      major: portalText(field(row, ["relations", "Major (real)"]) ?? field(row, ["relations", "Major"])),
      notes: portalText(field(row, FIELDS.notes)),
      factsheets: factsheetsOf(row),
      regionalAssociation: portalText(field(row, ["relations", "Regional association"])),
      city,
      degreeIds: [...new Set(raw.map((d) => degrees.get(d)).filter(Boolean))],
      degreesUnspecified: raw.length === 0,
      degreesRaw: raw,
      ...(february ? { february: true } : {}),
    };
    report.added.push(rel);
    // Junto a los de su país, por nombre: así el diff es corto.
    const after = relations.findLastIndex((r) => r.countryCode === rel.countryCode && r.university.localeCompare(rel.university, "es") <= 0);
    const first = relations.findIndex((r) => r.countryCode === rel.countryCode);
    if (EMAIL.test(`${rel.notes} ${rel.monthlyCost} ${rel.rentPrice} ${rel.languageRequirement}`)) report.errors.push(`${id}: trae un correo; revísalo a mano`);
    relations.splice(after >= 0 ? after + 1 : first >= 0 ? first : relations.length, 0, rel);
  }

  if (february && report.missing.length < MIN_MISSING && !sure) {
    report.errors.push(`--febrero: solo faltan ${report.missing.length} convenios, así que no parece la lista de febrero. No se marca nada (si lo es, añade --confirmar).`);
  }
  return { data: { ...data, university: { ...data.university, extractedAt: date }, relations }, report };
}

/** Descarga el listado completo y comprueba que cuadra con el recuento del portal. */
async function download(source) {
  const page = await fetch(source, { signal: AbortSignal.timeout(60_000) });
  if (!page.ok) throw new Error(`${source}: HTTP ${page.status}`);
  const publisher = /publisher_id["']?\s*(?:value=|:)\s*["']?(\d+)/.exec(await page.text())?.[1];
  if (!publisher) throw new Error("el portal ha cambiado: no encuentro publisher_id");
  const body = new URLSearchParams({ action: "load_report_data_on_ajax_load", ajaxload: "0", "searched_data[publisher_id]": publisher });
  const res = await fetch(new URL("/ap-dashboard/admin-ajax.php", source), { method: "POST", body, signal: AbortSignal.timeout(90_000) });
  if (!res.ok) throw new Error(`listado: HTTP ${res.status}`);
  const json = await res.json();
  const rows = json.labelvalue ?? [];
  const ids = new Set(rows.map((r) => String(r.relation_id)));
  if (!rows.length || ids.size !== rows.length || Number(json.counters?.institutions) !== rows.length) {
    throw new Error(`listado incompleto: ${rows.length} convenios, ${ids.size} distintos y el portal cuenta ${json.counters?.institutions}`);
  }
  return rows;
}

async function main() {
  const args = process.argv.slice(2);
  const id = args.find((a) => a.startsWith("--uni="))?.slice(6) ?? "loyola";
  const cities = Object.fromEntries(args.filter((a) => a.startsWith("--ciudad=")).map((a) => a.slice(9).split(/:(.*)/s).slice(0, 2)));
  const file = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "universities", `${id}.json`);
  const text = readFileSync(file, "utf8");
  const data = JSON.parse(text);
  const rows = await download(data.university.source);
  const date = new Date().toISOString().slice(0, 10);
  const { data: next, report } = mergePortal(data, rows, { cities, february: args.includes("--febrero"), sure: args.includes("--confirmar"), date });

  const cut = (s) => (s == null ? "—" : String(s).replace(/\s+/g, " ").slice(0, 110));
  console.log(`${id}: ${rows.length} convenios en el portal; teníamos ${data.relations.length}.`);
  for (const r of report.added) console.log(`  + ${r.relationId} ${r.country}, ${r.city}: ${r.university} (${r.agreementType})`);
  for (const [rid, name, why] of report.skipped) console.log(`  · ${rid} fuera: ${why} (${name})`);
  for (const r of report.missing) console.log(`  − ${r.relationId} ya no sale: ${r.country}, ${r.university}`);
  for (const [rid, key] of report.kept) console.log(`  = ${rid} ${key}: se conserva nuestro texto, sin datos personales`);
  for (const [rid, key, a, b] of report.changed) console.log(`  ~ ${rid} ${key}: ${cut(a)} → ${cut(b)}`);
  if (report.errors.length) {
    console.error(`\n✖ No se guarda nada:\n  ${report.errors.join("\n  ")}`);
    process.exitCode = 1;
    return;
  }
  if (!args.includes("--escribir")) {
    console.log("\nSolo comparación. Para guardar: npm run universities:portal -- --escribir");
    return;
  }
  const out = JSON.stringify(next, null, 1) + (text.endsWith("\n") ? "\n" : "");
  writeFileSync(file, text.includes("\r\n") ? out.replace(/\n/g, "\r\n") : out);
  console.log(`\n✓ ${file}. Ahora: npm run universities:match`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
