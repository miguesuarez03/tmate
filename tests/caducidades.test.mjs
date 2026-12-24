// npm run caducidades: qué fechas entiende y qué deja fuera. `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { findDates, scan } from "../scripts/caducidades.mjs";

const ends = (text) => findDates(text).map((d) => d.end.toISOString().slice(0, 10));
const today = new Date("2026-12-24T00:00:00Z");
const hits = (text, days = 30) => scan(text, { today, days }).map((r) => r.text);

test("entiende las formas de escribir una fecha", () => {
  assert.deepEqual(ends("hasta el 31 de diciembre de 2026"), ["2026-12-31"]);
  assert.deepEqual(ends("desde el 1-7-2026"), ["2026-07-01"]);
  assert.deepEqual(ends("en obras hasta finales de febrero de 2027"), ["2027-02-28"]);
  assert.deepEqual(ends("tarifas que cambian en enero de 2027"), ["2027-01-01"]);
  assert.deepEqual(ends("ficha 2025/26 y curso 2026-27"), ["2026-08-31", "2027-08-31"]);
  assert.deepEqual(ends("Otoño de 2026 desde el 17 de agosto"), ["2026-12-21"]);
  assert.deepEqual(ends("63 €/mes en 2026"), ["2026-12-31"]);
});

test("un año suelto que no es plazo ni precio no es una fecha", () => {
  assert.deepEqual(ends("abierto en 2023, inscrito en 2019"), []);
});

test("lista lo pasado y lo que caduca en 30 días, no lo que queda lejos ni lo estable", () => {
  assert.equal(hits("Abono a mitad de precio hasta el 2 de diciembre de 2026").length, 1);
  assert.equal(hits("Tarifas congeladas hasta el 10 de enero de 2027").length, 1);
  assert.equal(hits("Tarifas congeladas hasta marzo de 2027").length, 0);
  assert.equal(hits("unos 980 € al cambio del BCE del 26-11-2026").length, 0);
  assert.equal(hits("  // hasta diciembre de 2026").length, 0);
});
