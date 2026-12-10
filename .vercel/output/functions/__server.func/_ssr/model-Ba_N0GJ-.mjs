//#region node_modules/.nitro/vite/services/ssr/assets/model-Ba_N0GJ-.js
var PALETTE_IDS = [
	"press",
	"night",
	"tide",
	"bloom",
	"field",
	"slate"
];
var PALETTES = [
	{
		id: "press",
		name: "Press",
		paper: "#f6f1e7",
		ink: "#1c1612",
		accent: "#c2412d",
		onAccent: "#fff7f4",
		mute: "#7d6a5c",
		line: "#e4d8c8",
		lift: "#fffaf3"
	},
	{
		id: "night",
		name: "Night desk",
		paper: "#12141a",
		ink: "#ece7df",
		accent: "#e7a23a",
		onAccent: "#1a1408",
		mute: "#9aa0ad",
		line: "#2c313c",
		lift: "#1c2029"
	},
	{
		id: "tide",
		name: "Tide",
		paper: "#eef3f1",
		ink: "#10211e",
		accent: "#0f766e",
		onAccent: "#f3fffc",
		mute: "#5c726c",
		line: "#d4e3dd",
		lift: "#f7fbf9"
	},
	{
		id: "bloom",
		name: "Bloom",
		paper: "#fbf6f7",
		ink: "#2a1520",
		accent: "#be3a6a",
		onAccent: "#fff7f8",
		mute: "#8a6874",
		line: "#f0dde3",
		lift: "#fffafb"
	},
	{
		id: "field",
		name: "Field",
		paper: "#f3f5ea",
		ink: "#1a2314",
		accent: "#3f6b12",
		onAccent: "#f7ffef",
		mute: "#66725a",
		line: "#e0e4d0",
		lift: "#fafbf4"
	},
	{
		id: "slate",
		name: "Slate",
		paper: "#f4f6f8",
		ink: "#101820",
		accent: "#1d4ed8",
		onAccent: "#f8fafc",
		mute: "#64748b",
		line: "#e2e8ee",
		lift: "#ffffff"
	}
];
var RADIUS_PX = {
	sharp: "4px",
	soft: "14px",
	pill: "22px"
};
var BLOCK_LABEL = {
	hero: "Hero",
	stats: "Stats",
	checklist: "Checklist",
	board: "Board",
	catalog: "Catalog",
	notes: "Notes",
	schedule: "Schedule",
	table: "Table"
};
var BLOCK_TYPES = [
	"hero",
	"stats",
	"checklist",
	"board",
	"catalog",
	"notes",
	"schedule",
	"table"
];
var seq = 0;
function nid(prefix) {
	seq += 1;
	return `${prefix}-${seq.toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
function paletteById(id) {
	return PALETTES.find((p) => p.id === id) ?? PALETTES[0];
}
function isRecord(v) {
	return !!v && typeof v === "object" && !Array.isArray(v);
}
function clip(v, fallback, max) {
	if (typeof v !== "string") return fallback;
	const t = v.replace(/\s+/g, " ").trim();
	if (!t) return fallback;
	return t.slice(0, max);
}
function asArray(v) {
	return Array.isArray(v) ? v : [];
}
function keepId(v, prefix) {
	if (typeof v === "string" && /^[a-zA-Z0-9_-]{1,48}$/.test(v)) return v;
	return nid(prefix);
}
function oneOf(v, allowed, fallback) {
	return typeof v === "string" && allowed.includes(v) ? v : fallback;
}
function blankBlock(type) {
	switch (type) {
		case "hero": return {
			id: nid("b"),
			type,
			eyebrow: "New",
			title: "A clear promise.",
			body: "Say what this screen is for, in one or two sentences.",
			cta: "Continue"
		};
		case "stats": return {
			id: nid("b"),
			type,
			items: [
				{
					label: "Open",
					value: "12",
					hint: "this week"
				},
				{
					label: "Done",
					value: "7",
					hint: "kept"
				},
				{
					label: "Waiting",
					value: "3",
					hint: "still"
				}
			]
		};
		case "checklist": return {
			id: nid("b"),
			type,
			title: "To do",
			items: [
				{
					id: nid("i"),
					title: "First thing",
					meta: "Start here",
					done: false
				},
				{
					id: nid("i"),
					title: "Second thing",
					meta: "Then this",
					done: false
				},
				{
					id: nid("i"),
					title: "Third thing",
					meta: "If there is time",
					done: true
				}
			]
		};
		case "board": return {
			id: nid("b"),
			type,
			title: "Board",
			columns: [
				{
					id: nid("c"),
					title: "Ready",
					cards: [{
						id: nid("k"),
						title: "First card",
						meta: "Just in"
					}]
				},
				{
					id: nid("c"),
					title: "Doing",
					cards: [{
						id: nid("k"),
						title: "In motion",
						meta: "Now"
					}]
				},
				{
					id: nid("c"),
					title: "Done",
					cards: []
				}
			]
		};
		case "catalog": return {
			id: nid("b"),
			type,
			title: "Catalog",
			items: [
				{
					id: nid("i"),
					title: "First piece",
					meta: "A short note",
					tag: "New"
				},
				{
					id: nid("i"),
					title: "Second piece",
					meta: "Where it came from",
					tag: "Kept"
				},
				{
					id: nid("i"),
					title: "Third piece",
					meta: "Why it matters",
					tag: "New"
				},
				{
					id: nid("i"),
					title: "Fourth piece",
					meta: "A detail to remember",
					tag: "Rare"
				}
			]
		};
		case "notes": return {
			id: nid("b"),
			type,
			title: "Notes",
			items: [{
				id: nid("i"),
				title: "First note",
				body: "Write the thing you do not want to lose."
			}, {
				id: nid("i"),
				title: "Second note",
				body: "A line worth keeping nearby."
			}]
		};
		case "schedule": return {
			id: nid("b"),
			type,
			title: "Plan",
			items: [
				{
					id: nid("i"),
					when: "08:00",
					title: "Open",
					detail: "Set the day"
				},
				{
					id: nid("i"),
					when: "12:30",
					title: "Middle",
					detail: "A short pause"
				},
				{
					id: nid("i"),
					when: "16:00",
					title: "Close",
					detail: "Leave it tidy"
				}
			]
		};
		case "table": return {
			id: nid("b"),
			type,
			title: "Register",
			columns: [
				"Name",
				"Detail",
				"Status"
			],
			rows: [
				[
					"First row",
					"A detail",
					"Open"
				],
				[
					"Second row",
					"Another",
					"Held"
				],
				[
					"Third row",
					"Last one",
					"Done"
				]
			]
		};
	}
}
function normalizeHero(raw, id) {
	return {
		id,
		type: "hero",
		eyebrow: clip(raw.eyebrow, "Overview", 32),
		title: clip(raw.title, "Untitled", 80),
		body: clip(raw.body, "Describe what this screen is for.", 320),
		cta: clip(raw.cta, "Continue", 28)
	};
}
function normalizeStats(raw, id) {
	const items = asArray(raw.items).slice(0, 4).map((item) => {
		const row = isRecord(item) ? item : {};
		return {
			label: clip(row.label, "Label", 22),
			value: clip(row.value, "—", 12),
			hint: clip(row.hint, "", 28)
		};
	}).filter((item) => item.label);
	while (items.length < 2) items.push({
		label: "Open",
		value: "0",
		hint: ""
	});
	return {
		id,
		type: "stats",
		items
	};
}
function normalizeChecklist(raw, id) {
	const items = asArray(raw.items).slice(0, 8).map((item) => {
		const row = isRecord(item) ? item : {};
		return {
			id: keepId(row.id, "i"),
			title: clip(row.title, "Item", 60),
			meta: clip(row.meta, "", 48),
			done: row.done === true
		};
	});
	if (!items.length) items.push({
		id: nid("i"),
		title: "First item",
		meta: "",
		done: false
	});
	return {
		id,
		type: "checklist",
		title: clip(raw.title, "List", 40),
		items
	};
}
function normalizeBoard(raw, id) {
	let columns = asArray(raw.columns).slice(0, 4).map((col) => {
		const row = isRecord(col) ? col : {};
		const cards = asArray(row.cards).slice(0, 6).map((card) => {
			const c = isRecord(card) ? card : {};
			return {
				id: keepId(c.id, "k"),
				title: clip(c.title, "Card", 48),
				meta: clip(c.meta, "", 40)
			};
		});
		return {
			id: keepId(row.id, "c"),
			title: clip(row.title, "Column", 22),
			cards
		};
	});
	if (columns.length < 2) {
		const fresh = blankBlock("board");
		if (fresh.type === "board") columns = fresh.columns;
	}
	return {
		id,
		type: "board",
		title: clip(raw.title, "Board", 40),
		columns
	};
}
function normalizeCatalog(raw, id) {
	const items = asArray(raw.items).slice(0, 8).map((item) => {
		const row = isRecord(item) ? item : {};
		return {
			id: keepId(row.id, "i"),
			title: clip(row.title, "Piece", 48),
			meta: clip(row.meta, "", 72),
			tag: clip(row.tag, "Note", 16)
		};
	});
	if (!items.length) {
		const fresh = blankBlock("catalog");
		if (fresh.type === "catalog") return {
			...fresh,
			id,
			title: clip(raw.title, fresh.title, 40)
		};
	}
	return {
		id,
		type: "catalog",
		title: clip(raw.title, "Catalog", 40),
		items
	};
}
function normalizeNotes(raw, id) {
	const items = asArray(raw.items).slice(0, 6).map((item) => {
		const row = isRecord(item) ? item : {};
		return {
			id: keepId(row.id, "i"),
			title: clip(row.title, "Note", 48),
			body: clip(row.body, "A line worth keeping.", 280)
		};
	});
	if (!items.length) items.push({
		id: nid("i"),
		title: "Note",
		body: "A line worth keeping."
	});
	return {
		id,
		type: "notes",
		title: clip(raw.title, "Notes", 40),
		items
	};
}
function normalizeSchedule(raw, id) {
	const items = asArray(raw.items).slice(0, 8).map((item) => {
		const row = isRecord(item) ? item : {};
		return {
			id: keepId(row.id, "i"),
			when: clip(row.when, "09:00", 16),
			title: clip(row.title, "Block", 48),
			detail: clip(row.detail, "", 80)
		};
	});
	if (!items.length) items.push({
		id: nid("i"),
		when: "09:00",
		title: "Start",
		detail: ""
	});
	return {
		id,
		type: "schedule",
		title: clip(raw.title, "Plan", 40),
		items
	};
}
function normalizeTable(raw, id) {
	let columns = asArray(raw.columns).map((c) => clip(c, "", 22)).filter(Boolean).slice(0, 4);
	if (columns.length < 2) columns = ["Name", "Detail"];
	const width = columns.length;
	const rows = asArray(raw.rows).slice(0, 8).map((row) => {
		const cells = Array.isArray(row) ? row : [];
		return columns.map((_, i) => clip(cells[i], "—", 40));
	});
	if (!rows.length) rows.push(columns.map(() => "—"));
	return {
		id,
		type: "table",
		title: clip(raw.title, "Register", 40),
		columns,
		rows: rows.map((r) => r.slice(0, width))
	};
}
function normalizeBlock(raw) {
	if (!isRecord(raw)) return null;
	const type = oneOf(raw.type, BLOCK_TYPES, "hero");
	const id = keepId(raw.id, "b");
	switch (type) {
		case "hero": return normalizeHero(raw, id);
		case "stats": return normalizeStats(raw, id);
		case "checklist": return normalizeChecklist(raw, id);
		case "board": return normalizeBoard(raw, id);
		case "catalog": return normalizeCatalog(raw, id);
		case "notes": return normalizeNotes(raw, id);
		case "schedule": return normalizeSchedule(raw, id);
		case "table": return normalizeTable(raw, id);
	}
}
function normalizeSpec(input, meta) {
	const root = isRecord(input) ? input : {};
	const themeRaw = isRecord(root.theme) ? root.theme : {};
	const screens = asArray(root.screens).slice(0, 3).map((screen) => {
		const row = isRecord(screen) ? screen : {};
		const blocks = asArray(row.blocks).slice(0, 6).map(normalizeBlock).filter((b) => b !== null);
		return {
			id: keepId(row.id, "s"),
			label: clip(row.label, "Home", 18),
			blocks
		};
	}).filter((screen) => screen.blocks.length > 0);
	if (!screens.length) throw new Error("The composer returned an empty app.");
	const brief = clip(meta.brief, clip(root.brief, "", 1200), 1200);
	return {
		id: meta.id ?? keepId(root.id, "app"),
		name: clip(root.name, "Untitled app", 32),
		tagline: clip(root.tagline, brief.slice(0, 90) || "A working proof.", 100),
		brief,
		source: meta.source,
		revised: typeof root.revised === "number" && root.revised >= 0 ? Math.floor(root.revised) : 0,
		theme: {
			palette: oneOf(themeRaw.palette, PALETTE_IDS, "press"),
			font: oneOf(themeRaw.font, [
				"serif",
				"sans",
				"mono"
			], "serif"),
			radius: oneOf(themeRaw.radius, [
				"sharp",
				"soft",
				"pill"
			], "soft"),
			density: oneOf(themeRaw.density, ["cozy", "compact"], "cozy")
		},
		screens
	};
}
function blockSummary(block) {
	switch (block.type) {
		case "hero": return block.title;
		case "stats": return block.items.map((item) => item.label).join(" · ");
		case "checklist": return `${block.items.length} items`;
		case "board": return block.columns.map((col) => col.title).join(" · ");
		case "catalog": return `${block.items.length} pieces`;
		case "notes": return `${block.items.length} notes`;
		case "schedule": return `${block.items.length} times`;
		case "table": return block.columns.join(" · ");
	}
}
function withScreen(spec, screenId, fn) {
	return {
		...spec,
		screens: spec.screens.map((screen) => screen.id === screenId ? fn(screen) : screen)
	};
}
function moveItem(list, index, dir) {
	const nextIndex = index + dir;
	if (nextIndex < 0 || nextIndex >= list.length) return list;
	const next = list.slice();
	const [item] = next.splice(index, 1);
	next.splice(nextIndex, 0, item);
	return next;
}
function slugify(name) {
	return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "folio-app";
}
function sourceLabel(source) {
	switch (source) {
		case "grok": return "Composed with Grok";
		case "device": return "Composed on this device";
		case "specimen": return "Specimen";
	}
}
//#endregion
export { blockSummary as a, normalizeSpec as c, sourceLabel as d, withScreen as f, blankBlock as i, paletteById as l, PALETTES as n, moveItem as o, RADIUS_PX as r, nid as s, BLOCK_LABEL as t, slugify as u };
