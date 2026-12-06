import { templates, exampleReport } from "./plantillas.js";

const main = document.querySelector("main");
const nav = document.querySelector("#nav");
const toggle = document.querySelector("#nav-toggle");
const sources = ["ciudad", "servicios", "actividades", "mundo"];
const groups = {
  "Primeros pasos": ["compass", "Entrada, identidad y primeros controles"],
  "Vida en la ciudad": ["city", "Vivienda, teléfono, ropa y vida cotidiana"],
  "Trabajo y negocios": ["case", "Empleos civiles, empresas y comercio"],
  "Vehículos y talleres": ["car", "Conducción, garajes, carreras y reparación"],
  "Servicios públicos": ["shield", "Gobierno, policía, emergencias y custodia"],
  "Deporte y ocio": ["ball", "Pistas, mesas de juego y tiempo libre"],
  "Actividades clandestinas": [
    "key",
    "Bandas, encargos y juegos de la darknet",
  ],
  "Mundo y soporte": ["map", "Escenarios, objetos y servicios compartidos"],
};
const icons = {
  compass:
    '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.4 5.6L8 16l2.4-5.6z"/>',
  city: '<path d="M3 21h18M5 21V8l7-4v17m0-14 7 3v11M8 11v1m0 3v1m7-3v1m0 3v1"/>',
  case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12c5 3 13 3 18 0m-9 0v3"/>',
  car: '<path d="m4 13 2-6h12l2 6M3 17v-4h18v4M5 17v2m14-2v2M7 14.5h2m6 0h2"/>',
  shield:
    '<path d="M12 3 4 6v5c0 5 3.2 8.3 8 10 4.8-1.7 8-5 8-10V6z"/><path d="m8.5 12 2.4 2.5 4.8-5"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="m12 8 4 3-1.5 4.5h-5L8 11zm0 0V3m4 8 4.7-1.4m-6.2 5.9 2.6 4m-7.6-4-2.8 4M8 11 3.4 9.5"/>',
  key: '<circle cx="8" cy="9" r="4.5"/><path d="m11.5 12.5 7.5 7.5 2-2-2-2 1.5-1.5-2-2-1.5 1.5M7 8h.1"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  keys: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',
  note: '<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h6"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/>',
};
function icon(name, cls = "") {
  return `<svg aria-hidden="true" focusable="false" class="ico ${cls}" viewBox="0 0 24 24">${icons[name] || ""}</svg>`;
}
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const norm = (value) =>
  String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const link = (address, label, cls = "") =>
  `<a href="${esc(address)}" class="${cls}">${esc(label)}</a>`;
const ficha = (id) => `#/sistema/${encodeURIComponent(id)}`;
const findURL = (group, q = "") =>
  "#/sistemas" + queryString({ grupo: group, q });
function queryString(values) {
  const params = new URLSearchParams(
    Object.entries(values).filter(([, v]) => v),
  );
  return params.size ? "?" + params : "";
}
function route() {
  const [path, query = ""] = location.hash.slice(1).split("?");
  return {
    parts: (path || "/").split("/").filter(Boolean),
    params: new URLSearchParams(query),
  };
}
const list = (items, tag = "ul") =>
  `<${tag}>${items.map((s) => `<li>${esc(s)}</li>`).join("")}</${tag}>`;
const block = (title, body) =>
  `<section class="block"><h2>${esc(title)}</h2>${body}</section>`;
const par = (s) => `<p>${esc(s)}</p>`;
const crumb = (title, extra = "") =>
  `<div class="crumb">${link("#/", "Inicio")} <span aria-hidden="true">/</span> ${extra ? `${extra} <span aria-hidden="true">/</span> ` : ""}<span>${esc(title)}</span></div>`;
const page = (title, intro, body, extra = "") =>
  `<div class="wrap page">${crumb(title, extra)}<h1>${esc(title)}</h1>${intro ? `<p class="dek">${esc(intro)}</p>` : ""}${body}</div>`;
const searchField = (id, label, placeholder, value = "") =>
  `<label class="search" for="${id}">${icon("search", "sm")}<span class="sr">${esc(label)}</span><input id="${id}" type="search" placeholder="${esc(placeholder)}" value="${esc(value)}" autocomplete="off"></label>`;
function select(id, label, options, selected) {
  return `<label class="sr" for="${id}">${esc(label)}</label><select class="select" id="${id}">${options.map(([v, t]) => `<option value="${esc(v)}"${selected === v ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
}
function result(s) {
  return `<a class="result" href="${ficha(s.id)}">${icon(groups[s.group]?.[0])}<div><strong>${esc(s.title)}</strong><small>${esc(s.intro)}</small></div>${icon("chev", "arrow sm")}</a>`;
}
let entries = [],
  tests = [],
  testIndex = new Map(),
  controls = [],
  profile = {},
  index = new Map(),
  lookup = new Map(),
  timer;
function toast(message) {
  clearTimeout(timer);
  const box = document.querySelector("#feedback");
  box.textContent = message;
  timer = setTimeout(() => (box.textContent = ""), 3600);
}
toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", String(nav.classList.toggle("open")));
});
document.querySelector(".skip").addEventListener("click", (e) => {
  e.preventDefault();
  main.focus();
  main.scrollIntoView();
});
function home() {
  const cards = Object.entries(groups)
    .map(
      ([name, [symbol, description]]) =>
        `<a class="category-card" href="${findURL(name)}"><span class="glyph">${icon(symbol)}</span><span><strong>${esc(name)}</strong><small>${esc(description)}</small></span>${icon("chev", "arrow sm")}</a>`,
    )
    .join("");
  const quick = (dest, sym, title, detail) =>
    `<a href="${dest}" class="quick">${icon(sym)}<span><strong>${title}</strong><small>${detail}</small></span>${icon("chev", "sm")}</a>`;
  return `<section class="hero"><div class="wrap hero-in"><h1>Guía de la ciudad</h1><p>Encuentra cómo empezar cada actividad de Grand Theft Stories, qué tecla usar y qué deberías ver al probarla.</p><form id="home-search" class="search">${icon("search")}<label for="hero-query" class="sr">Buscar un sistema o una tecla</label><input id="hero-query" type="search" placeholder="Buscar un sistema o una tecla…" autocomplete="off"><button type="submit" aria-label="Buscar">${icon("arrow", "sm")}</button></form></div></section>
 <div class="shortcut-band"><div class="wrap quick-grid">${quick("#/sistema/entrar", "compass", "Cómo entrar", "Acceso y primer personaje")}${quick("#/controles", "keys", "Controles", "Teclas por acción y contexto")}${quick("#/pruebas", "shield", "Probar sistemas", "Pasos e ítems de prueba")}${quick("#/discord", "note", "Plantillas de Discord", "Enseñar, probar y reportar")}</div></div>
 <section class="wrap section"><div class="section-head"><h2>Explora los sistemas</h2>${link("#/sistemas", "Ver el índice completo", "inlink")}</div><div class="index-grid">${cards}</div></section>`;
}
function searchPage(params) {
  const group = params.get("grupo") || "",
    q = params.get("q") || "";
  return page(
    "Índice de sistemas",
    "Busca por actividad, objeto, tecla o nombre del recurso. Cada ficha incluye el recorrido de juego y una prueba que puedes repetir.",
    `<div class="filterbar">${searchField("system-query", "Buscar en los sistemas", "Ej. móvil, llaves, F2…", q)}${select("group-filter", "Categoría", [["", "Todas las categorías"], ...Object.keys(groups).map((g) => [g, g])], group)}</div><div id="systems-output"></div>`,
  );
}
const terms = (value) => norm(value).trim().split(/\s+/).filter(Boolean);
const matches = (search, words) => words.every((w) => search.includes(w));
function systemResults() {
  const q = document.querySelector("#system-query").value,
    g = document.querySelector("#group-filter").value,
    words = terms(q);
  const resource = profile.recursos.find((name) => name === q.trim());
  const found = entries.filter(
    (s) =>
      (!g || s.group === g) &&
      (resource
        ? s.resources.includes(resource)
        : matches(index.get(s.id), words)),
  );
  const priority = (s) => (norm(s.title).includes(norm(q).trim()) ? 0 : 1);
  if (words.length)
    found.sort(
      (a, b) =>
        priority(a) - priority(b) || a.title.localeCompare(b.title, "es"),
    );
  const groupRows = (name, rows) =>
    rows.length
      ? `${name ? `<h2 class="section-label">${esc(name)}</h2>` : ""}<div class="result-list">${rows.map(result).join("")}</div>`
      : "";
  const dest = "#/sistemas" + queryString({ grupo: g, q });
  history.replaceState(null, "", dest);
  document.querySelector("#systems-output").innerHTML =
    `<p class="count" role="status">${found.length} ${found.length === 1 ? "ficha" : "fichas"}${g ? " en " + esc(g) : ""}.</p>` +
    (found.length
      ? words.length || g
        ? groupRows("", found)
        : Object.keys(groups)
            .map((name) =>
              groupRows(
                name,
                found.filter((s) => s.group === name),
              ),
            )
            .join("")
      : `<div class="empty"><p>No hay fichas que coincidan. Prueba con un solo término o cambia de categoría.</p><a class="inlink" href="#/sistemas">Restablecer búsqueda</a></div>`);
}
function detail(s) {
  const peers = entries.filter(
    (e) => e.id !== s.id && e.resources.some((r) => s.resources.includes(r)),
  );
  const links = peers
    .slice(0, 7)
    .map((e) => `<li>${link(ficha(e.id), e.title)}</li>`)
    .join("");
  const evidence = s.evidence
    ? par(s.evidence)
    : par(
        "El perfil incluye esta función. Falta registrar este recorrido con un jugador en FiveM.",
      );
  return page(
    s.title,
    s.intro,
    `<div class="detail-grid"><article class="article">
 ${block("Quién puede usarlo", par(s.who))}${block("Dónde empezar", par(s.start))}${block("Paso a paso", list(s.steps, "ol"))}
 ${block("Controles", list(s.controls))}${block("Si algo falla", par(s.issues) + link("#/discord/error", "Abrir la plantilla de error", "inlink"))}
 ${block("Prueba en FiveM", `<p class="meta">Los participantes necesitan una cuenta admitida y los roles de juego indicados. Las acciones administrativas corresponden al <a href="#/staff">equipo de staff</a>.</p><h3>Preparación</h3>${par(s.test.setup)}<h3>Pasos de prueba</h3>${list(s.test.steps, "ol")}<h3>Resultado observable</h3>${par(s.test.expect)}<h3>Al terminar</h3>${par(s.test.cleanup)}<div class="btnrow">${link("#/discord/prueba", "Abrir la plantilla de prueba", "btn")}</div>`)}
 </article><aside><section class="panel"><div class="chip">${s.evidence ? "Observación en FiveM" : "Prueba de jugador pendiente"}</div><h2>Qué se ha comprobado</h2>${evidence}</section>
 <section class="panel"><h2>En esta ficha</h2><p class="meta">${esc(s.resources.join(" · "))}</p>${links ? `<h3>Sistemas relacionados</h3><ul>${links}</ul>` : ""}<div class="btnrow">${link(findURL(s.group), "Volver a " + s.group, "inlink")}</div></section></aside></div>`,
    link(findURL(s.group), s.group),
  );
}
function controlPage(params) {
  const q = params.get("q") || "",
    mode = params.get("gesto") || "";
  return page(
    "Índice de controles",
    "Consulta la tecla inicial, cuándo se usa y si debes pulsarla o mantenerla. En Ajustes → Asignación de teclas → FiveM puedes revisar tus asignaciones actuales.",
    `<div class="notice"><p><strong>La misma tecla cambia de función según lo que estés haciendo.</strong> Por ejemplo, E abre una interacción en la calle. Desde la pantalla de herido, mantener E solicita la reaparición cuando esté disponible.</p></div><div class="filterbar">${searchField("control-query", "Buscar un control", "Ej. E, radio, mantener, cinturón…", q)}${select(
      "gesture-filter",
      "Gesto",
      [
        ["", "Todos los gestos"],
        ["pulsar", "Pulsar"],
        ["mantener", "Mantener"],
        ["otros", "Otros gestos"],
      ],
      mode,
    )}</div><div id="control-output"></div>`,
  );
}
function controlResults() {
  const q = document.querySelector("#control-query").value,
    g = document.querySelector("#gesture-filter").value,
    w = terms(q);
  const category = (r) =>
    norm(r.gesture).startsWith("mantener")
      ? "mantener"
      : norm(r.gesture) === "pulsar"
        ? "pulsar"
        : "otros";
  const rows = controls.filter(
    (r) =>
      (!g || category(r) === g) && matches(norm(Object.values(r).join(" ")), w),
  );
  const fichaControls = (s) =>
    s.controls.filter((c) => {
      const description = norm(c);
      const hold = /manten|mantenid|mantener|suelta|soltar/.test(description);
      const press = /pulsa|pulsar|pulsacion|toca/.test(description);
      return (
        (!g ||
          (g === "mantener"
            ? hold
            : g === "pulsar"
              ? press
              : !hold && !press)) &&
        matches(norm(s.title + " " + s.resources.join(" ") + " " + c), w)
      );
    });
  const fichas = entries.filter((s) => fichaControls(s).length);
  history.replaceState(null, "", "#/controles" + queryString({ q, gesto: g }));
  document.querySelector("#control-output").innerHTML =
    `<p class="count" role="status">${rows.length} asignaciones y ${fichas.length} fichas con controles de contexto.</p><div class="control-list">${rows.map((r) => `<div class="keyrow"><div class="key"><kbd>${esc(r.key)}</kbd><small>${esc(r.gesture)}</small></div><div><h3>${esc(r.context)}</h3><p>${esc(r.action)}</p><small>${r.remap === "FiveM" ? "Reasignable en FiveM" : esc(r.remap)}</small></div></div>`).join("")}</div>` +
    (fichas.length
      ? `<h2 class="section-label">Controles dentro de cada sistema</h2><div class="control-list">${fichas.map((s) => `<details class="panel"><summary>${esc(s.title)}</summary>${list(fichaControls(s))}${link(ficha(s.id), "Ver recorrido", "inlink")}</details>`).join("")}</div>`
      : "") +
    (!rows.length && !fichas.length
      ? '<p class="empty">Ningún control coincide. Prueba el nombre del sistema o cambia el gesto.</p>'
      : "");
}
const kinds = { ilegal: "Ilegales", legal: "Legales" };
const restricted = (name) =>
  ["money", "black_money"].includes(name) || /^(WEAPON_|ammo-)/.test(name);
const give = (it) => `/daritem #TUHASH ${it.name} ${it.qty || 1}`;
const giveNote = `<div class="notice"><p><strong>Cómo darse los ítems.</strong> Un miembro del staff con permiso de objetos escribe <code>/daritem #HASH objeto cantidad</code> (alias <code>/giveitem</code>). El objetivo es el <code>#hash</code> del personaje o <code>Nombre_Apellido</code>, nunca el id. Tu #hash aparece en el menú del jugador (F12); el staff también lo ve con <code>/hash Nombre_Apellido</code>. El dinero (<code>money</code>, <code>black_money</code>), las armas (<code>WEAPON_…</code>) y la munición (<code>ammo-…</code>) solo los da un administrador. Desde la consola, <code>/additem id objeto cantidad</code> (requiere <code>group.admin</code>). En los ejemplos, cambia <code>#TUHASH</code> por el tuyo.</p><p>Si aún no tienes acceso, conecta y pide al staff que apruebe tu código de solicitud.</p></div>`;
const copyBtn = (text) =>
  `<button class="btn mini" type="button" data-cmd="${esc(text)}" aria-label="Copiar ${esc(text)}">${icon("copy", "sm")}</button>`;
const when = (t) => (t.novedad ? ` · Novedad ${t.novedad.slice(0, 5)}` : "");
function testCard(t) {
  return `<a class="result" href="#/prueba/${encodeURIComponent(t.id)}">${icon(t.kind === "ilegal" ? "key" : "shield")}<div><strong>${esc(t.title)}</strong><small>${esc(t.system)} · ${t.items.length} ${t.items.length === 1 ? "ítem" : "ítems"}${when(t)}${t.estado === "en pruebas" ? " · en pruebas" : ""}${t.sinVerificar.length ? " · con puntos sin verificar" : ""}</small></div>${icon("chev", "arrow sm")}</a>`;
}
function testsPage(params) {
  return page(
    "Cómo probar cada sistema",
    "Requisitos, ítems con su nombre interno, comando para dártelos, pasos numerados, resultado esperado y qué revisar si falla. Legales e ilegales.",
    `${giveNote}<div class="filterbar">${searchField("test-query", "Buscar una prueba", "Ej. atraco, taladro, MDT, golf…", params.get("q") || "")}${select("kind-filter", "Tipo", [["", "Legales e ilegales"], ["ilegal", "Ilegales"], ["legal", "Legales"], ["novedad", "Solo novedades"]], params.get("tipo") || "")}</div><p>${link("#/objetos", "Tabla de ítems de prueba por sistema", "inlink")} · ${link("#/pruebas?tipo=novedad", "Novedades del 5 y 6 de diciembre", "inlink")}</p><div id="tests-output"></div>`,
  );
}
function testResults() {
  const q = document.querySelector("#test-query").value,
    k = document.querySelector("#kind-filter").value,
    w = terms(q);
  const found = tests.filter(
    (t) =>
      (!k || (k === "novedad" ? t.novedad : t.kind === k)) &&
      matches(testIndex.get(t.id), w),
  );
  history.replaceState(null, "", "#/pruebas" + queryString({ q, tipo: k }));
  const out = Object.keys(kinds)
    .map((kind) => {
      const rows = found.filter((t) => t.kind === kind);
      const systems = [...new Set(rows.map((t) => t.system))];
      return rows.length
        ? `<h2 class="section-label">${kinds[kind]}</h2>` +
            systems
              .map(
                (sys) =>
                  `<h3 class="sub-label">${esc(sys)}</h3><div class="result-list">${rows
                    .filter((t) => t.system === sys)
                    .map(testCard)
                    .join("")}</div>`,
              )
              .join("")
        : "";
    })
    .join("");
  document.querySelector("#tests-output").innerHTML =
    `<p class="count" role="status">${found.length} ${found.length === 1 ? "prueba" : "pruebas"}.</p>` +
    (out ||
      `<div class="empty"><p>No hay pruebas que coincidan.</p><a class="inlink" href="#/pruebas">Restablecer búsqueda</a></div>`);
}
function itemRows(items) {
  return `<div class="item-table">${items
    .map(
      (it) =>
        `<div class="item-row"><div><code>${esc(it.name)}</code><small>${esc(it.label)}${it.why ? " · " + rich(it.why) : ""}${it.verified ? "" : ' · <span class="warn">sin verificar</span>'}${restricted(it.name) ? " · solo administrador" : ""}</small></div><div class="cmd"><code>${esc(give(it))}</code>${copyBtn(give(it))}</div></div>`,
    )
    .join("")}</div>`;
}
// Los textos de las pruebas marcan el código entre comillas invertidas.
const rich = (v) => esc(v).replace(/`([^`]+)`/g, "<code>$1</code>");
const richList = (items, tag = "ul") =>
  `<${tag}>${items.map((v) => `<li>${rich(v)}</li>`).join("")}</${tag}>`;
function testDetail(t) {
  // Recursos compartidos por casi todo: no sirven para relacionar fichas.
  const shared = ["rp_inventory", "rp_minigames", "ox_target", "ox_lib", "rp_core"];
  const own = t.resources.filter((r) => !shared.includes(r));
  const peers = entries.filter((e) => e.resources.some((r) => own.includes(r)));
  return page(
    t.title,
    `${t.kind === "ilegal" ? "Ilegal" : "Legal"} · ${t.system}`,
    `<div class="detail-grid"><article class="article">
 ${block("Requisitos", richList(t.requisitos))}
 ${block("Ítems necesarios", t.items.length ? itemRows(t.items) + `<p class="meta">Pide estos ítems a un miembro del staff. ${link("#/objetos", "Ver todos los ítems", "inlink")}</p>` : par("Esta prueba no necesita ítems."))}
 ${t.commands.length ? block("Comandos útiles", `<ul>${t.commands.map((c) => `<li><code>${esc(c)}</code></li>`).join("")}</ul>`) : ""}
 ${block("Pasos de la prueba", richList(t.pasos, "ol"))}
 ${block("Resultado esperado", `<p>${rich(t.esperado)}</p>`)}
 ${block("Si falla, revisa", richList(t.siFalla) + link("#/discord/error", "Abrir la plantilla de error", "inlink"))}
 </article><aside>${t.estado ? `<section class="panel"><div class="chip">Novedad ${esc(t.novedad)}</div><p class="meta">${t.estado === "publicado en ZAP" ? "Publicada en el servidor de pruebas ZAP. Falta confirmar el recorrido en FiveM." : "Todavía en pruebas: puede no estar disponible en ZAP."}</p></section>` : ""}${t.sinVerificar.length ? `<section class="panel"><div class="chip">Sin verificar</div><h2>Puntos sin confirmar</h2>${richList(t.sinVerificar)}</section>` : `<section class="panel"><div class="chip">Verificado en el código</div><p>Los nombres de ítems y comandos de esta ficha se han comprobado en el código del servidor. Falta confirmar el recorrido en FiveM.</p></section>`}
 <section class="panel"><h2>Recursos</h2><p class="meta">${esc(t.resources.join(" · "))}</p>${peers.length ? `<h3>Fichas de la guía</h3><ul>${peers
   .slice(0, 6)
   .map((e) => `<li>${link(ficha(e.id), e.title)}</li>`)
   .join(
     "",
   )}</ul>` : ""}<div class="btnrow">${link("#/pruebas", "Volver a las pruebas", "inlink")}</div></section></aside></div>`,
    link("#/pruebas", "Pruebas"),
  );
}
function itemsPage(params) {
  return page(
    "Ítems de prueba",
    "Todos los ítems que piden las pruebas, agrupados por sistema, con el comando listo para copiar.",
    `${giveNote}<div class="filterbar">${searchField("item-query", "Buscar un ítem", "Ej. lockpick, ganzúa, fichas…", params.get("q") || "")}${select("item-kind", "Tipo", [["", "Legales e ilegales"], ["ilegal", "Ilegales"], ["legal", "Legales"]], params.get("tipo") || "")}</div><div id="items-output"></div>`,
  );
}
function itemResults() {
  const q = document.querySelector("#item-query").value,
    k = document.querySelector("#item-kind").value,
    w = terms(q);
  history.replaceState(null, "", "#/objetos" + queryString({ q, tipo: k }));
  const systems = new Map();
  for (const t of tests) {
    if (k && t.kind !== k) continue;
    for (const it of t.items) {
      if (!matches(norm([it.name, it.label, it.why, t.title, t.system].join(" ")), w))
        continue;
      const sys = systems.get(t.system) || new Map();
      if (!sys.has(it.name)) sys.set(it.name, { ...it, tests: [] });
      sys.get(it.name).tests.push(t);
      systems.set(t.system, sys);
    }
  }
  let total = 0;
  const html = [...systems]
    .map(([sys, items]) => {
      total += items.size;
      return `<h2 class="section-label">${esc(sys)}</h2><div class="item-table">${[
        ...items.values(),
      ]
        .map(
          (it) =>
            `<div class="item-row"><div><code>${esc(it.name)}</code><small>${esc(it.label)}${it.verified ? "" : ' · <span class="warn">sin verificar</span>'}${restricted(it.name) ? " · solo administrador" : ""} · ${it.tests.map((t) => link("#/prueba/" + encodeURIComponent(t.id), t.title)).join(", ")}</small></div><div class="cmd"><code>${esc(give(it))}</code>${copyBtn(give(it))}</div></div>`,
        )
        .join("")}</div>`;
    })
    .join("");
  document.querySelector("#items-output").innerHTML =
    `<p class="count" role="status">${total} ${total === 1 ? "ítem" : "ítems"} en ${systems.size} ${systems.size === 1 ? "sistema" : "sistemas"}.</p>` +
    (html ||
      `<div class="empty"><p>Ningún ítem coincide.</p><a class="inlink" href="#/objetos">Restablecer búsqueda</a></div>`);
}
function staff() {
  return page(
    "Pruebas de staff",
    "Una prueba documenta lo que un personaje pudo hacer en FiveM y lo que vio la otra persona al mismo tiempo.",
    `<div class="guide">
 <section class="notice"><h2>Quién puede participar</h2><p>Cualquier jugador con cuenta admitida puede probar las acciones disponibles para su personaje. El propietario, Laurodrix (laurodrixz) y PaleNewt0897 tienen acceso administrativo completo al panel de txAdmin y al juego. La aprobación en la whitelist permite entrar como jugador. Las credenciales y los identificadores privados del staff se entregan por separado. Ser policía, sanitario, jefe de empresa o anfitrión de una partida concede los permisos de juego que recoge cada ficha.</p></section>
 <h2>Aprobar una solicitud de entrada</h2><p>El perfil utiliza la lista de acceso nativa de txAdmin en modo <strong>Approved License</strong>. El jugador intenta conectar y pasa en privado a staff el código que muestra txAdmin. Un administrador localiza esa solicitud en <strong>Allowlist</strong> del panel, comprueba que corresponde al jugador y, cuando proceda, la aprueba. Después le indica que vuelva a conectar con la misma cuenta.</p><h2>Preparar la sesión</h2><ol><li>Abre la ficha del sistema y su sección «Prueba en FiveM». Elige un caso concreto y coordina quién actúa, quién recibe la acción y quién graba.</li><li>Reúne los roles, objetos y saldo de prueba indicados. Si hace falta habilitar un rol o crear material con herramientas de staff, ese paso corresponde a un administrador.</li><li>Anota el lugar, la hora con zona horaria, el estado inicial, la tecla efectiva y lo que debe observar cada participante. Usa personajes y objetos de ensayo.</li></ol>
 <h2>Ejecutar y registrar</h2><ol><li>Haz el recorrido de la ficha. Observa el efecto en cada extremo de la interacción, incluido qué pasa al cancelar o al intentarlo desde un rol sin acceso.</li><li>Compara el resultado con la señal observable de la ficha. Si solo se llegó a abrir el menú, registra ese alcance y deja pendiente el resto.</li><li>Si falla, conserva los pasos previos, el enlace al vídeo oculto, su minuto y segundo y la frecuencia. Un reporte de acceso también se puede preparar desde esta web.</li></ol>
 <h2>Dejar limpia la prueba</h2><p>Sigue el cierre específico de la ficha. Devuelve los objetos prestados, retira lo colocado, termina servicios o partidas y registra los cambios persistentes de ensayo. Si el cierre exige permisos de staff, encárgalo a un administrador.</p>
 <div class="btnrow">${link("#/sistemas", "Elegir un sistema", "btn primary")}${link("#/discord/prueba", "Plantilla de prueba", "btn")}</div></div>`,
  );
}
function discord(target) {
  const video = new URL("assets/ejemplo-ventanilla.mp4", document.baseURI).href;
  const example = exampleReport(video);
  const entry = (id, t) =>
    `<section id="template-${id}" class="template panel"><header><div><small class="meta">${esc(t.audience)}</small><h2>${esc(t.title)}</h2></div><button class="btn primary" type="button" data-copy="${id}">${icon("copy", "sm")} Copiar Markdown</button></header><details${target === id ? " open" : ""}><summary>Leer la plantilla</summary><pre class="copy-source">${esc(t.text)}</pre></details></section>`;
  return page(
    "Plantillas para Discord",
    "Copia el Markdown, pégalo en Discord y sustituye los campos entre corchetes. Puedes reportar un problema de acceso aunque todavía no hayas entrado en FiveM.",
    `<div class="guide"><div class="notice"><p>Las pruebas de juego requieren cuenta admitida. Las acciones administrativas corresponden al <a href="#/staff">equipo de staff</a>. Cualquier persona puede copiar estas plantillas y comunicar un fallo.</p></div></div>${Object.entries(
      templates,
    )
      .map(([id, t]) => entry(id, t))
      .join("")}
 <section class="guide" id="video-ayuda"><h2>Cómo compartir el vídeo del fallo</h2><ol><li>Graba los pasos previos, la acción y su resultado. Anota el minuto y el segundo exactos. Oculta credenciales, códigos de solicitud y datos personales, incluidos los que aparezcan en notificaciones o se oigan en la grabación.</li><li>Sube el vídeo a YouTube. En la visibilidad elige <strong>Oculto</strong> o <strong>No listado</strong>, según el idioma de la interfaz, y guarda el cambio.</li><li>Copia el enlace del vídeo. Ábrelo en una ventana de incógnito, sin iniciar sesión. Reprodúcelo y salta al minuto indicado. Si pide acceso o inicio de sesión, revisa la visibilidad o las restricciones del vídeo antes de enviarlo.</li><li>Pega la dirección completa en «Vídeo del fallo» y el tiempo en «Minuto:segundo exacto». Un reporte completo incluye ambos campos.</li></ol><p>${link("https://support.google.com/youtube/answer/157177?hl=es", "Ayuda oficial de YouTube sobre visibilidad", "inlink")}</p></section>
 <section class="template panel"><header><div><small class="meta">Simulación didáctica</small><h2>Ejemplo de un reporte completo</h2></div><button class="btn" type="button" data-copy="ejemplo">${icon("copy", "sm")} Copiar ejemplo</button></header><p>En 00:08 el aviso sigue visible después de pulsar E. El clip recrea un caso ficticio para mostrar cómo documentarlo.</p><video controls preload="metadata" playsinline aria-label="Simulación con rótulos del fallo en la ventanilla"><source src="assets/ejemplo-ventanilla.mp4" type="video/mp4"></video>${link(video, "Abrir el vídeo del ejemplo", "inlink")}<details><summary>Leer el reporte de ejemplo</summary><pre class="copy-source">${esc(example)}</pre></details></section>`,
  );
}
function coverage() {
  const rows = profile.recursos
    .map((name) => {
      const refs = entries.filter((s) => s.resources.includes(name));
      return `<div class="profile-row"><code>${esc(name)}</code>${link(findURL("", name), `${refs.length} ${refs.length === 1 ? "ficha" : "fichas"}`)}</div>`;
    })
    .join("");
  return page(
    "Cobertura del perfil",
    "Inventario comprobado el 6 de diciembre de 2026 en el perfil activo de ZAP y en el listado que anunciaba FiveM.",
    `<div class="guide"><section class="notice"><p><strong>${profile.recursos.length} recursos del perfil · ${entries.length} fichas.</strong> Un recurso puede incluir varias actividades. Los modelos y servicios compartidos aparecen en las fichas donde se aprecia su efecto.</p></section>
 <h2>Cómo leer la evidencia</h2><p>«Observación en FiveM» indica un recorrido o un paso documentado con un personaje. Consulta en la ficha el alcance, la fecha o el perfil observado. «Prueba de jugador pendiente» señala lo que aún necesita esa comprobación. La presencia de un recurso en el servidor solo confirma que ese recurso se anuncia.</p><p>El inventario también anunciaba ${esc(profile.servicios.join(" y "))}, dos servicios de FiveM adicionales al conjunto de ${profile.recursos.length}.</p></div><h2 class="section-label">Recursos y fichas</h2><div class="twocol">${rows}</div>`,
  );
}
async function copyTemplate(id, button) {
  const value =
    id === "ejemplo"
      ? exampleReport(
          new URL("assets/ejemplo-ventanilla.mp4", document.baseURI).href,
        )
      : templates[id]?.text;
  if (!value) return;
  try {
    await navigator.clipboard.writeText(value);
    toast("Markdown copiado. Ya puedes pegarlo en Discord.");
  } catch {
    const section = button.closest("section");
    let box = section.querySelector("textarea");
    if (!box) {
      box = document.createElement("textarea");
      box.className = "manual-copy";
      box.readOnly = true;
      box.setAttribute("aria-label", "Markdown para copiar manualmente");
      section.append(box);
    }
    box.value = value;
    box.focus();
    box.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {}
    toast(
      ok
        ? "Markdown copiado."
        : "Texto seleccionado. Usa la opción Copiar del dispositivo.",
    );
  }
}
function render() {
  clearTimeout(timer);
  document.querySelector("#feedback").textContent = "";
  const { parts, params } = route();
  const [screen = "", id] = parts;
  const current =
    screen === "sistema" ? "sistemas" : screen === "prueba" ? "pruebas" : screen;
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  for (const a of nav.querySelectorAll("a")) {
    a.removeAttribute("aria-current");
    if (a.hash === "#/" + current) a.setAttribute("aria-current", "page");
  }
  if (!screen) main.innerHTML = home();
  else if (screen === "sistemas") main.innerHTML = searchPage(params);
  else if (screen === "controles") main.innerHTML = controlPage(params);
  else if (screen === "staff") main.innerHTML = staff();
  else if (screen === "discord") main.innerHTML = discord(id);
  else if (screen === "cobertura") main.innerHTML = coverage();
  else if (screen === "pruebas") main.innerHTML = testsPage(params);
  else if (screen === "objetos") main.innerHTML = itemsPage(params);
  else if (screen === "prueba" && tests.some((t) => t.id === id))
    main.innerHTML = testDetail(tests.find((t) => t.id === id));
  else if (screen === "sistema" && lookup.has(id))
    main.innerHTML = detail(lookup.get(id));
  else
    main.innerHTML = page(
      "Página no encontrada",
      "Esta dirección no corresponde a una ficha del catálogo.",
      link("#/sistemas", "Volver al índice", "btn"),
    );
  if (screen === "sistemas") {
    systemResults();
    document
      .querySelector("#system-query")
      .addEventListener("input", systemResults);
    document
      .querySelector("#group-filter")
      .addEventListener("change", systemResults);
  }
  if (screen === "controles") {
    controlResults();
    document
      .querySelector("#control-query")
      .addEventListener("input", controlResults);
    document
      .querySelector("#gesture-filter")
      .addEventListener("change", controlResults);
  }
  if (screen === "pruebas") {
    testResults();
    document.querySelector("#test-query").addEventListener("input", testResults);
    document.querySelector("#kind-filter").addEventListener("change", testResults);
  }
  if (screen === "objetos") {
    itemResults();
    document.querySelector("#item-query").addEventListener("input", itemResults);
    document.querySelector("#item-kind").addEventListener("change", itemResults);
  }
  document.title =
    main.querySelector("h1").textContent + " · Grand Theft Stories";
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  if (screen === "discord" && Object.hasOwn(templates, id ?? ""))
    document.querySelector("#template-" + id)?.scrollIntoView();
}
main.addEventListener("submit", (e) => {
  if (e.target.id !== "home-search") return;
  e.preventDefault();
  location.hash = findURL(
    "",
    document.querySelector("#hero-query").value.trim(),
  );
});
main.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-copy]");
  if (b) copyTemplate(b.dataset.copy, b);
  const c = e.target.closest("button[data-cmd]");
  if (c)
    navigator.clipboard.writeText(c.dataset.cmd).then(
      () => toast("Comando copiado: " + c.dataset.cmd),
      () => toast("No se pudo copiar. Selecciona el comando a mano."),
    );
});
async function loadJSON(name) {
  const resp = await fetch("data/" + name + ".json");
  if (!resp.ok) throw Error("catalogue unavailable");
  return resp.json();
}
async function init() {
  try {
    const loaded = await Promise.all(
      [...sources, "controles", "perfil", "pruebas"].map(loadJSON),
    );
    tests = loaded.pop();
    testIndex = new Map(
      tests.map((t) => [
        t.id,
        norm(
          [
            t.title,
            t.system,
            t.kind,
            ...t.resources,
            ...t.requisitos,
            ...t.items.flatMap((i) => [i.name, i.label]),
            ...t.commands,
            ...t.pasos,
          ].join(" "),
        ),
      ]),
    );
    entries = loaded.slice(0, sources.length).flat();
    controls = loaded.at(-2);
    profile = loaded.at(-1);
    lookup = new Map(entries.map((s) => [s.id, s]));
    index = new Map(
      entries.map((s) => [
        s.id,
        norm(
          [
            s.title,
            s.group,
            s.intro,
            s.who,
            s.start,
            s.issues,
            ...s.resources,
            ...s.steps,
            ...s.controls,
            ...controls
              .filter((c) => s.resources.includes(c.resource))
              .map((c) => c.key),
            s.test.setup,
            ...s.test.steps,
            s.test.expect,
            s.test.cleanup,
          ].join(" "),
        ),
      ]),
    );
    window.addEventListener("hashchange", render);
    render();
  } catch {
    main.innerHTML = page(
      "El catálogo no ha cargado",
      "Revisa la conexión y vuelve a cargar la página.",
      `<button class="btn primary" id="retry">Volver a intentar</button>`,
    );
    document
      .querySelector("#retry")
      .addEventListener("click", init, { once: true });
  }
}
init();
