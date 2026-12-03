import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { templates, exampleReport } from "../plantillas.js";

const json = async (name) =>
  JSON.parse(
    await readFile(
      new URL("../data/" + name + ".json", import.meta.url),
      "utf8",
    ),
  );
const [profile, controls, ...parts] = await Promise.all(
  ["perfil", "controles", "ciudad", "servicios", "actividades", "mundo"].map(
    json,
  ),
);
const entries = parts.flat();
const known = new Set(profile.recursos),
  covered = new Set(),
  ids = new Set();
assert.equal(known.size, 97, "Revisar el catálogo al cambiar el perfil");
assert.deepEqual(profile.servicios, ["hardcap", "monitor"]);
const text = (value, name) =>
  assert.ok(typeof value === "string" && value.trim().length > 0, name);
const texts = (value, name) => {
  assert.ok(Array.isArray(value) && value.length > 0, name);
  for (const v of value) text(v, name);
};
for (const entry of entries) {
  const { id, resources } = entry;
  assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(!ids.has(id), "Identificador repetido: " + id);
  ids.add(id);
  for (const key of ["title", "group", "intro", "who", "start", "issues"])
    text(entry[key], id + " " + key);
  for (const key of ["resources", "steps", "controls"])
    texts(entry[key], id + " " + key);
  for (const key of ["setup", "expect", "cleanup"])
    text(entry.test[key], id + " " + key);
  texts(entry.test.steps, id + " prueba");
  for (const res of resources) {
    assert.ok(known.has(res), "Recurso fuera del perfil: " + res);
    covered.add(res);
  }
}
assert.deepEqual(
  [...known].filter((v) => !covered.has(v)),
  [],
  "Faltan recursos en la guía",
);
assert.ok(ids.has("entrar"));
for (const row of controls) {
  assert.ok(known.has(row.resource), row.resource);
  for (const name of ["context", "key", "gesture", "action", "remap"])
    text(row[name], name);
}
for (const [id, t] of Object.entries(templates)) {
  assert.ok(t.text.length < 2000, "Plantilla demasiado larga: " + id);
  assert.ok(t.text.startsWith("**"));
}
const exampleURL = "https://guia.example/assets/ejemplo-ventanilla.mp4";
const example = exampleReport(exampleURL);
assert.ok(
  example.includes(exampleURL) &&
    example.includes("00:08") &&
    example.length < 2000,
);
for (const label of [
  "Sistema",
  "Fecha",
  "zona horaria",
  "Rol",
  "condiciones iniciales",
  "Pasos exactos",
  "Resultado esperado",
  "Resultado observado",
  "Frecuencia",
  "Impacto",
  "Versión",
  "Vídeo del fallo (obligatorio)",
  "Minuto:segundo",
  "incógnito",
])
  assert.ok(
    templates.error.text.includes(label),
    "Falta en la plantilla: " + label,
  );
console.log(
  `${entries.length} fichas válidas, ${covered.size}/${known.size} recursos, ${controls.length} controles y 3 plantillas con ejemplo.`,
);
