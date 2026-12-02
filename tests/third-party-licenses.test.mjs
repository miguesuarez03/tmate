import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildLicensesText, OUT } from "../scripts/third-party-licenses.mjs";

// El archivo publicado tiene que coincidir con package-lock.json: si se añade o
// actualiza una dependencia, hay que relanzar `npm run licenses`.
test("public/licencias-terceros.txt está al día con package-lock.json", () => {
  const current = readFileSync(OUT, "utf8").replace(/\r\n/g, "\n");
  assert.equal(current, buildLicensesText(), "Ejecuta npm run licenses y commitea el resultado");
});

test("las licencias que lo exigen llevan su texto y aviso de copyright", () => {
  const text = buildLicensesText();
  for (const name of ["react", "react-router", "@vercel/speed-insights", "@fontsource/fraunces", "world-atlas", "country-flag-icons"]) {
    assert.match(text, new RegExp(`^${name.replace(/[/.]/g, "\\$&")} \\S+\\nLicencia: `, "m"), `${name} no está`);
  }
  assert.match(text, /Copyright/);
  assert.doesNotMatch(text, /^@types\//m, "los tipos de TypeScript no llegan a la web");
});
