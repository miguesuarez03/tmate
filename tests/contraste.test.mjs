// Contraste mínimo WCAG AA (4,5:1) de los colores de texto pequeños, leído del CSS.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");
const css = read("styles/global.css");
const MIN = 4.5;

const block = (selector) => {
  const start = css.indexOf(`\n${selector} {`);
  assert.notEqual(start, -1, `no existe ${selector}`);
  return css.slice(start, css.indexOf("\n}", start));
};
const tokensOf = (text) => Object.fromEntries([...text.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
const LIGHT = tokensOf(block(":root"));
const DARK = { ...LIGHT, ...tokensOf(block(':root[data-theme="dark"]')) };

// "#RRGGBB" o "rgba(r,g,b,a)" → [r, g, b, a]
const parse = (color) => {
  const hex = /^#([0-9a-f]{6})$/i.exec(color);
  if (hex) return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)).concat(1);
  const rgba = /^rgba\(([^)]+)\)$/.exec(color);
  assert.ok(rgba, `color no reconocido: ${color}`);
  return rgba[1].split(",").map(Number);
};
const over = (color, base) => {
  const [r, g, b, a] = parse(color);
  const under = parse(base);
  return [r, g, b].map((v, i) => v * a + under[i] * (1 - a));
};
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** Contraste de `text` sobre `base`, con un tinte semitransparente opcional en medio. */
const contrast = (text, base, tint) => {
  const bg = tint ? `rgba(${over(tint, base).join(",")},1)` : base;
  const [hi, lo] = [luminance(over(text, bg)), luminance(over(bg, bg))].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
};
const check = (label, ...args) => {
  const ratio = contrast(...args);
  assert.ok(ratio >= MIN, `${label}: ${ratio.toFixed(2)}:1`);
};

test("el cálculo da los valores de referencia de WCAG", () => {
  assert.equal(contrast("#000000", "#FFFFFF").toFixed(1), "21.0");
  assert.equal(contrast("#F5963A", "#FFFFFF").toFixed(2), "2.26");
});

for (const [theme, tokens] of [["claro", LIGHT], ["oscuro", DARK]]) {
  test(`textos grises y naranja sobre los fondos de página, en ${theme}`, () => {
    for (const text of ["--color-muted", "--color-slate-light", "--color-primary-text"]) {
      for (const bg of ["--color-white", "--color-surface", "--surface-2"]) {
        check(`${text} sobre ${bg} (${theme})`, tokens[text], tokens[bg]);
      }
    }
  });

  test(`texto naranja sobre su propio tinte, en ${theme}`, () => {
    for (const bg of ["--color-white", "--color-surface"]) {
      check(`tinte sobre ${bg} (${theme})`, tokens["--color-primary-text"], tokens[bg], tokens["--surface-tint-primary"]);
    }
  });
}

test("naranja pequeño sobre el azul de marca: #FFC95E", () => {
  assert.match(read("components/university/University.module.css"), /\.inviteDark \.inviteCta \{ color: #FFC95E; \}/);
  check("#FFC95E sobre --color-navy", "#FFC95E", LIGHT["--color-navy"]);
});

test("textos discretos del pie", () => {
  const footer = /\.footer \{[^}]*background: (#[0-9A-F]{6})/i.exec(css)[1];
  for (const name of ["footer__copy", "footer__independence"]) {
    const color = new RegExp(`\\.${name} \\{[^}]*[ ;]color: (rgba\\([^)]+\\))`).exec(css)[1];
    check(name, color, footer);
  }
});

test("«X en pocas palabras»: texto blanco sobre los degradados de las tarjetas 2 a 4", () => {
  const bento = read("components/city/BentoHighlights.module.css");
  const stops = [...bento.matchAll(/linear-gradient\(135deg, (#\w{6}), (#\w{6})\)/g)].flatMap((m) => [m[1], m[2]]);
  assert.equal(stops.length, 6);
  for (const stop of stops) check(`blanco sobre ${stop}`, "#FFFFFF", stop);
});
