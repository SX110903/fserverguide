import "./check.mjs";
import { mkdir, copyFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
const files = [
  "index.html",
  "app.js",
  "plantillas.js",
  "styles.css",
  ...["perfil", "controles", "ciudad", "servicios", "actividades", "mundo", "pruebas"].map(
    (name) => "data/" + name + ".json",
  ),
  ...[
    "icon.svg",
    "los-santos.webp",
    "ejemplo-ventanilla.mp4",
    "manrope-latin-wght-normal.woff2",
    "barlow-condensed-latin-800-normal.woff2",
    "manrope-license.txt",
    "barlow-license.txt",
  ].map((name) => "assets/" + name),
];
for (const name of files) {
  const dest = new URL("dist/" + name, root);
  await mkdir(new URL(".", dest), { recursive: true });
  await copyFile(new URL(name, root), dest);
}
console.log("Guía estática preparada en dist/.");
