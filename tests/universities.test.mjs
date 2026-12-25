// Modo «Mi universidad»: mapeo de plazas a ciudades y filtrado por grado.
// Ejecutar con `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CITIES } from "../src/data/cities.js";
import { UNIVERSITY_REGISTRY } from "../src/data/universities/registry.js";
import { matchRelation } from "../scripts/match-university-cities.mjs";
import { applyCampus } from "../src/lib/universityCampus.js";
import {
  buildUniversityView,
  relationMatchesDegree,
  formatPlacesBadge,
  getAgreementLabel,
  getUniversityShareUrl,
} from "../src/lib/universities.js";

const SLUGS = new Set(CITIES.map((c) => c.slug));
const readJson = (file) => JSON.parse(readFileSync(new URL(`../src/data/universities/${file}`, import.meta.url), "utf8"));
/** Convenios con la ciudad del campus corregida, como los carga la web. */
const readRelations = (entry) => applyCampus(readJson(entry.file), readJson(`${entry.id}.campus.json`));

for (const entry of UNIVERSITY_REGISTRY) {
  const data = readRelations(entry);
  const mapping = readJson(`${entry.id}.cities.json`);

  test(`${entry.id}: el mapeo está al día (npm run universities:match) y solo apunta a fichas que existen`, () => {
    assert.equal(data.university.id, entry.id);
    for (const rel of data.relations) {
      assert.ok(rel.relationId in mapping, `falta la plaza ${rel.relationId} en ${entry.id}.cities.json`);
      const slug = mapping[rel.relationId];
      if (slug) assert.ok(SLUGS.has(slug), `${rel.relationId} → ${slug} no es una ficha`);
      assert.equal(slug, matchRelation(rel), `${rel.relationId} (${rel.city}): mapeo desactualizado`);
    }
  });

  test(`${entry.id}: con un grado solo quedan sus plazas y las de titulación sin especificar`, () => {
    const degree = data.degrees[0].id;
    const view = buildUniversityView(data, mapping, degree);
    const all = [...view.bySlug.values()].flat()
      .concat(view.pending.flatMap((g) => g.relations));
    assert.ok(all.length > 0);
    for (const rel of all) assert.ok(rel.degreesUnspecified || rel.degreeIds.includes(degree), rel.relationId);
    // Las ciudades sin ficha no aparecen en bySlug y viceversa.
    for (const g of view.pending) for (const rel of g.relations) assert.equal(mapping[rel.relationId], null);
    // Sin grado, todas las plazas.
    const full = buildUniversityView(data, mapping, null);
    const count = (groups) => groups.reduce((n, g) => n + g.relations.length, 0);
    const total = [...full.bySlug.values()].flat().length + count(full.pending);
    assert.equal(total, data.relations.length);
  });

  test(`${entry.id}: la ciudad del campus se corrige sin tocar el resto del convenio`, () => {
    const raw = readJson(entry.file);
    const campus = readJson(`${entry.id}.campus.json`);
    const byId = new Map(raw.relations.map((r) => [r.relationId, r]));
    for (const [id, fix] of Object.entries(campus)) {
      assert.ok(byId.has(id), `${id} ya no está en ${entry.file}`);
      assert.notEqual(byId.get(id).city, fix.city, `${id}: el portal ya dice ${fix.city}, sobra la corrección`);
      assert.deepEqual(data.relations.find((r) => r.relationId === id), { ...byId.get(id), ...fix });
    }
    for (const r of data.relations) if (!(r.relationId in campus)) assert.deepEqual(r, byId.get(r.relationId));
  });
}

test("relationMatchesDegree y textos del distintivo", () => {
  const rel = { degreeIds: ["ade"], degreesUnspecified: false, agreementType: "Erasmus-SMS" };
  assert.equal(relationMatchesDegree(rel, null), true);
  assert.equal(relationMatchesDegree(rel, "ade"), true);
  assert.equal(relationMatchesDegree(rel, "giti"), false);
  assert.equal(relationMatchesDegree({ degreeIds: [], degreesUnspecified: true }, "giti"), true);
  assert.equal(getAgreementLabel("Bilateral studies"), "Bilateral");
  assert.equal(formatPlacesBadge([rel]), "1 convenio · Erasmus+");
  assert.equal(formatPlacesBadge([rel, { ...rel, agreementType: "SICUE" }]), "2 convenios · Erasmus+ · SICUE");
  assert.equal(formatPlacesBadge([]), "");
  assert.equal(getUniversityShareUrl("https://x.com", "loyola", "giti"), "https://x.com/?uni=loyola&grado=giti");
});

// ─── Parte A: programas, observaciones, invitación ──────────────────────────
import { readdirSync } from "node:fs";
import {
  isStudyRelation,
  splitNotes,
  scrubPersonalData,
  getInviteText,
  getDegreeShortName,
  formatAgreementCount,
} from "../src/lib/universities.js";

for (const entry of UNIVERSITY_REGISTRY) {
  test(`${entry.id}: los programas que no son de estudios van aparte y no cuentan`, () => {
    const data = readJson(entry.file);
    const mapping = readJson(`${entry.id}.cities.json`);
    const view = buildUniversityView(data, mapping, null, entry);
    const counted = [...view.bySlug.values()].flat()
      .concat(view.pending.flatMap((g) => g.relations));
    for (const rel of counted) assert.ok(isStudyRelation(rel, entry), `${rel.relationId} (${rel.agreementType}) cuenta y no es de estudios`);
    const other = view.other.flatMap((o) => o.relations);
    for (const rel of other) assert.ok(!isStudyRelation(rel, entry), rel.relationId);
    assert.equal(counted.length + other.length, data.relations.length);
    // Una ciudad que solo tiene convenios de otros programas no entra en el filtro.
    for (const slug of view.slugs) assert.ok(view.bySlug.get(slug).every((r) => isStudyRelation(r, entry)), slug);
  });

  test(`${entry.id}: las opiniones de alumnos se separan y no llevan datos de contacto`, () => {
    const data = readJson(entry.file);
    for (const rel of data.relations) {
      for (const part of splitNotes(rel.notes)) {
        if (part.kind !== "student") continue;
        assert.doesNotMatch(part.text, /[\w.+-]+@[\w-]+\.[\w.-]+/, `${rel.relationId}: correo en una opinión`);
        assert.doesNotMatch(part.text, /(?:\d[\s-]?){9,}/, `${rel.relationId}: teléfono en una opinión`);
      }
    }
  });
}

test("splitNotes: notas de la universidad frente a opiniones de alumnos", () => {
  assert.deepEqual(splitNotes("Para GMA asignaturas de ingeniería\nUn alumno que hizo Erasmus en este destino comenta: \"La residencia es obligatoria\""), [
    { kind: "university", text: "Para GMA asignaturas de ingeniería" },
    { kind: "student", text: "La residencia es obligatoria" },
  ]);
  assert.deepEqual(splitNotes("Algunas asignaturas en alemán. Alumno dice: ¨Ve con la mente abierta¨ Se recomienda el segundo semestre."), [
    { kind: "university", text: "Algunas asignaturas en alemán." },
    { kind: "student", text: "Ve con la mente abierta" },
    { kind: "university", text: "Se recomienda el segundo semestre." },
  ]);
  // «se recomienda» (impersonal) es de la universidad, no de un alumno.
  assert.deepEqual(splitNotes("Para estudiantes de educación se recomienda solo el grado simple."), [
    { kind: "university", text: "Para estudiantes de educación se recomienda solo el grado simple." },
  ]);
  assert.deepEqual(splitNotes(null), []);
  assert.equal(scrubPersonalData("Escríbeme a ana.perez@uni.es o al 600 123 456"), "Escríbeme a [dato personal eliminado] o al [dato personal eliminado]");
});

test("invitación y chip: textos genéricos, sin universidad escrita a mano", () => {
  assert.deepEqual(getInviteText(), { title: "", cta: "Elige tu universidad y tu grado y ve solo tus destinos" });
  assert.equal(getInviteText({ cityUniversity: { shortName: "Uni A", count: 1 } }).title, "Uni A tiene 1 convenio aquí.");
  assert.equal(getDegreeShortName("Administración y Dirección de Empresas (ADE)"), "ADE");
  assert.equal(getDegreeShortName("Psicología"), "Psicología");
  assert.equal(formatAgreementCount(4), "4 convenios");
});

test("ningún componente, página ni hook nombra a una universidad concreta (todo sale del registro)", () => {
  const names = UNIVERSITY_REGISTRY.flatMap((u) => [u.id, u.shortName, u.name]);
  const dirs = ["../src/components", "../src/pages", "../src/hooks"];
  const files = [];
  const walk = (url) => {
    for (const ent of readdirSync(url, { withFileTypes: true })) {
      const child = new URL(`${ent.name}${ent.isDirectory() ? "/" : ""}`, url);
      if (ent.isDirectory()) walk(child);
      else if (/\.(jsx?|tsx?)$/.test(ent.name)) files.push(child);
    }
  };
  for (const d of dirs) walk(new URL(`${d}/`, import.meta.url));
  for (const file of files) {
    // Sin comentarios: en ellos sí se puede poner Loyola como ejemplo.
    const code = readFileSync(file, "utf8")
      .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/(^|[^:"'`])\/\/.*$/gm, "$1");
    for (const n of names) {
      assert.ok(!new RegExp(`\\b${n}\\b`, "i").test(code), `${file.pathname.split("/src/")[1]} nombra «${n}»`);
    }
  }
});

test("splitNotes: casos reales de Loyola (varias citas seguidas, temas, comillas mezcladas)", async () => {
  const { getRelationNotes } = await import("../src/lib/universities.js");
  const data = readJson("loyola.json");
  const notes = (id) => getRelationNotes(data.relations.find((r) => r.relationId === id), readJson("loyola.notes.json"));
  const kinds = (id) => notes(id).map((p) => p.kind);
  // Praga: «"…" y también "…"» son dos opiniones; el límite de créditos es de la universidad.
  assert.deepEqual(kinds("78"), ["university", "student", "student", "university"]);
  // Roskilde: «Sobre alojamiento, estudiantes dicen:» no deja un «Sobre alojamiento» suelto.
  assert.ok(notes("1322").every((p) => p.kind === "student"));
  assert.ok(notes("1322").some((p) => p.text.startsWith("Sobre alojamiento: ")));
  // Seúl: abre con ¨ y cierra con ": no se come el resto.
  const seul = notes("1096");
  assert.equal(seul[0].kind, "university");
  assert.ok(seul.slice(1).every((p) => p.kind === "student"));
  assert.ok(seul.some((p) => p.text.startsWith("Sobre lo académico: ")));
  // Würzburg: párrafo de alumno en primera persona, separado a mano (loyola.notes.json).
  for (const id of ["203", "208"]) {
    const parts = notes(id);
    assert.deepEqual(parts[0], { kind: "university", text: "Algunas asignaturas en alemán" });
    assert.ok(parts.some((p) => p.kind === "student" && p.text.includes("nos queda por cursar")), id);
  }
});

test("las observaciones separadas a mano son de convenios que existen y copian su texto", () => {
  for (const entry of UNIVERSITY_REGISTRY) {
    let overrides;
    try {
      overrides = readJson(`${entry.id}.notes.json`);
    } catch {
      continue;
    }
    const data = readJson(entry.file);
    const squash = (s) => String(s).replace(/[\s¨"“”«»]+/g, " ").toLowerCase().trim();
    for (const [id, parts] of Object.entries(overrides)) {
      if (id.startsWith("_")) continue;
      const rel = data.relations.find((r) => r.relationId === id);
      assert.ok(rel, `${entry.id}.notes.json: no existe el convenio ${id}`);
      for (const p of parts) assert.ok(squash(rel.notes).includes(squash(p.text)), `${id}: «${p.text.slice(0, 40)}…» no está en sus observaciones`);
    }
  }
});

test("splitNotes: temas largos, «Sobres», «También sobre…» y comillas dobles (casos reales)", async () => {
  const { getRelationNotes } = await import("../src/lib/universities.js");
  const data = readJson("loyola.json");
  const overrides = readJson("loyola.notes.json");
  const notes = (id) => getRelationNotes(data.relations.find((r) => r.relationId === id), overrides);
  const noLooseTopic = (id) => {
    for (const p of notes(id)) {
      assert.ok(!(p.kind === "university" && /(^|\s)(también\s+|y\s+)?sobres?\s/i.test(p.text)), `${id}: tema suelto como texto de la universidad: «${p.text.slice(0, 60)}»`);
      assert.ok(!(p.kind === "student" && /^Sobre[^:]*$/.test(p.text)), `${id}: tema suelto como opinión: «${p.text}»`);
    }
  };
  for (const id of ["1171", "1620", "1190", "1069", "1415", "2036", "2044", "2048", "813", "1310", "794", "798", "587", "593"]) noLooseTopic(id);
  assert.ok(notes("1171").some((p) => p.kind === "student" && p.text.startsWith("Sobre alojamiento: te lo da la universidad")));
  assert.ok(notes("2036").some((p) => p.text === "Sobre actividades complementarias en la Universidad: cursos de idiomas gratuitos, a excepción del polaco"));
});

test("buscador «Tu uni y grado» en dos pasos: universidad y luego grado (nombre o sigla)", async () => {
  const { searchUniversities, searchDegrees, getDegreeShortName } = await import("../src/lib/universities.js");
  const reg = [{ id: "uni-a", name: "Universidad A del Sur", shortName: "Uni A", degrees: [
    { id: "ade", name: "Administración y Dirección de Empresas (ADE)" },
    { id: "giti", name: "Ingeniería en Tecnologías Industriales" },
    { id: "datos", name: "Datos y Analítica de Negocio" },
  ] }];
  // Paso 1: universidades.
  const reg2 = [...reg, { id: "uni-b", name: "Universidad B del Norte", shortName: "Uni B", degrees: [] }];
  assert.deepEqual(searchUniversities("sur", reg2).map((u) => u.id), ["uni-a"]);
  assert.equal(searchUniversities("uni b", reg2)[0].id, "uni-b");
  assert.equal(searchUniversities("", reg2).length, 2);
  // Paso 2: grados de la elegida.
  assert.equal(searchDegrees(reg[0], "ade")[0].id, "ade");
  assert.equal(searchDegrees(reg[0], "GITI")[0].id, "giti");
  assert.equal(searchDegrees(reg[0], "ingenieria")[0].id, "giti");
  assert.equal(searchDegrees(reg[0], "").length, 3);
  assert.deepEqual(searchDegrees(reg2[1], "ade"), []);
  assert.equal(getDegreeShortName("Ingeniería en Tecnologías Industriales", "giti"), "GITI");
  assert.equal(getDegreeShortName("Datos y Analítica de Negocio", "datos"), "Datos y Analítica de Negocio");
});

test("textos del portal: coste y alojamiento por separado, sin «||» y con las mismas cifras", async () => {
  const { splitPortalCosts, cleanPortalText } = await import("../src/lib/universities.js");
  assert.deepEqual(splitPortalCosts({ monthlyCost: "Aprox. 800€ || Accomodation: aprox. 350€" }), { living: "Aprox. 800 €", housing: "Aprox. 350 €" });
  assert.deepEqual(splitPortalCosts({ monthlyCost: "Aprox. 850€ || For accomodation aprox. 250 - 400€", rentPrice: null }), { living: "Aprox. 850 €", housing: "Aprox. 250 - 400 €" });
  // Un total que incluye la residencia sigue siendo coste de vida.
  assert.equal(splitPortalCosts({ monthlyCost: "max 1.000€ al mes incluido el pago de la residencia" }).living, "Max 1.000 € al mes incluido el pago de la residencia");
  assert.equal(cleanPortalText("not applicable"), null);
  assert.equal(cleanPortalText("Inglés B2 or Alemán B1"), "Inglés B2 o Alemán B1");
  assert.equal(cleanPortalText("Ingles B2"), "Inglés B2");
  // Ninguna cifra cambia en todo el portal.
  const data = readJson("loyola.json");
  const nums = (s) => (String(s ?? "").match(/\d+(?:[.,]\d+)?/g) ?? []).sort().join(" ");
  for (const rel of data.relations) {
    const { living, housing } = splitPortalCosts(rel);
    const out = nums(`${living ?? ""} ${housing ?? ""}`);
    for (const n of out.split(" ").filter(Boolean)) assert.ok(nums(`${rel.monthlyCost} ${rel.rentPrice}`).split(" ").includes(n), `${rel.relationId}: cifra ${n} inventada`);
    assert.ok(!/\|\|/.test(`${living} ${housing}`), `${rel.relationId}: «||» sin limpiar`);
  }
});

test("transporte en Alemania: Deutschland-Ticket con fuente oficial y semesterticket como opción más barata", async () => {
  const { getOfficialTransport, getCityBySlug } = await import("../src/lib/cities.js");
  const ros = getOfficialTransport(getCityBySlug("rosenheim"));
  assert.equal(ros.amount, 63);
  assert.match(ros.source, /^https:\/\/regional\.bahn\.de\//);
  assert.match(getOfficialTransport(getCityBySlug("dresde")).desc, /Deutschlandsemesterticket/);
  assert.equal(getOfficialTransport(getCityBySlug("roma")), null);
});

test("limpieza del portal: las URL quedan intactas y la puntuación final fuera del enlace", async () => {
  const { cleanPortalText, linkifyParts } = await import("../src/lib/universities.js");
  assert.equal(cleanPortalText("https://ca.example.org/info"), "https://ca.example.org/info");
  // Las páginas caídas del portal se cambian por la que las sustituye.
  assert.equal(cleanPortalText("Cost of living: https://en.unipr.it/living-parma/cost-living."), "Cost of living: https://www.unipr.it/en.");
  assert.equal(cleanPortalText("https://urldefense.com/v3/__https://thebeijingcenter.org/x/__;!!D9dNQwwGXtA!X6$"), "https://thebeijingcenter.org/x/");
  assert.deepEqual(linkifyParts("Ver https://x.org/a. Y más"), [{ text: "Ver " }, { url: "https://x.org/a" }, { text: "." }, { text: " Y más" }]);
  assert.deepEqual(linkifyParts("(https://x.org/a)"), [{ text: "(" }, { url: "https://x.org/a" }, { text: ")" }]);
});

test("ayuda de la Junta: grupos propios de la orden, no los del SEPIE", async () => {
  const { REGIONAL_AIDS } = await import("../src/data/becaGroups.js");
  const junta = REGIONAL_AIDS.find((a) => a.id === "junta-andalucia");
  const groupOf = (c) => Object.keys(junta.groups).find((g) => junta.groups[g].includes(c));
  assert.equal(groupOf("Alemania"), "2");
  assert.equal(groupOf("Dinamarca"), "1");
  assert.equal(groupOf("Polonia"), "3");
  assert.equal(junta.base[groupOf("Italia")], 203);
  assert.match(junta.url, /^https:\/\/www\.juntadeandalucia\.es\/boja\/2025\/103\//);
});

test("buscador de destinos: con universidad, solo sugiere tus destinos", async () => {
  const { searchCities, findBestCityMatch } = await import("../src/lib/cities.js");
  const mine = new Set(["riga", "berlin"]);
  const include = (slug) => mine.has(slug);
  assert.deepEqual(searchCities("riga", 6, include).map((c) => c.slug), ["riga"]);
  assert.ok(searchCities("roma", 6, include).every((c) => mine.has(c.slug)), "sugiere ciudades que no son tuyas");
  assert.equal(findBestCityMatch("amsterdam", include), null);
  const best = findBestCityMatch("roma", include); // tolera erratas, pero solo entre los tuyos
  assert.ok(!best || mine.has(best.slug));
  // Sin universidad, como siempre.
  assert.ok(searchCities("riga", 6).length > 1);
});

test("sugerencias: la primera es siempre la más parecida (empieza igual > contiene > se parece, siglas y erratas)", async () => {
  const { searchDegrees, matchScore } = await import("../src/lib/universities.js");
  const loyola = UNIVERSITY_REGISTRY.find((u) => u.id === "loyola");
  const first = (q) => searchDegrees(loyola, q)[0]?.id;
  assert.equal(first("ADE"), "ade");
  assert.equal(first("ade"), "ade");
  assert.equal(first("GITI"), "giti");
  assert.equal(first("adminstracion"), "ade"); // errata
  assert.equal(first("psico"), "psicologia");
  assert.equal(first("derech"), "derecho");
  assert.equal(first("comunicacion audio"), "cadv");
  assert.ok(["giti", "ioi"].includes(first("ingenieria indus")));
  // Sin texto: primero los grados con más destinos.
  const empty = searchDegrees(loyola, "");
  for (let i = 1; i < empty.length; i++) assert.ok(empty[i - 1].destinations >= empty[i].destinations);
  // Orden de parecido.
  assert.ok(matchScore("ade", "ADE") < matchScore("adm", "Administración"));
  assert.ok(matchScore("admin", "Administración") < matchScore("ministra", "Administración"));
  assert.ok(matchScore("ministra", "Administración") < matchScore("adminstracion", "Administración"));
  assert.equal(matchScore("zzzz", "Administración"), null);
});

test("enlace del chip: universidad, grado y destinos del comparador", async () => {
  const { getUniversityShareUrl } = await import("../src/lib/universities.js");
  assert.equal(getUniversityShareUrl("https://x.com", "loyola", "giti", ["roma", "berlin"]), "https://x.com/comparar?uni=loyola&grado=giti&cities=roma,berlin");
  assert.equal(getUniversityShareUrl("https://x.com", "loyola", null), "https://x.com/?uni=loyola");
});

test("sugerencias: con una o dos letras no hay coincidencias aproximadas", async () => {
  const { matchScore, searchDegrees } = await import("../src/lib/universities.js");
  assert.equal(matchScore("z", "Ciencias de la Actividad Física y del Deporte"), null);
  assert.equal(matchScore("zx", "Psicología"), null);
  const loyola = UNIVERSITY_REGISTRY.find((u) => u.id === "loyola");
  assert.deepEqual(searchDegrees(loyola, "zq"), []);
  assert.equal(searchDegrees(loyola, "ps")[0].id, "psicologia");
});

test("groupByHostUniversity: una fila por universidad, las de tu grado primero y sin idiomas inventados", async () => {
  const { groupByHostUniversity } = await import("../src/lib/universities.js");
  const rel = (university, degreeIds, languageRequirement) => ({ university, degreeIds, languageRequirement });
  const rows = groupByHostUniversity([
    rel("B", ["ade"], "Inglés B1"), rel("B", ["ade"], "inglés B1"),
    rel("A", ["derecho"], "Inglés B2 https://example.org/x"),
    rel("C", ["ade"], "Inglés B1"), rel("C", [], ""),
  ], "derecho");
  assert.deepEqual(rows.map((r) => [r.university, r.relations.length, r.mine]), [["A", 1, true], ["B", 2, false], ["C", 2, false]]);
  assert.equal(rows[0].language, "Inglés B2");
  assert.equal(rows[1].language, "Inglés B1");
  // Si algún convenio no dice idioma, no se atribuye el de los demás.
  assert.equal(rows[2].language, null);
  assert.equal(rows[2].languageVaries, true);
});
