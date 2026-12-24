// Destinos SICUE (España): sin beca Erasmus+ y solo con tu universidad o con el
// filtro «España (SICUE)». Ejecutar con `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CITIES } from "../src/data/cities.js";
import { SICUE } from "../src/data/sicue.js";
import { UNIVERSITY_REGISTRY } from "../src/data/universities/registry.js";
import {
  getAllCities, getAbroadCities, isSicue, isSicueSlug, isErasmusEligible, getProgramLabel, filterByProgram, PROGRAM_FILTERS,
  getErasmusRanking, getErasmusCityCount, getRankingCriteria, getBecaGapForCity, searchCities, getRelatedCities,
  getCitiesGroupedByRegion, getHomeMeta, getCityMeta, getCityBySlug,
} from "../src/lib/cities.js";
import { buildUniversityView } from "../src/lib/universities.js";

const SPAIN = CITIES.filter((c) => c.country === "España").map((c) => c.slug);
const slugs = (list) => list.map((x) => (x.city ?? x).slug);
const hasSpain = (list) => slugs(list).some((s) => SPAIN.includes(s));

test("toda ficha de España es SICUE y ninguna SICUE está fuera de España", () => {
  assert.ok(SPAIN.length > 0);
  for (const c of getAllCities()) {
    assert.equal(isSicue(c), c.country === "España", c.slug);
    assert.equal(isSicueSlug(c.slug), c.country === "España", c.slug);
  }
});

test("SICUE no lleva beca Erasmus+: ni rankings, ni calculadora, ni «te faltan»", () => {
  for (const slug of SPAIN) {
    const city = getAllCities().find((c) => c.slug === slug);
    assert.equal(isErasmusEligible(city), false, slug);
    assert.equal(getProgramLabel(city), "SICUE", slug);
    assert.equal(getBecaGapForCity(slug), null, slug);
  }
  for (const c of getRankingCriteria()) assert.ok(!hasSpain(getErasmusRanking(c.id)), c.id);
  assert.equal(getErasmusCityCount(), getAllCities().filter(isErasmusEligible).length);
});

test("sin universidad, España no sale en el listado, los contadores ni las recomendaciones", () => {
  assert.equal(getAbroadCities().length, getAllCities().length - SPAIN.length);
  assert.ok(!hasSpain(getAbroadCities()));
  assert.ok(!hasSpain(getCitiesGroupedByRegion().flatMap((g) => g.cities)));
  const meta = JSON.stringify(getHomeMeta());
  assert.ok(!meta.includes(`${getAllCities().length} `), meta);
  for (const slug of ["lisboa", "oporto", "bolonia", "covilha"]) assert.ok(!hasSpain(getRelatedCities(getCityBySlug(slug))), slug);
});

test("la búsqueda y el filtro del comparador solo enseñan España si se pide", () => {
  assert.ok(!hasSpain(searchCities("bilbao")));
  assert.deepEqual(slugs(searchCities("bilbao", 6, () => true)), ["bilbao"]);
  assert.ok(PROGRAM_FILTERS.includes("sicue"));
  const all = getAllCities();
  assert.deepEqual(slugs(filterByProgram(all, "sicue")).sort(), [...SPAIN].sort());
  assert.ok(!hasSpain(filterByProgram(all, "erasmus")));
  assert.ok(!hasSpain(filterByProgram(all, "otros")));
});

test("las fichas SICUE se relacionan entre ellas y no hablan de Erasmus", () => {
  for (const slug of SPAIN) {
    const city = getCityBySlug(slug);
    const related = getRelatedCities(city);
    assert.ok(related.length > 0 && related.every((c) => SPAIN.includes((c.city ?? c).slug)), slug);
    const { title, description } = getCityMeta(city);
    assert.doesNotMatch(`${title} ${description}`, /Erasmus/, slug);
    const text = JSON.stringify([city.phrase, city.description, city.highlights, city.tips, city.neighborhoods]);
    assert.doesNotMatch(text, /Erasmus/, slug);
  }
});

test("con su universidad, los destinos SICUE entran como los demás", () => {
  const readJson = (file) => JSON.parse(readFileSync(new URL(`../src/data/universities/${file}`, import.meta.url), "utf8"));
  for (const entry of UNIVERSITY_REGISTRY) {
    const view = buildUniversityView(readJson(entry.file), readJson(`${entry.id}.cities.json`), null, entry);
    for (const [slug, rels] of view.bySlug) {
      if (!isSicueSlug(slug)) continue;
      assert.ok(rels.every((r) => r.countryCode === "ES"), slug);
      assert.ok(view.slugs.has(slug), slug);
    }
    assert.ok([...view.slugs].some(isSicueSlug), entry.id);
  }
});

test("la beca Luisa de Medrano se enlaza a su norma y a su convocatoria", () => {
  assert.match(SICUE.medranoUrl, /^https:\/\/www\.boe\.es\//);
  assert.match(SICUE.medranoCallUrl, /^https:\/\/www\.ciencia\.gob\.es\//);
  assert.match(SICUE.window, /29 de enero al 12 de febrero de 2027/);
});
