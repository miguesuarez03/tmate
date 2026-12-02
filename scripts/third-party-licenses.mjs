// ─────────────────────────────────────────────────────────────────────────────
// scripts/third-party-licenses.mjs  →  npm run licenses
//
// Genera public/licencias-terceros.txt: cada paquete de npm cuyo código o
// contenido llega a la web publicada, con su versión, su licencia y, cuando la
// licencia lo exige (MIT, ISC, BSD, Apache, OFL…), el texto de la licencia con
// su aviso de copyright, más el NOTICE si el paquete trae uno.
//
// Qué entra:
//   - Las dependencias de producción, directas y transitivas, según
//     package-lock.json (todo lo que no es `dev`; fuera los «devOptional», que
//     son solo tipos de TypeScript y no llegan al navegador).
//   - EMBEDDED: paquetes de desarrollo cuyo contenido sí se publica porque se
//     copia al repo (banderas y mapa del mundo).
//
// Lee las licencias de node_modules: lánzalo tras `npm ci`. El archivo se
// commitea y /creditos enlaza a él; un test (tests/third-party-licenses.test.mjs)
// falla si deja de coincidir con package-lock.json, así que al añadir o
// actualizar una dependencia hay que relanzarlo.
// ─────────────────────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const OUT = join(ROOT, "public", "licencias-terceros.txt");

// Paquetes de desarrollo cuyo contenido se publica (copiado al repo).
const EMBEDDED = {
  "country-flag-icons": "banderas SVG copiadas a src/assets/flags.svg (scripts/build-flags.mjs)",
  "world-atlas": "mapa del mundo copiado a public/maps/countries-110m.json",
};

// Licencias que no piden conservar ningún aviso.
const NO_NOTICE = new Set(["0BSD", "CC0-1.0", "Unlicense"]);

const LICENSE_FILE = /^(licen[cs]e|copying)(\.(md|txt))?$/i;
const NOTICE_FILE = /^notice(\.(md|txt))?$/i;

function readText(file) {
  return readFileSync(file, "utf8").replace(/\r\n/g, "\n").trim();
}

function findFile(dir, pattern) {
  const name = readdirSync(dir).find((f) => pattern.test(f));
  return name ? join(dir, name) : null;
}

function collectPackages() {
  const lock = JSON.parse(readFileSync(join(ROOT, "package-lock.json"), "utf8"));
  const out = [];
  for (const [key, meta] of Object.entries(lock.packages)) {
    if (!key) continue; // el propio proyecto
    const name = key.replace(/^.*node_modules\//, "");
    const embedded = EMBEDDED[name];
    if ((meta.dev || meta.devOptional) && !embedded) continue;
    out.push({ name, dir: join(ROOT, key), version: meta.version, license: meta.license, use: embedded || null });
  }
  for (const name of Object.keys(EMBEDDED)) {
    if (!out.some((p) => p.name === name)) throw new Error(`${name} no está en package-lock.json`);
  }
  return out.sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));
}

export function buildLicensesText() {
  const pkgs = collectPackages();
  const blocks = pkgs.map((p) => {
    if (!existsSync(p.dir)) throw new Error(`Falta ${p.name} en node_modules: ejecuta npm ci`);
    const installed = JSON.parse(readFileSync(join(p.dir, "package.json"), "utf8"));
    if (installed.version !== p.version) {
      throw new Error(`${p.name}: node_modules tiene ${installed.version} y el lockfile ${p.version}: ejecuta npm ci`);
    }
    const license = p.license || installed.license;
    if (!license) throw new Error(`${p.name}: sin licencia declarada`);
    let body = "";
    if (!NO_NOTICE.has(license)) {
      const file = findFile(p.dir, LICENSE_FILE);
      if (!file) throw new Error(`${p.name} (${license}): la licencia exige el aviso y no hay archivo LICENSE`);
      body = readText(file);
      const notice = findFile(p.dir, NOTICE_FILE);
      if (notice) body += `\n\n--- NOTICE ---\n\n${readText(notice)}`;
    }
    const head = `${p.name} ${p.version}\nLicencia: ${license}` + (p.use ? `\nUso: ${p.use}` : "");
    return { line: `- ${p.name} ${p.version} (${license})`, text: body ? `${head}\n\n${body}` : head };
  });

  const sep = "\n\n" + "=".repeat(78) + "\n\n";
  return [
    "MAbroad — licencias de software de terceros",
    "",
    "Inventario de los paquetes de código abierto de los que depende esta web en",
    "producción (directos y transitivos, aunque alguno, como commander, solo sirva a",
    "herramientas de línea de comandos y no llegue al navegador), más los paquetes de",
    "desarrollo cuyo contenido se publica. Cada uno con su licencia y, cuando la",
    "licencia lo exige, su texto y aviso de copyright.",
    "Archivo generado con scripts/third-party-licenses.mjs (npm run licenses) a partir",
    "de package-lock.json: no se edita a mano.",
    "",
    "Créditos de fotos, datos y mapas: página /creditos de la web.",
    "",
    `Paquetes (${blocks.length}):`,
    ...blocks.map((b) => b.line),
  ].join("\n") + sep + blocks.map((b) => b.text).join(sep) + "\n";
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  writeFileSync(OUT, buildLicensesText(), "utf8");
  console.log(`✔ ${OUT.replace(ROOT, ".")}`);
}
