// Etiquetas de la cabecera, buscadores y precio del Deutschland-Ticket.
import { test } from "node:test";
import assert from "node:assert/strict";
import { CITIES } from "../src/data/cities.js";
import { COASTAL_CITIES } from "../src/data/coastalCities.js";
import {
  getMoodTagKeys, getScoreMap, SOCIAL_TAG_MIN, normalizeForSearch,
  searchCities, findBestCityMatch, getOfficialTransport, getCityBySlug,
} from "../src/lib/cities.js";

const tagsOf = (slug) => getMoodTagKeys(CITIES.find((c) => c.slug === slug));
const slugs = (list) => list.map((c) => c.slug);

test("«Cerca del mar»: ni ciudades de interior ni de lago; la costa sí", () => {
  for (const slug of ["austin", "colonia", "chicago", "milwaukee"]) assert.ok(!tagsOf(slug).includes("playa"), slug);
  for (const slug of ["napoles", "venecia", "copenhague", "oslo", "sidney", "portsmouth", "abiyan", "cagliari"]) {
    assert.ok(tagsOf(slug).includes("playa"), slug);
  }
});

test("la lista de ciudades con mar: todos los slugs existen y todas enseñan la etiqueta", () => {
  for (const slug of COASTAL_CITIES) {
    assert.ok(CITIES.some((c) => c.slug === slug), `no existe: ${slug}`);
    // La cabecera enseña como mucho 5 etiquetas: que esta no se quede fuera.
    assert.ok(tagsOf(slug).includes("playa"), slug);
  }
});

test("«Gran vida social» solo desde la nota mínima", () => {
  for (const city of CITIES) {
    if (!getMoodTagKeys(city).includes("fiesta")) continue;
    assert.ok(getScoreMap(city.slug).vida_social.score >= SOCIAL_TAG_MIN, city.slug);
  }
  assert.ok(!tagsOf("fianarantsoa").includes("fiesta"));
});

test("los buscadores no distinguen tildes", () => {
  assert.equal(findBestCityMatch("paris").slug, "paris");
  assert.equal(findBestCityMatch("munich").slug, "munich");
  assert.equal(normalizeForSearch(" Múnich "), "munich");
});

test("un país saca todas sus ciudades, las más populares primero, y no abre ninguna", () => {
  for (const country of ["Italia", "Francia", "Malta"]) {
    const found = searchCities(country, 3);
    const all = CITIES.filter((c) => c.country === country);
    assert.deepEqual(slugs(found).sort(), slugs(all).sort(), country);
    assert.deepEqual(found.map((c) => c.erasmus), found.map((c) => c.erasmus).sort((a, b) => b - a), country);
    assert.equal(findBestCityMatch(country), null, country);
  }
});

test("las erratas se siguen tolerando: «rama» da Roma", () => {
  assert.equal(findBestCityMatch("rama").slug, "roma");
});

test("con «Mi universidad», lo que no está entre tus destinos no se cambia por otra cosa", () => {
  const sinFrancia = (slug) => getCityBySlug(slug).country !== "Francia";
  assert.deepEqual(searchCities("Francia", 3, sinFrancia), []);
  assert.deepEqual(searchCities("roma", 3, (slug) => slug !== "roma").filter((c) => !normalizeForSearch(c.name).includes("roma")), []);
});

test("Deutschland-Ticket: 63 € hasta el 31-12-2026 y 66,80 € desde el 01-01-2027", () => {
  const city = getCityBySlug("rosenheim");
  assert.equal(getOfficialTransport(city, new Date(2026, 11, 31, 23, 59)).amount, 63);
  assert.equal(getOfficialTransport(city, new Date(2027, 0, 1)).amount, 66.8);
  // Sin fecha (primer render y prerender), el precio no depende del día.
  assert.equal(getOfficialTransport(city).amount, 63);
});
