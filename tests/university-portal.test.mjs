// Extractor del portal de movilidad (scripts/university-portal.mjs), sin red. `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mergePortal, portalText } from "../scripts/university-portal.mjs";
import { buildUniversityPageData, buildUniversityPageView, groupByUniversityRow } from "../src/lib/universities.js";

const rel = (id, extra = {}) => ({
  relationId: id, institutionId: `i${id}`, countryCode: "IT", country: "Italia", university: `Università ${id}`, universityEn: null,
  erasmusCode: null, url: null, lat: 1, lng: 1, agreementName: `OUT - ${id}`, agreementType: "Erasmus-SMS", languageRequirement: "Inglés B2",
  monthlyCost: null, rentPrice: null, major: null, notes: null, factsheets: [], regionalAssociation: null, city: "Roma",
  degreeIds: ["ade"], degreesUnspecified: false, degreesRaw: ["Grado en ADE"], ...extra,
});
const row = (id, over = {}) => {
  const v = { Nombre: `OUT - ${id}`, "Tipo de convenio": "Erasmus-SMS", Grado: "Grado en ADE", "Requisito de idioma": "Inglés B2", ...over };
  return {
    relation_id: id, core_id: `i${id}`, country: "IT", country_fullname: "Italia", flagname: `Italia - Università ${id}`, latitude: "1", longitude: "1",
    informatics: [{ relations: Object.entries(v).map(([shortname, fullname]) => ({ shortname, fullname })), institutions: [] }],
  };
};
const base = (relations) => ({ university: { id: "prueba", shortName: "Prueba", source: "https://x.test/", extractedAt: "2026-01-01" }, degrees: [], agreementTypes: {}, relations });
const date = "2026-12-24";

test("nunca borra un convenio y actualiza lo que cambia", () => {
  const { data, report } = mergePortal(base([rel("1"), rel("2")]), [row("1", { "Requisito de idioma": "Inglés C1" })], { date });
  assert.deepEqual(data.relations.map((r) => r.relationId), ["1", "2"]);
  assert.equal(data.relations[0].languageRequirement, "Inglés C1");
  assert.equal(report.missing.length, 1);
  assert.equal(data.university.extractedAt, date);
  assert.deepEqual(report.errors, []);
});

test("febrero: marca los que siguen y no los que faltan; si faltan pocos, se niega", () => {
  const ok = mergePortal(base([rel("1"), rel("2", { february: true })]), [row("1")], { date, february: true, sure: true });
  assert.deepEqual(ok.data.relations.map((r) => r.february), [true, undefined]);
  assert.deepEqual(ok.report.errors, []);
  assert.match(mergePortal(base([rel("1"), rel("2")]), [row("1")], { date, february: true }).report.errors.join(), /solo faltan 1/);
  const many = Array.from({ length: 11 }, (_, n) => rel(String(n + 1)));
  assert.deepEqual(mergePortal(base(many), [row("1")], { date, february: true }).report.errors, []);
  // Una pasada normal quita la marca del curso anterior.
  assert.equal(mergePortal(base([rel("1", { february: true })]), [row("1")], { date }).data.relations[0].february, undefined);
});

test("los nuevos necesitan ciudad y grados conocidos; los de personal (STA) no entran", () => {
  const rows = [row("1"), row("3"), row("4", { Nombre: "OUT - STA - Cuatro" })];
  assert.match(mergePortal(base([rel("1")]), rows, { date }).report.errors.join(), /3: .*ciudad/);
  const { data, report } = mergePortal(base([rel("1")]), rows, { date, cities: { 3: "Milán" } });
  assert.deepEqual(data.relations.map((r) => [r.relationId, r.city, r.degreeIds.join()]), [["1", "Roma", "ade"], ["3", "Milán", "ade"]]);
  assert.equal(report.skipped.length, 1);
  assert.match(mergePortal(base([rel("1")]), [row("1", { Grado: "Grado nuevo" })], { date }).report.errors.join(), /equivalencia/);
});

test("un texto nuevo con un correo no se guarda sin revisarlo", () => {
  const { report } = mergePortal(base([rel("1")]), [row("1", { Observaciones: "Escribe a ana@uni.test" })], { date });
  assert.match(report.errors.join(), /correo/);
  assert.equal(portalText("<a href='https://a.test' target='_blank'>https://a.test</a>"), "https://a.test");
  assert.equal(portalText("."), null);
});

test("una fila por universidad, con sus grados e idiomas juntos", () => {
  const r = (id, university, city, degreeIds, language, extra = {}) => ({ relationId: id, university, city, slug: city.toLowerCase(), agreementType: "Erasmus-SMS", degreeIds, language, ...extra });
  const rows = groupByUniversityRow([
    r("1", "Sapienza", "Roma", ["ade"], "Inglés B2"),
    r("2", "Sapienza", "Roma", ["derecho", "ade"], "inglés b2."),
    r("3", "Sapienza", "Roma", ["psicologia"], "Italiano B1", { february: true }),
    r("4", "Bocconi", "Milán", ["ade"], undefined, { agreementType: "Bilateral studies" }),
  ]);
  assert.deepEqual(rows.map((x) => [x.city, x.university, x.count]), [["Milán", "Bocconi", 1], ["Roma", "Sapienza", 3]]);
  const [bocconi, sapienza] = rows;
  assert.deepEqual(sapienza.degreeIds, ["ade", "derecho", "psicologia"]);
  assert.deepEqual(sapienza.languages, [{ text: "Inglés B2", degreeIds: ["ade", "derecho"] }, { text: "Italiano B1", degreeIds: ["psicologia"] }]);
  assert.equal(sapienza.february, true);
  assert.deepEqual([bocconi.types, bocconi.languages, bocconi.february], [["Bilateral"], [{ text: null, degreeIds: ["ade"] }], false]);
});

test("el filtro de febrero solo deja los marcados", () => {
  const data = base([rel("1", { february: true }), rel("2")]);
  const page = buildUniversityPageData({ entry: { id: "prueba" }, data, mapping: {} });
  assert.equal(page.february, true);
  assert.equal(buildUniversityPageView(page).totals.agreements, 2);
  assert.equal(buildUniversityPageView(page, null, { februaryOnly: true }).totals.agreements, 1);
});
