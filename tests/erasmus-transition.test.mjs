// Destinos que entran en Erasmus+ en el curso 2027-28: Reino Unido y Suiza.
// `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  getAllCities, isErasmusEligible, getErasmusTransition, getProgramLabel, filterByProgram, getErasmusRanking,
  rankCities,
} from "../src/lib/cities.js";
import { buildUniversityView, isBilateralOnly } from "../src/lib/universities.js";
import { getUniversityEntry } from "../src/data/universities/registry.js";
import { GROUP1, GROUP2, GROUP3, JOINED_2027 } from "../src/data/becaGroups.js";
import { CITY_COORDS } from "../src/lib/cityCoords.js";

const CITIES = getAllCities();
const isUK = (c) => c.country.includes("Reino Unido");
const isCH = (c) => c.country === "Suiza";

test("Reino Unido: Erasmus+ desde 2027-28", () => {
  const uk = CITIES.filter(isUK);
  assert.ok(uk.length >= 7, `solo ${uk.length} ciudades británicas`);
  for (const c of uk) {
    assert.equal(c.programType, "erasmus", c.slug);
    assert.ok(isErasmusEligible(c), c.slug);
    assert.deepEqual([c.erasmusFrom, c.erasmusUntil], ["2027-28", undefined], c.slug);
    assert.equal(getErasmusTransition(c).label, "Erasmus+ desde 2027-28");
    assert.equal(getProgramLabel(c), "Erasmus+ desde 2027-28");
  }
});

test("Suiza: Erasmus+ en 2027-28, sin prometer más cursos", () => {
  const ch = CITIES.filter(isCH);
  assert.deepEqual(ch.map((c) => c.slug).sort(), ["basilea", "berna", "brugg", "ginebra", "lausana", "zurich"]);
  for (const c of ch) {
    assert.ok(isErasmusEligible(c), c.slug);
    assert.deepEqual([c.erasmusFrom, c.erasmusUntil], ["2027-28", "2027-28"], c.slug);
    assert.equal(getErasmusTransition(c).label, "Erasmus+ en 2027-28");
    assert.equal(getProgramLabel(c), "Erasmus+ en 2027-28");
  }
});

test("solo Reino Unido y Suiza están en transición; el resto, sin etiqueta", () => {
  for (const c of CITIES.filter((c) => !isUK(c) && !isCH(c))) {
    assert.equal(getErasmusTransition(c), null, c.slug);
    assert.equal(getProgramLabel(c), isErasmusEligible(c) ? "Erasmus+" : c.programType === "sicue" ? "SICUE" : "Bilateral", c.slug);
  }
});

test("Reino Unido y Suiza entran en los rankings y en el filtro Erasmus+", () => {
  const erasmus = filterByProgram(CITIES, "erasmus");
  const otros = filterByProgram(CITIES, "otros");
  for (const is of [isUK, isCH]) assert.ok(erasmus.some(is) && !otros.some(is));
  // El ranking completo (sin el corte del top 20) incluye a todas.
  const all = rankCities("nota", { cities: CITIES.filter(isErasmusEligible) });
  for (const is of [isUK, isCH]) assert.equal(all.filter((r) => is(r.city)).length, CITIES.filter(is).length);
  assert.ok(getErasmusRanking("nota", 500).some((r) => isCH(r.city)));
});

test("los tres grupos del SEPIE no se pisan y cubren a los que entran en 2027", () => {
  const all = [...GROUP1, ...GROUP2, ...GROUP3];
  assert.equal(new Set(all).size, all.length);
  for (const c of JOINED_2027) assert.ok(GROUP1.includes(c), c);
});

test("Loyola: Ginebra y Zúrich son bilaterales (sin beca Erasmus+); Brugg tiene de los dos", () => {
  const read = (f) => JSON.parse(readFileSync(new URL(`../src/data/universities/${f}`, import.meta.url), "utf8"));
  const view = buildUniversityView(read("loyola.json"), read("loyola.cities.json"), null, getUniversityEntry("loyola"));
  const bilateral = (slug) => isBilateralOnly(view.bySlug.get(slug));
  for (const slug of ["ginebra", "zurich"]) {
    assert.equal(bilateral(slug), true, slug);
    const city = CITIES.filter((c) => c.slug === slug);
    assert.deepEqual(filterByProgram(city, "erasmus", bilateral), []);
    assert.deepEqual(filterByProgram(city, "otros", bilateral), city);
  }
  assert.equal(bilateral("brugg"), false);
  assert.equal(isBilateralOnly([]), false);
});

test("la calculadora de beca tiene coordenadas de todos los destinos Erasmus+", () => {
  const missing = CITIES.filter(isErasmusEligible).filter((c) => !CITY_COORDS[c.slug]).map((c) => c.slug);
  assert.deepEqual(missing, []);
});

test("con Loyola, los rankings con beca dejan fuera los destinos solo bilaterales", () => {
  const read = (f) => JSON.parse(readFileSync(new URL(`../src/data/universities/${f}`, import.meta.url), "utf8"));
  const view = buildUniversityView(read("loyola.json"), read("loyola.cities.json"), null, getUniversityEntry("loyola"));
  const include = (slug) => view.slugs.has(slug) && !isBilateralOnly(view.bySlug.get(slug));
  const slugs = getErasmusRanking("nota", Infinity, include).map((r) => r.city.slug);
  assert.ok(slugs.length > 0);
  for (const slug of ["ginebra", "zurich", "londres"]) assert.ok(!slugs.includes(slug), slug);
  assert.ok(slugs.includes("brugg"));
});
