import test from "node:test";
import assert from "node:assert/strict";
import { readFresh } from "../src/hooks/useStoredState.js";

const DAY = 24 * 60 * 60 * 1000;
const now = Date.UTC(2026, 11, 3);

test("borrador con caducidad: dentro del plazo se recupera", () => {
  assert.equal(readFresh({ value: { nombre: "A" }, savedAt: now - 6 * DAY }, 7 * DAY, now), true);
});

test("borrador con caducidad: pasado el plazo, sin fecha o con fecha futura se descarta", () => {
  assert.equal(readFresh({ value: {}, savedAt: now - 8 * DAY }, 7 * DAY, now), false);
  assert.equal(readFresh({ nombre: "formato antiguo, sin fecha" }, 7 * DAY, now), false);
  assert.equal(readFresh({ value: {}, savedAt: now + DAY }, 7 * DAY, now), false);
  assert.equal(readFresh(null, 7 * DAY, now), false);
});
