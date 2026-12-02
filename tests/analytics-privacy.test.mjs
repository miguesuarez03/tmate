// Analítica: no se envían parámetros de la URL. Ejecutar con `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { redactAnalyticsEvent, stripUrlParams } from "../src/lib/analyticsPrivacy.js";

test("quita la query y el hash, deja la ruta", () => {
  assert.equal(
    stripUrlParams("https://mabroad.es/ciudades?q=mi%20pueblo&pais=it#lista"),
    "https://mabroad.es/ciudades",
  );
  assert.equal(stripUrlParams("https://mabroad.es/comparar/lisboa-vs-oporto"), "https://mabroad.es/comparar/lisboa-vs-oporto");
});

test("conserva el resto del evento y no rompe con URLs raras", () => {
  const ev = { type: "pageview", url: "https://mabroad.es/beca-erasmus?origen=Sevilla" };
  assert.deepEqual(redactAnalyticsEvent(ev), { type: "pageview", url: "https://mabroad.es/beca-erasmus" });
  assert.equal(stripUrlParams("no-es-url"), "no-es-url");
  assert.equal(redactAnalyticsEvent(null), null);
});
