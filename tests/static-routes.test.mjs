import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath, URL } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const readPage = (path) => readFileSync(join(dist, path), "utf8");
const home = readPage("index.html");
const gallery = readPage("galeria/index.html");
const tradition = readPage("tradicion/index.html");
const styles = readdirSync(join(dist, "_astro"))
  .filter((path) => path.endsWith(".css"))
  .map((path) => readFileSync(join(dist, "_astro", path), "utf8"))
  .join("\n");

test("the home page has the agreed headline, counter, and action hierarchy", () => {
  assert.match(home, /Despidamos el año\. Encendamos lo nuevo\./);
  assert.match(home, /Monigotes/);
  assert.match(home, /Año Nuevo en Ecuador/);
  assert.match(home, /Crear mi monigote/);
  assert.match(home, /Ver todos los monigotes/);
  assert.match(home, /class="tradition-link" href="\/tradicion\/"/);
});

test("scene views use navigable anchors with visible active states", () => {
  assert.match(home, /id="torre"/);
  assert.match(home, /id="calle"/);
  assert.match(home, /href="#torre"/);
  assert.match(home, /href="#calle"/);
  assert.match(styles, /#calle:target/);
});

test("the gallery and tradition have direct, static routes", () => {
  assert.match(home, /href="\/\?vista=galeria"/);
  assert.match(home, /new URLSearchParams\(window\.location\.search\)/);
  assert.match(gallery, /Todos los monigotes/);
  assert.match(home, /href="\/tradicion\/"/);
  assert.match(tradition, /La tradición/);
  assert.match(home, /<noscript>/);
});

test("information panels use native popovers and provide tradition details", () => {
  assert.match(home, /id="creation-panel" popover="auto"/);
  assert.match(home, /id="tradition-panel" popover="auto"/);
  assert.match(home, /popovertargetaction="hide"/);
  assert.match(tradition, /despedir lo vivido/);
});

test("responsive styles cover phone layouts, landscape, and safe areas", () => {
  assert.match(styles, /@media \(width<=620px\)/);
  assert.match(
    styles,
    /@media \(height<=520px\) and \(orientation:landscape\)/,
  );
  assert.match(styles, /env\(safe-area-inset-bottom/);
  assert.match(styles, /min-height:44px/);
  assert.match(styles, /min-height:48px/);
  assert.match(styles, /pointer-events:none/);
});
