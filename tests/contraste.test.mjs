// Contraste mínimo WCAG AA (4,5:1) de los colores de texto pequeños, leído del CSS.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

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

// ── Naranja de fondo ──
const cssFiles = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((f) => {
  const url = new URL(f.name + (f.isDirectory() ? "/" : ""), dir);
  return f.isDirectory() ? cssFiles(url) : f.name.endsWith(".css") ? [url] : [];
});

test("texto sobre naranja: --on-primary, nunca blanco", () => {
  for (const orange of ["#F5963A", "#FFC95E"]) check(`--on-primary sobre ${orange}`, LIGHT["--on-primary"], orange);
  for (const url of cssFiles(new URL("../src/", import.meta.url))) {
    for (const [, body] of readFileSync(url, "utf8").matchAll(/\{([^{}]*)\}/g)) {
      if (!/(^|[;\s])background(-color)?:\s*var\(--(gradient-brand|color-primary)\)/.test(body)) continue;
      assert.doesNotMatch(body, /(^|[;\s])color:\s*(#fff(fff)?|white)\b/i, `${url.pathname.split("/").pop()}: texto blanco sobre naranja`);
    }
  }
});

// ── Colores de categoría y de paso usados como texto ──
// En el CSS van como color-mix(in srgb, <color> 50%, var(--text-ink)).
test("colores de categoría y de paso como texto, mezclados con --text-ink", () => {
  const colors = ["ProcesoPage", "LearningAgreementPage", "TiposDeIntercambioPage"]
    .flatMap((page) => [...read(`pages/${page}.jsx`).matchAll(/^\s+color: "(#\w{6})",/gm)].map((m) => m[1]))
    .concat([...read("components/city/NeighborhoodSlider.jsx").match(/const colors = \[([^\]]+)\]/)[1].matchAll(/#\w{6}/g)].map((m) => m[0]))
    .concat([...read("pages/ComparePage.jsx").match(/COL_COLORS = \[([^\]]+)\]/)[1].matchAll(/#\w{6}/g)].map((m) => m[0]));
  assert.ok(colors.length > 20);
  for (const [theme, tokens] of [["claro", LIGHT], ["oscuro", DARK]]) {
    for (const color of new Set(colors)) {
      const [r, g, b] = parse(color);
      const text = `rgba(${over(`rgba(${r},${g},${b},0.5)`, tokens["--text-ink"]).join(",")},1)`;
      for (const bg of ["--color-white", "--color-surface"]) {
        check(`${color} sobre ${bg} (${theme})`, text, tokens[bg]);
        check(`${color} sobre su tinte en ${bg} (${theme})`, text, tokens[bg], `rgba(${r},${g},${b},0.134)`);
      }
    }
  }
});

test("verde de texto y etiquetas de las cabeceras azules", () => {
  for (const bg of ["--color-white", "--color-surface"]) {
    check(`verde sobre ${bg}`, LIGHT["--color-emerald-text"], LIGHT[bg]);
    check(`verde sobre ${bg} (oscuro)`, DARK["--color-emerald-text"], DARK[bg]);
  }
  for (const page of ["ProcesoPage", "BecaErasmusPage", "LearningAgreementPage", "TiposDeIntercambioPage"]) {
    const label = /<SectionLabel color="(#\w{6})">/.exec(read(`pages/${page}.jsx`))[1];
    check(`etiqueta de ${page}`, label, LIGHT["--color-navy"]);
  }
  // La sección oscura de la beca lleva su propia etiqueta.
  const dark = /beca-section--dark">\s*<SectionLabel color="([^"]+)">/.exec(read("pages/BecaErasmusPage.jsx"))[1];
  for (const stop of LIGHT["--gradient-dark"].match(/#\w{6}/g)) check(`etiqueta oscura de la beca sobre ${stop}`, dark, stop);
});

// ── Comparador: la nota global de cada columna va sobre su color ──
test("comparador: nota global legible en las tres columnas", () => {
  const source = read("pages/ComparePage.jsx");
  const badges = [...source.match(/COL_BADGE = \[([\s\S]+?)\n\];/)[1].matchAll(/background: "([^"]+)", color: "([^"]+)"/g)];
  assert.equal(badges.length, 3);
  for (const [, background, color] of badges) {
    for (const stop of background.match(/#\w{6}/g)) check(`nota sobre ${stop}`, color, stop);
  }
  // Los colores de columna no se usan a pelo como texto: para eso está COL_TEXT.
  assert.doesNotMatch(source, /style=\{[^}]*[{ ]color: [^,}]*(COL_COLORS\[|r\.color)/);
});
