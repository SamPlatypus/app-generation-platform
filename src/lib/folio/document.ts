import {
  PALETTES,
  RADIUS_PX,
  paletteById,
  slugify,
  sourceLabel,
  type AppSpec,
} from "@/lib/folio/model";

const PROOF_CSS = `
:root { color-scheme: light; }
* { box-sizing: border-box; }
html, body { margin: 0; min-height: 100%; }
body { background: #1c1915; color: #f4efe6; }
button, input { font: inherit; color: inherit; }
button { cursor: pointer; }
button:focus-visible, input:focus-visible { outline: 2px solid var(--p-accent); outline-offset: 2px; }
.proof {
  min-height: 100%;
  background: var(--p-paper, #1c1915);
  color: var(--p-ink, #f4efe6);
  font-family: Georgia, serif;
}
.proof[data-font="serif"] { font-family: "Fraunces", Georgia, serif; }
.proof[data-font="sans"] { font-family: "Outfit", ui-sans-serif, system-ui, sans-serif; }
.proof[data-font="mono"] { font-family: ui-monospace, monospace; }
.proof[data-palette="night"] { color-scheme: dark; }
.proof-wait {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  color: #a89884;
  font-family: "Outfit", ui-sans-serif, system-ui, sans-serif;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 0.75rem;
}
.proof-head { display: flex; gap: 12px; align-items: center; padding: 22px 20px 6px; }
.proof-mark {
  width: 44px; height: 44px; display: grid; place-items: center; flex: none;
  background: var(--p-accent); color: var(--p-on);
  border-radius: var(--p-radius);
  font-weight: 620; letter-spacing: -0.04em; font-size: 1.15rem;
}
.proof-name { margin: 0; font-size: 1.2rem; line-height: 1.15; letter-spacing: -0.03em; font-weight: 620; }
.proof-tag { margin: 3px 0 0; color: var(--p-mute); font-size: 0.9rem; line-height: 1.4; }
.proof-nav { display: flex; gap: 8px; padding: 12px 16px 0; overflow-x: auto; }
.proof-nav button {
  border: 1px solid var(--p-line);
  background: transparent;
  border-radius: 999px;
  padding: 0 14px;
  min-height: 44px;
  font-size: 0.9rem;
  white-space: nowrap;
}
.proof-nav button[aria-current="page"] {
  background: var(--p-ink);
  color: var(--p-paper);
  border-color: var(--p-ink);
}
.proof-main { display: flex; flex-direction: column; gap: 12px; padding: 14px 16px 28px; }
.proof-block {
  background: var(--p-lift);
  border: 1px solid var(--p-line);
  border-radius: var(--p-radius);
  padding: 16px;
  text-align: left;
}
.proof-block.is-selected { outline: 2px solid var(--p-accent); outline-offset: 3px; }
.proof-hero { background: transparent; border-color: transparent; padding: 6px 4px 2px; }
.proof-kicker {
  margin: 0;
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--p-accent);
  font-weight: 600;
}
.proof-hero h2 {
  margin: 8px 0;
  font-size: 2rem;
  line-height: 1.02;
  letter-spacing: -0.03em;
  font-weight: 620;
  text-wrap: balance;
}
.proof-hero p { margin: 0; color: var(--p-mute); line-height: 1.5; text-wrap: pretty; }
.proof-cta, .proof-add-btn {
  margin-top: 14px;
  background: var(--p-accent);
  color: var(--p-on);
  border: none;
  border-radius: var(--p-radius);
  min-height: 44px;
  padding: 0 16px;
  font-weight: 600;
}
.proof-add-btn { margin-top: 0; }
.proof-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
  gap: 8px;
  background: transparent;
  border: none;
  padding: 0;
}
.proof-stat {
  background: var(--p-lift);
  border: 1px solid var(--p-line);
  border-radius: var(--p-radius);
  padding: 12px;
}
.proof-stat b {
  display: block;
  font-size: 1.35rem;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  font-weight: 620;
}
.proof-stat span, .proof-hint, .proof-meta { color: var(--p-mute); }
.proof-stat span { display: block; font-size: 0.78rem; }
.proof-hint { margin: 0 0 8px; font-size: 0.8rem; }
.proof h3 { margin: 0 0 8px; font-size: 1rem; letter-spacing: -0.02em; }
.proof-row {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  width: 100%;
  padding: 10px 0;
  border: none;
  border-top: 1px solid var(--p-line);
  background: transparent;
  text-align: left;
  min-height: 44px;
}
.proof-check {
  width: 22px; height: 22px; margin-top: 1px; border-radius: 6px; flex: none;
  border: 1.5px solid var(--p-mute); background: transparent; display: grid; place-items: center;
}
.proof-check[data-on="true"] { background: var(--p-accent); border-color: var(--p-accent); }
.proof-check[data-on="true"]::after {
  content: "";
  width: 5px; height: 9px;
  border: solid var(--p-on);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) translate(-1px, -1px);
}
.proof-row[data-on="true"] .proof-item-title { text-decoration: line-through; color: var(--p-mute); }
.proof-item-title { display: block; font-weight: 600; }
.proof-meta { display: block; font-size: 0.8rem; }
.proof-add { display: flex; gap: 8px; margin-top: 10px; }
.proof-add input {
  flex: 1; min-height: 44px; min-width: 0;
  border-radius: var(--p-radius);
  border: 1px solid var(--p-line);
  background: var(--p-paper);
  padding: 0 12px;
}
.proof-board { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; }
.proof-col {
  background: color-mix(in srgb, var(--p-ink) 5%, var(--p-paper));
  border-radius: max(4px, calc(var(--p-radius) - 6px));
  padding: 8px;
  min-height: 108px;
}
.proof-col h4 {
  margin: 2px 4px 0;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--p-mute);
}
.proof-card {
  display: block;
  width: 100%;
  margin-top: 8px;
  background: var(--p-lift);
  border: 1px solid var(--p-line);
  border-radius: 10px;
  padding: 10px;
  text-align: left;
  min-height: 44px;
}
.proof-piece b, .proof-card b { display: block; font-weight: 600; }
.proof-empty { margin: 12px 4px; font-size: 0.8rem; color: var(--p-mute); }
.proof-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.proof-chip {
  border: 1px solid var(--p-line);
  background: transparent;
  border-radius: 999px;
  padding: 0 12px;
  min-height: 40px;
  font-size: 0.82rem;
}
.proof-chip[data-on="true"] { background: var(--p-ink); color: var(--p-paper); border-color: var(--p-ink); }
.proof-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.proof-piece {
  text-align: left;
  background: var(--p-paper);
  border: 1px solid var(--p-line);
  border-radius: max(8px, calc(var(--p-radius) - 4px));
  padding: 12px;
  min-height: 92px;
}
.proof-piece[data-on="true"] { outline: 2px solid var(--p-accent); outline-offset: 1px; }
.proof-tagchip {
  display: inline-block;
  margin-bottom: 6px;
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--p-accent);
  font-weight: 600;
}
.proof-note {
  width: 100%;
  text-align: left;
  border: none;
  border-top: 1px solid var(--p-line);
  background: transparent;
  padding: 12px 0;
  min-height: 44px;
}
.proof-note p { margin: 6px 0 0; color: var(--p-mute); line-height: 1.45; }
.proof-when {
  color: var(--p-accent);
  font-variant-numeric: tabular-nums;
  font-size: 0.82rem;
  min-width: 3.2rem;
  font-weight: 600;
}
.proof-slot {
  display: flex;
  gap: 12px;
  width: 100%;
  text-align: left;
  border: none;
  border-top: 1px solid var(--p-line);
  background: transparent;
  padding: 10px 0;
  min-height: 44px;
}
.proof-slot[data-on="true"] { background: color-mix(in srgb, var(--p-accent) 12%, transparent); }
.proof-table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
th {
  text-align: left;
  color: var(--p-mute);
  font-weight: 600;
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 4px;
}
td { padding: 10px 4px; border-top: 1px solid var(--p-line); vertical-align: top; }
.proof[data-density="compact"] .proof-main { gap: 8px; padding-top: 10px; }
.proof[data-density="compact"] .proof-hero h2 { font-size: 1.7rem; }
.proof[data-device="desk"] .proof-head, .proof[data-device="desk"] .proof-main { padding-left: 28px; padding-right: 28px; }
.proof[data-device="desk"] .proof-hero h2 { font-size: 2.7rem; }
.proof[data-device="desk"] .proof-grid { grid-template-columns: repeat(3, 1fr); }
.proof[data-device="desk"] .proof-nav { padding-left: 24px; }
@media (max-width: 420px) {
  .proof-grid { grid-template-columns: 1fr; }
}
`;

const RUNTIME = `
function start(BOOT) {
  var root = document.getElementById("app");
  var spec = null;
  var currentKey = "";
  var stamp = 0;
  var screenIndex = 0;
  var tag = "All";
  var openNote = 0;
  var focusSlot = -1;
  var picked = "";
  var selected = "";

  function keyOf(value) {
    if (!value) return "";
    var copy = JSON.parse(JSON.stringify(value));
    delete copy.revised;
    return JSON.stringify(copy);
  }

  function paletteOf(id) {
    var list = BOOT.palettes;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0];
  }

  function post(msg) {
    if (window.parent && window.parent !== window) {
      var payload = { source: "folio-child" };
      for (var key in msg) payload[key] = msg[key];
      window.parent.postMessage(payload, "*");
    }
  }

  function applyTheme(next) {
    var tone = paletteOf(next.theme.palette);
    var style = root.style;
    style.setProperty("--p-paper", tone.paper);
    style.setProperty("--p-ink", tone.ink);
    style.setProperty("--p-accent", tone.accent);
    style.setProperty("--p-on", tone.onAccent);
    style.setProperty("--p-mute", tone.mute);
    style.setProperty("--p-line", tone.line);
    style.setProperty("--p-lift", tone.lift);
    style.setProperty("--p-radius", BOOT.radius[next.theme.radius] || "14px");
    root.dataset.font = next.theme.font;
    root.dataset.density = next.theme.density;
    root.dataset.palette = next.theme.palette;
    document.body.style.background = tone.paper;
    if (next.name) document.title = next.name;
  }

  function h(tag, props, kids) {
    var node = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (key) {
      var value = props[key];
      if (value == null || value === false) return;
      if (key === "class") node.className = value;
      else if (typeof value === "function") node.addEventListener(key, value);
      else node.setAttribute(key, String(value));
    });
    (kids || []).forEach(function (kid) {
      if (kid == null || kid === false) return;
      node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    });
    return node;
  }

  function screen() {
    return spec.screens[Math.min(screenIndex, spec.screens.length - 1)];
  }

  function findBlock(id) {
    var blocks = screen().blocks;
    for (var i = 0; i < blocks.length; i++) if (blocks[i].id === id) return blocks[i];
    return null;
  }

  function paintSelection() {
    var nodes = root.querySelectorAll("[data-block]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].classList.toggle("is-selected", nodes[i].getAttribute("data-block") === selected);
    }
  }

  function commit() {
    stamp += 1;
    currentKey = keyOf(spec);
    render();
    post({ event: "change", spec: spec, stamp: stamp });
  }

  function accept(data) {
    if (!data || data.source !== "folio-parent" || !data.spec) return;
    var next = data.spec;
    var switched = !spec || spec.id !== next.id;
    if (!switched && typeof data.stamp === "number" && data.stamp < stamp) return;
    if (switched) stamp = data.stamp || 0;
    if (data.device) root.dataset.device = data.device;
    selected = data.selectedBlockId || "";
    applyTheme(next);
    var key = keyOf(next);
    spec = next;
    if (switched || key !== currentKey) {
      currentKey = key;
      if (screenIndex >= spec.screens.length) screenIndex = 0;
      tag = "All";
      render();
    } else {
      paintSelection();
    }
  }

  window.addEventListener("message", function (event) { accept(event.data); });

  function go(index) {
    screenIndex = index;
    tag = "All";
    openNote = 0;
    focusSlot = -1;
    picked = "";
    render();
  }

  function wrap(block, className, kids) {
    return h("section", {
      class: "proof-block " + className + (selected === block.id ? " is-selected" : ""),
      "data-block": block.id,
      click: function (event) {
        var target = event.target;
        if (target.closest && target.closest("button, input, textarea, a, select, label, form")) return;
        post({ event: "select", blockId: block.id, screenId: screen().id });
      }
    }, kids);
  }

  function renderHero(block) {
    return wrap(block, "proof-hero", [
      h("p", { class: "proof-kicker" }, [block.eyebrow]),
      h("h2", null, [block.title]),
      h("p", null, [block.body]),
      h("button", {
        type: "button",
        class: "proof-cta",
        click: function () {
          if (spec.screens.length > 1) go((screenIndex + 1) % spec.screens.length);
          else {
            var next = root.querySelectorAll(".proof-block")[1];
            if (next && next.scrollIntoView) next.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }, [block.cta])
    ]);
  }

  function renderStats(block) {
    return wrap(block, "proof-stats", block.items.map(function (item) {
      return h("div", { class: "proof-stat" }, [
        h("b", null, [item.value]),
        h("span", null, [item.hint ? item.label + " · " + item.hint : item.label])
      ]);
    }));
  }

  function renderChecklist(block) {
    var rows = block.items.map(function (item, index) {
      return h("button", {
        type: "button",
        class: "proof-row",
        "data-on": item.done ? "true" : "false",
        "aria-pressed": item.done ? "true" : "false",
        click: function () {
          var live = findBlock(block.id);
          live.items[index].done = !live.items[index].done;
          commit();
        }
      }, [
        h("span", { class: "proof-check", "data-on": item.done ? "true" : "false", "aria-hidden": "true" }),
        h("span", null, [
          h("span", { class: "proof-item-title" }, [item.title]),
          item.meta ? h("span", { class: "proof-meta" }, [item.meta]) : null
        ])
      ]);
    });
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("div", null, rows),
      h("form", {
        class: "proof-add",
        submit: function (event) {
          event.preventDefault();
          var input = event.target.querySelector("input");
          var title = input.value.trim();
          if (!title) return;
          var live = findBlock(block.id);
          live.items.push({
            id: "i-" + Math.random().toString(36).slice(2, 8),
            title: title.slice(0, 60),
            meta: "Added just now",
            done: false
          });
          if (live.items.length > 8) live.items.shift();
          commit();
        }
      }, [
        h("input", { type: "text", maxlength: "60", placeholder: "Add an item", "aria-label": "New item" }),
        h("button", { class: "proof-add-btn", type: "submit" }, ["Add"])
      ])
    ]);
  }

  function renderBoard(block) {
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("p", { class: "proof-hint" }, ["Tap a card to send it forward."]),
      h("div", { class: "proof-board" }, block.columns.map(function (column, colIndex) {
        var cards = column.cards.map(function (card, cardIndex) {
          return h("button", {
            type: "button",
            class: "proof-card",
            click: function () {
              var live = findBlock(block.id);
              var from = live.columns[colIndex];
              var moving = from.cards.splice(cardIndex, 1)[0];
              var dest = live.columns[(colIndex + 1) % live.columns.length];
              dest.cards.push(moving);
              commit();
            }
          }, [
            h("b", null, [card.title]),
            card.meta ? h("span", { class: "proof-meta" }, [card.meta]) : null
          ]);
        });
        return h("div", { class: "proof-col" }, [
          h("h4", null, [column.title]),
          cards.length ? h("div", null, cards) : h("p", { class: "proof-empty" }, ["Empty"])
        ]);
      }))
    ]);
  }

  function renderCatalog(block) {
    var tags = ["All"];
    block.items.forEach(function (item) {
      if (tags.indexOf(item.tag) === -1) tags.push(item.tag);
    });
    if (tags.indexOf(tag) === -1) tag = "All";
    var visible = block.items.filter(function (item) { return tag === "All" || item.tag === tag; });
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("div", { class: "proof-chips" }, tags.map(function (name) {
        return h("button", {
          type: "button",
          class: "proof-chip",
          "data-on": tag === name ? "true" : "false",
          click: function () { tag = name; render(); }
        }, [name]);
      })),
      visible.length
        ? h("div", { class: "proof-grid" }, visible.map(function (item) {
            return h("button", {
              type: "button",
              class: "proof-piece",
              "data-on": picked === item.id ? "true" : "false",
              click: function () { picked = picked === item.id ? "" : item.id; render(); }
            }, [
              h("span", { class: "proof-tagchip" }, [item.tag]),
              h("b", null, [item.title]),
              item.meta ? h("span", { class: "proof-meta" }, [item.meta]) : null
            ]);
          }))
        : h("p", { class: "proof-hint" }, ["Nothing under that tag."])
    ]);
  }

  function renderNotes(block) {
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("div", null, block.items.map(function (item, index) {
        var open = openNote === index;
        return h("button", {
          type: "button",
          class: "proof-note",
          "aria-expanded": open ? "true" : "false",
          click: function () { openNote = open ? -1 : index; render(); }
        }, [
          h("b", null, [item.title]),
          open ? h("p", null, [item.body]) : null
        ]);
      }))
    ]);
  }

  function renderSchedule(block) {
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("div", null, block.items.map(function (item, index) {
        return h("button", {
          type: "button",
          class: "proof-slot",
          "data-on": focusSlot === index ? "true" : "false",
          click: function () { focusSlot = focusSlot === index ? -1 : index; render(); }
        }, [
          h("span", { class: "proof-when" }, [item.when]),
          h("span", null, [
            h("span", { class: "proof-item-title" }, [item.title]),
            item.detail ? h("span", { class: "proof-meta" }, [item.detail]) : null
          ])
        ]);
      }))
    ]);
  }

  function renderTable(block) {
    return wrap(block, "", [
      h("h3", null, [block.title]),
      h("div", { class: "proof-table-wrap" }, [
        h("table", null, [
          h("thead", null, [h("tr", null, block.columns.map(function (column) { return h("th", null, [column]); }))]),
          h("tbody", null, block.rows.map(function (row) {
            return h("tr", null, row.map(function (cell) { return h("td", null, [cell]); }));
          }))
        ])
      ])
    ]);
  }

  function renderBlock(block) {
    if (block.type === "hero") return renderHero(block);
    if (block.type === "stats") return renderStats(block);
    if (block.type === "checklist") return renderChecklist(block);
    if (block.type === "board") return renderBoard(block);
    if (block.type === "catalog") return renderCatalog(block);
    if (block.type === "notes") return renderNotes(block);
    if (block.type === "schedule") return renderSchedule(block);
    return renderTable(block);
  }

  function render() {
    if (!spec) return;
    var active = screen();
    var mark = (spec.name || "F").trim().charAt(0).toUpperCase() || "F";
    var parts = [
      h("header", { class: "proof-head" }, [
        h("div", { class: "proof-mark", "aria-hidden": "true" }, [mark]),
        h("div", null, [
          h("h1", { class: "proof-name" }, [spec.name]),
          h("p", { class: "proof-tag" }, [spec.tagline])
        ])
      ])
    ];
    if (spec.screens.length > 1) {
      parts.push(h("nav", { class: "proof-nav", "aria-label": "Screens" }, spec.screens.map(function (item, index) {
        return h("button", {
          type: "button",
          "aria-current": index === screenIndex ? "page" : "false",
          click: function () { go(index); }
        }, [item.label]);
      })));
    }
    parts.push(h("main", { class: "proof-main" }, active.blocks.map(renderBlock)));
    root.replaceChildren.apply(root, parts);
  }

  if (BOOT.mode === "embed" && BOOT.spec) {
    spec = BOOT.spec;
    currentKey = keyOf(spec);
    applyTheme(spec);
    var fit = function () {
      root.dataset.device = window.innerWidth < 760 ? "phone" : "desk";
    };
    fit();
    window.addEventListener("resize", fit);
    render();
  } else {
    post({ event: "ready" });
  }
}
`;

function page(mode: "studio" | "embed", spec?: AppSpec): string {
  const boot = JSON.stringify({
    mode,
    spec: spec ?? null,
    palettes: PALETTES,
    radius: RADIUS_PX,
  }).replace(/</g, "\\u003c");
  const title = spec?.name ?? "Folio proof";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,620&family=Outfit:wght@400;500;600&display=swap" />
<style>${PROOF_CSS}</style>
</head>
<body>
<div id="app" class="proof" data-device="phone" data-font="serif" data-density="cozy">
<p class="proof-wait">Waiting for a proof</p>
</div>
<script>
${RUNTIME}
start(${boot});
</script>
</body>
</html>
`;
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&" + "amp;",
    "<": "&" + "lt;",
    ">": "&" + "gt;",
    '"': "&" + "quot;",
    "'": "&" + "#39;",
  };
  return value.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}

export function previewDocument(): string {
  return page("studio");
}

export function standaloneHtml(spec: AppSpec): string {
  return page("embed", spec);
}

export function readmeFor(spec: AppSpec): string {
  const tone = paletteById(spec.theme.palette);
  return [
    `# ${spec.name}`,
    "",
    spec.tagline,
    "",
    `Composed in Folio — ${sourceLabel(spec.source)}.`,
    "",
    "## Brief",
    "",
    spec.brief || "(no brief recorded)",
    "",
    "## Run",
    "",
    "Open `index.html` in a browser. It is the whole app: no install, no build, no server.",
    "",
    "## Files",
    "",
    "- `index.html` — self-contained app",
    "- `spec.json` — name, screens, copy, and theme",
    "- `README.md` — this note",
    "",
    "## Theme",
    "",
    `${tone.name} · ${spec.theme.font} · ${spec.theme.radius} corners · ${spec.theme.density}`,
    "",
    "Change copy in the Folio editor and export again, or edit `spec.json` and rebuild the page from it.",
    "",
  ].join("\n");
}

export type ProjectFile = { path: string; contents: string };

export function projectFiles(spec: AppSpec): ProjectFile[] {
  return [
    { path: "README.md", contents: readmeFor(spec) },
    { path: "index.html", contents: standaloneHtml(spec) },
    { path: "spec.json", contents: `${JSON.stringify(spec, null, 2)}\n` },
  ];
}

export function projectFolder(spec: AppSpec): string {
  return slugify(spec.name);
}
