import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as blockSummary, c as normalizeSpec, d as sourceLabel, f as withScreen, i as blankBlock, l as paletteById, n as PALETTES, o as moveItem, r as RADIUS_PX, s as nid, t as BLOCK_LABEL, u as slugify } from "./model-Ba_N0GJ-.mjs";
import { a as Plus, c as Copy, d as Check, f as ArrowRight, i as Smartphone, l as ChevronUp, o as Monitor, p as Archive, r as Trash2, s as Download, t as X, u as ChevronDown } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CZCd9Or1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KINDS = [
	{
		id: "board",
		keys: [
			"kanban",
			"order board",
			"pipeline",
			"column",
			"bakery",
			"ticket",
			"oven"
		]
	},
	{
		id: "catalog",
		keys: [
			"catalog",
			"collection",
			"inventory",
			"directory",
			"shop",
			"mineral",
			"rock",
			"product",
			"library"
		]
	},
	{
		id: "dashboard",
		keys: [
			"dashboard",
			"metric",
			"analytics",
			"kpi",
			"revenue",
			"admin"
		]
	},
	{
		id: "schedule",
		keys: [
			"schedule",
			"planner",
			"timetable",
			"calendar",
			"appointment",
			"class"
		]
	},
	{
		id: "journal",
		keys: [
			"journal",
			"diary",
			"notebook",
			"quote",
			"reading",
			"notes"
		]
	},
	{
		id: "landing",
		keys: [
			"landing",
			"marketing",
			"homepage",
			"portfolio",
			"website",
			"studio site"
		]
	},
	{
		id: "tracker",
		keys: [
			"todo",
			"to-do",
			"habit",
			"tracker",
			"checklist",
			"task",
			"packing",
			"routine"
		]
	}
];
var FALLBACK_NAME = {
	board: "Order board",
	catalog: "Field catalog",
	dashboard: "Floor",
	schedule: "Week plan",
	journal: "Day book",
	landing: "Studio",
	tracker: "Day ledger"
};
function titleCase(value) {
	return value.replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
}
function detect(brief) {
	const hay = brief.toLowerCase();
	let best = "tracker";
	let score = 0;
	for (const kind of KINDS) {
		const hits = kind.keys.reduce((n, key) => n + (hay.includes(key) ? 1 : 0), 0);
		if (hits > score) {
			score = hits;
			best = kind.id;
		}
	}
	return best;
}
function inferName(brief, fallback) {
	const named = brief.match(/\b(?:called|named)\s+["“']?([A-Za-z][\w'’\- ]{1,32})/);
	if (named) {
		const clean = named[1].replace(/["”'].*$/, "").trim();
		if (clean) return titleCase(clean).slice(0, 32);
	}
	const phrase = brief.match(/\bfor\s+(?:a|an|my|the|our)?\s*([^.,]{3,60})/i);
	if (phrase) {
		const words = phrase[1].replace(/\b(with|including)\b[\s\S]*$/i, "").replace(/^(a|an|the|my|our)\s+/i, "").trim().split(/\s+/).slice(0, 4).join(" ");
		if (words.length >= 3) return titleCase(words).slice(0, 32);
	}
	return fallback;
}
function inferPalette(brief, kind) {
	const hay = brief.toLowerCase();
	if (/dawn|night|dark|midnight|star/.test(hay)) return "night";
	if (/mineral|forest|plant|garden|trail|rock|field|wood/.test(hay)) return "field";
	if (/sea|ocean|tide|calm|river|swim|coast/.test(hay)) return "tide";
	if (/book|read|poem|flower|journal|wedding|letter/.test(hay)) return "bloom";
	if (/metric|analytics|revenue|dashboard|finance|admin/.test(hay)) return "slate";
	if (kind === "dashboard") return "slate";
	if (kind === "journal") return "bloom";
	return "press";
}
function pullList(brief) {
	const items = brief.split(/,| and /i).map((part) => part.replace(/^.*\b(with|including)\b/i, "").replace(/^(a|an|the|my|our)\s+/i, "").replace(/[.]+$/g, "").trim()).filter((part) => part.length > 1 && part.length < 32 && part.split(/\s+/).length <= 4);
	if (items.length < 3) return null;
	return items.slice(0, 6).map((item) => titleCase(item));
}
function firstSentence(brief, max) {
	const sentence = brief.split(/(?<=[.!?])\s/)[0]?.trim() || brief.trim();
	if (sentence.length <= max) return sentence;
	return `${sentence.slice(0, max - 1).trimEnd()}…`;
}
function checklistFrom(brief, name) {
	return {
		type: "checklist",
		title: "In play",
		items: (pullList(brief) ?? [
			`Open ${name}`,
			"Do the next small thing",
			"Leave a note",
			"Close the loop"
		]).map((title, index) => ({
			title,
			meta: index === 0 ? "Start here" : "When you can",
			done: false
		}))
	};
}
function draftFor(kind, brief, name) {
	const tagline = firstSentence(brief, 90);
	const hero = {
		type: "hero",
		eyebrow: "Proof",
		title: name,
		body: brief.trim().slice(0, 280),
		cta: kind === "landing" ? "See the work" : "Open the list"
	};
	if (kind === "board") {
		const cards = (pullList(brief) ?? [
			"First order",
			"Second order",
			"Third order",
			"Fourth order"
		]).slice(0, 4);
		return {
			name,
			tagline,
			theme: {
				palette: inferPalette(brief, kind),
				font: "serif",
				radius: "sharp",
				density: "compact"
			},
			screens: [{
				label: "Board",
				blocks: [{
					...hero,
					cta: "See the register"
				}, {
					type: "board",
					title: "Moving",
					columns: [
						{
							title: "Ready",
							cards: cards.slice(0, 2).map((title) => ({
								title,
								meta: "Waiting"
							}))
						},
						{
							title: "Doing",
							cards: cards.slice(2, 3).map((title) => ({
								title,
								meta: "Now"
							}))
						},
						{
							title: "Done",
							cards: cards.slice(3, 4).map((title) => ({
								title,
								meta: "Out"
							}))
						}
					]
				}]
			}, {
				label: "Register",
				blocks: [{
					type: "table",
					title: "Tickets",
					columns: [
						"Item",
						"Note",
						"State"
					],
					rows: cards.map((title, index) => [
						title,
						"From the brief",
						index === 0 ? "Ready" : "Held"
					])
				}]
			}]
		};
	}
	if (kind === "catalog") {
		const pulled = pullList(brief) ?? [
			"First piece",
			"Second piece",
			"Third piece",
			"Fourth piece"
		];
		return {
			name,
			tagline,
			theme: {
				palette: inferPalette(brief, kind),
				font: "sans",
				radius: "soft",
				density: "cozy"
			},
			screens: [{
				label: "Catalog",
				blocks: [hero, {
					type: "catalog",
					title: "Held here",
					items: pulled.map((title, index) => ({
						title,
						meta: "Noted from the brief",
						tag: index % 2 === 0 ? "New" : "Kept"
					}))
				}]
			}, {
				label: "Log",
				blocks: [{
					type: "table",
					title: "Register",
					columns: [
						"Name",
						"Note",
						"Tag"
					],
					rows: pulled.map((title, index) => [
						title,
						"From the brief",
						index % 2 === 0 ? "New" : "Kept"
					])
				}]
			}]
		};
	}
	if (kind === "dashboard") return {
		name,
		tagline,
		theme: {
			palette: inferPalette(brief, kind),
			font: "sans",
			radius: "sharp",
			density: "compact"
		},
		screens: [{
			label: "Floor",
			blocks: [
				hero,
				{
					type: "stats",
					items: [
						{
							label: "Open",
							value: "18",
							hint: "now"
						},
						{
							label: "Done",
							value: "42",
							hint: "week"
						},
						{
							label: "Wait",
							value: "6",
							hint: "held"
						}
					]
				},
				{
					type: "table",
					title: "Latest",
					columns: [
						"Name",
						"Owner",
						"State"
					],
					rows: [
						[
							"North queue",
							"Floor",
							"Open"
						],
						[
							"Afternoon run",
							"Desk",
							"Moving"
						],
						[
							"Closeout",
							"You",
							"Held"
						]
					]
				}
			]
		}]
	};
	if (kind === "schedule") return {
		name,
		tagline,
		theme: {
			palette: inferPalette(brief, kind),
			font: "sans",
			radius: "soft",
			density: "cozy"
		},
		screens: [{
			label: "Week",
			blocks: [hero, {
				type: "schedule",
				title: "The plan",
				items: [
					{
						when: "Mon",
						title: "Set the week",
						detail: "One look, no reshuffle yet"
					},
					{
						when: "Wed",
						title: "Middle check",
						detail: "Move what slipped"
					},
					{
						when: "Fri",
						title: "Close",
						detail: "Leave Monday a clear first block"
					}
				]
			}]
		}, {
			label: "List",
			blocks: [checklistFrom(brief, name)]
		}]
	};
	if (kind === "journal") return {
		name,
		tagline,
		theme: {
			palette: inferPalette(brief, kind),
			font: "serif",
			radius: "soft",
			density: "cozy"
		},
		screens: [{
			label: "Today",
			blocks: [hero, {
				type: "notes",
				title: "Kept",
				items: [{
					title: "Just now",
					body: brief.trim().slice(0, 180)
				}, {
					title: "Earlier",
					body: "A line from before this proof existed. Replace it."
				}]
			}]
		}, {
			label: "Practice",
			blocks: [checklistFrom(brief, name)]
		}]
	};
	if (kind === "landing") {
		const pulled = pullList(brief) ?? [
			"First offer",
			"Second offer",
			"Third offer"
		];
		return {
			name,
			tagline,
			theme: {
				palette: inferPalette(brief, kind),
				font: "serif",
				radius: "soft",
				density: "cozy"
			},
			screens: [{
				label: "Home",
				blocks: [
					{
						...hero,
						cta: "Start"
					},
					{
						type: "stats",
						items: [
							{
								label: "Since",
								value: "2019",
								hint: "working"
							},
							{
								label: "Seats",
								value: "1",
								hint: "studio"
							},
							{
								label: "Wait",
								value: "Short",
								hint: "books"
							}
						]
					},
					{
						type: "catalog",
						title: "What we do",
						items: pulled.slice(0, 4).map((title) => ({
							title,
							meta: "Named in the brief",
							tag: "Offer"
						}))
					}
				]
			}]
		};
	}
	return {
		name,
		tagline,
		theme: {
			palette: inferPalette(brief, kind),
			font: "serif",
			radius: "soft",
			density: "cozy"
		},
		screens: [{
			label: "Today",
			blocks: [
				hero,
				{
					type: "stats",
					items: [
						{
							label: "Open",
							value: String(pullList(brief)?.length ?? 4),
							hint: "items"
						},
						{
							label: "Done",
							value: "0",
							hint: "so far"
						},
						{
							label: "Streak",
							value: "1",
							hint: "day"
						}
					]
				},
				checklistFrom(brief, name)
			]
		}, {
			label: "Note",
			blocks: [{
				type: "notes",
				title: "Margin",
				items: [{
					title: "Why this exists",
					body: brief.trim().slice(0, 220)
				}]
			}]
		}]
	};
}
function composeLocal(brief) {
	const clean = brief.trim();
	const kind = detect(clean);
	const name = inferName(clean, FALLBACK_NAME[kind]);
	return normalizeSpec(draftFor(kind, clean, name), {
		brief: clean,
		source: "device"
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var composeWithGrok = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("a477855cd469020e9159b895b67fc17767db848c859c579ec086f80d089b6014"));
var SHOWCASE = [
	{
		id: "dawn",
		name: "Dawn ledger",
		line: "Three quiet practices before the day starts.",
		brief: "A calm pre-dawn habit tracker. Three quiet practices, a streak, and a short note before the day starts.",
		palette: "night"
	},
	{
		id: "field",
		name: "Field kit",
		line: "A pocket catalog of minerals from the track.",
		brief: "A pocket catalog of minerals and rocks I find on walks, with tags and the place I picked them up.",
		palette: "field"
	},
	{
		id: "oven",
		name: "Saturday oven",
		line: "Mix, bake, and pack for the market.",
		brief: "An order board for a small bakery at the Saturday market. Columns for mix, bake, and packed.",
		palette: "press"
	},
	{
		id: "desk",
		name: "Reading desk",
		line: "The book, the lines, the week's sittings.",
		brief: "A reading desk: the book I'm in, lines I want to keep, and the week's sitting times.",
		palette: "bloom"
	}
];
function build(id) {
	if (id === "dawn") return {
		name: "Dawn ledger",
		tagline: "Three quiet things before the day asks.",
		theme: {
			palette: "night",
			font: "serif",
			radius: "soft",
			density: "cozy"
		},
		screens: [{
			id: nid("s"),
			label: "Today",
			blocks: [
				{
					id: nid("b"),
					type: "hero",
					eyebrow: "Before sunrise",
					title: "Three quiet things.",
					body: "A short ledger for the hour before the day asks for anything. Keep it small enough to finish.",
					cta: "Read the note"
				},
				{
					id: nid("b"),
					type: "stats",
					items: [
						{
							label: "Streak",
							value: "12",
							hint: "mornings"
						},
						{
							label: "Kept",
							value: "3/3",
							hint: "today"
						},
						{
							label: "Window",
							value: "4:40",
							hint: "started"
						}
					]
				},
				{
					id: nid("b"),
					type: "checklist",
					title: "The three",
					items: [
						{
							id: nid("i"),
							title: "Sit",
							meta: "Ten quiet minutes",
							done: true
						},
						{
							id: nid("i"),
							title: "Water",
							meta: "Before coffee",
							done: true
						},
						{
							id: nid("i"),
							title: "Walk the track",
							meta: "Out and back",
							done: false
						}
					]
				}
			]
		}, {
			id: nid("s"),
			label: "Note",
			blocks: [{
				id: nid("b"),
				type: "notes",
				title: "What the morning was",
				items: [{
					id: nid("i"),
					title: "Thursday",
					body: "Cold air, no wind. The track was still dark at the far fence. Left the phone inside."
				}, {
					id: nid("i"),
					title: "Yesterday",
					body: "Sat longer than planned. The kettle clicked off on its own. That was enough."
				}]
			}]
		}]
	};
	if (id === "field") return {
		name: "Field kit",
		tagline: "What the ground gave up.",
		theme: {
			palette: "field",
			font: "sans",
			radius: "soft",
			density: "cozy"
		},
		screens: [{
			id: nid("s"),
			label: "Finds",
			blocks: [{
				id: nid("b"),
				type: "hero",
				eyebrow: "Field kit",
				title: "Pocket catalog.",
				body: "Minerals and rocks from the walks. Tag them by where they turned up, not by how rare they look.",
				cta: "Open the log"
			}, {
				id: nid("b"),
				type: "catalog",
				title: "In the tin",
				items: [
					{
						id: nid("i"),
						title: "Milky quartz",
						meta: "Creek bed, south bend",
						tag: "Quartz"
					},
					{
						id: nid("i"),
						title: "Basalt chip",
						meta: "Old cutting, grey and pitted",
						tag: "Igneous"
					},
					{
						id: nid("i"),
						title: "Ochre pebble",
						meta: "Warm red, fits the thumb",
						tag: "Earth"
					},
					{
						id: nid("i"),
						title: "Mica flake",
						meta: "Caught the low sun",
						tag: "Spark"
					}
				]
			}]
		}, {
			id: nid("s"),
			label: "Log",
			blocks: [{
				id: nid("b"),
				type: "table",
				title: "Where they were",
				columns: [
					"Specimen",
					"Place",
					"When"
				],
				rows: [
					[
						"Milky quartz",
						"South bend",
						"Tue"
					],
					[
						"Basalt chip",
						"Old cutting",
						"Tue"
					],
					[
						"Ochre pebble",
						"Track junction",
						"Sun"
					],
					[
						"Mica flake",
						"Granite shelf",
						"Sun"
					]
				]
			}]
		}]
	};
	if (id === "oven") return {
		name: "Saturday oven",
		tagline: "Mix, bake, pack. Then the market.",
		theme: {
			palette: "press",
			font: "serif",
			radius: "sharp",
			density: "compact"
		},
		screens: [{
			id: nid("s"),
			label: "Bench",
			blocks: [{
				id: nid("b"),
				type: "hero",
				eyebrow: "Saturday market",
				title: "What's in the oven.",
				body: "Tap a card to send it down the bench. Mix, bake, then pack before the first stall opens.",
				cta: "See tickets"
			}, {
				id: nid("b"),
				type: "board",
				title: "This morning",
				columns: [
					{
						id: nid("c"),
						title: "Mix",
						cards: [{
							id: nid("k"),
							title: "Olive loaf",
							meta: "Two tins"
						}, {
							id: nid("k"),
							title: "Seed tin",
							meta: "Rye and fennel"
						}]
					},
					{
						id: nid("c"),
						title: "Bake",
						cards: [{
							id: nid("k"),
							title: "Honey bun",
							meta: "Tray of eight"
						}]
					},
					{
						id: nid("c"),
						title: "Packed",
						cards: [{
							id: nid("k"),
							title: "Country rye",
							meta: "Stall A"
						}]
					}
				]
			}]
		}, {
			id: nid("s"),
			label: "Tickets",
			blocks: [{
				id: nid("b"),
				type: "table",
				title: "Pickup",
				columns: [
					"Order",
					"Who",
					"When"
				],
				rows: [
					[
						"Country rye",
						"Mara",
						"8:30"
					],
					[
						"Honey buns",
						"Depot",
						"9:00"
					],
					[
						"Olive loaf",
						"Walk-up",
						"Open"
					],
					[
						"Seed tin",
						"Jonah",
						"10:15"
					]
				]
			}]
		}]
	};
	return {
		name: "Reading desk",
		tagline: "One book, a few lines, the week's sittings.",
		theme: {
			palette: "bloom",
			font: "serif",
			radius: "pill",
			density: "cozy"
		},
		screens: [
			{
				id: nid("s"),
				label: "Shelf",
				blocks: [{
					id: nid("b"),
					type: "hero",
					eyebrow: "On the desk",
					title: "The book I'm in.",
					body: "Keep the current read close, and a short stack of what comes after. No scores. Just place.",
					cta: "Kept lines"
				}, {
					id: nid("b"),
					type: "catalog",
					title: "Stack",
					items: [
						{
							id: nid("i"),
							title: "The Living Mountain",
							meta: "Nan Shepherd · in hand",
							tag: "Now"
						},
						{
							id: nid("i"),
							title: "Bluets",
							meta: "Maggie Nelson · next",
							tag: "Next"
						},
						{
							id: nid("i"),
							title: "Upstream",
							meta: "Mary Oliver · essays",
							tag: "Next"
						},
						{
							id: nid("i"),
							title: "Arctic Dreams",
							meta: "Barry Lopez · winter",
							tag: "Later"
						}
					]
				}]
			},
			{
				id: nid("s"),
				label: "Lines",
				blocks: [{
					id: nid("b"),
					type: "notes",
					title: "Worth keeping",
					items: [{
						id: nid("i"),
						title: "Shepherd",
						body: "The eye sees what it didn't look for."
					}, {
						id: nid("i"),
						title: "Oliver",
						body: "Attention is the beginning of devotion."
					}]
				}]
			},
			{
				id: nid("s"),
				label: "Week",
				blocks: [{
					id: nid("b"),
					type: "schedule",
					title: "Sittings",
					items: [
						{
							id: nid("i"),
							when: "Mon",
							title: "Dawn",
							detail: "Twenty pages, lamp on"
						},
						{
							id: nid("i"),
							when: "Wed",
							title: "Lunch",
							detail: "One essay, no phone"
						},
						{
							id: nid("i"),
							when: "Sat",
							title: "Long",
							detail: "The chair by the window"
						},
						{
							id: nid("i"),
							when: "Sun",
							title: "Copy",
							detail: "Write one line by hand"
						}
					]
				}]
			}
		]
	};
}
function buildSpecimen(id) {
	const showcase = SHOWCASE.find((item) => item.id === id) ?? SHOWCASE[0];
	const spec = normalizeSpec(build(showcase.id), {
		brief: showcase.brief,
		source: "specimen"
	});
	if (!spec.screens[0]?.blocks.some((block) => block.type === "hero")) spec.screens[0]?.blocks.unshift(blankBlock("hero"));
	return spec;
}
function cx(...parts) {
	return parts.filter(Boolean).join(" ");
}
var TONES = {
	accent: "bg-accent text-accent-ink",
	ghost: "border border-line bg-transparent text-paper",
	quiet: "bg-panel text-paper",
	ink: "border border-ink/20 bg-transparent text-ink"
};
function Button({ tone = "accent", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cx("inline-flex min-h-11 items-center justify-center gap-2 rounded-card px-4 font-medium", "transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-50", TONES[tone], className),
		...props
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1.5 block text-xs uppercase tracking-widest text-mute",
			children: label
		}), children]
	});
}
var controlClass = "w-full min-h-11 rounded-lg border border-line bg-ink px-3 text-base text-paper placeholder:text-mute";
function ago(ts) {
	const seconds = Math.max(0, Math.round((Date.now() - ts) / 1e3));
	if (seconds < 45) return "just now";
	const minutes = Math.round(seconds / 60);
	if (minutes < 60) return `${minutes}m ago`;
	const hours = Math.round(minutes / 60);
	if (hours < 24) return `${hours}h ago`;
	return `${Math.round(hours / 24)}d ago`;
}
var STEPS = [
	"Describe",
	"Preview",
	"Shape",
	"Export"
];
var STARTERS = [
	"A packing list for a camper trip, with water, stove, blankets, and maps",
	"Inventory for a one-person pottery studio called Clayroom",
	"A weekly schedule for a small chemistry bench"
];
function Composer({ brief, busy, error, savedCount, onBrief, onGenerate, onDevice, onSpecimen, onOpenShelf }) {
	const tooShort = brief.trim().length > 0 && brief.trim().length < 8;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-center gap-3 px-5 py-5 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl tracking-tight",
					children: "Folio"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hidden text-xs uppercase tracking-widest text-mute sm:block",
					children: "App foundry"
				}),
				savedCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onOpenShelf,
					className: "ml-auto inline-flex min-h-11 items-center gap-2 rounded-card px-3 text-sm text-paper",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Archive, {
							className: "size-4",
							"aria-hidden": "true"
						}),
						"Saved",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums text-mute",
							children: savedCount
						})
					]
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto grid max-w-6xl gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-widest text-accent",
					children: "From a sentence"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 max-w-xl font-display text-4xl leading-none text-balance sm:text-5xl",
					children: "Describe the app. Leave with the source."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-pretty text-mute",
					children: "Write what it should do. Folio sets a working proof — screens, sample data, and a visual editor — then exports the files."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper",
					children: STEPS.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums text-accent",
							children: ["0", index + 1]
						}), step]
					}, step))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-6 rounded-card bg-paper p-2 text-ink shadow-lift sm:mt-8",
					onSubmit: (event) => {
						event.preventDefault();
						if (!busy) onGenerate();
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						htmlFor: "brief",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block px-3 pt-3 text-xs uppercase tracking-widest text-ink/60",
							children: "Brief"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "brief",
							value: brief,
							maxLength: 1200,
							placeholder: "A Saturday order board for a small bakery. Columns for mix, bake, and packed, plus a ticket list.",
							className: "min-h-24 w-full resize-y bg-transparent px-3 py-3 text-lg leading-relaxed text-ink outline-none placeholder:text-ink/40 sm:min-h-48",
							onChange: (event) => onBrief(event.target.value),
							onKeyDown: (event) => {
								if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
									event.preventDefault();
									if (!busy) onGenerate();
								}
							}
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 px-3 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs tabular-nums text-ink/60",
							children: [brief.length, "/1200"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								tone: "ink",
								onClick: onDevice,
								disabled: busy,
								children: "On this device"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								disabled: busy || brief.trim().length < 8,
								children: [busy ? "Composing with Grok" : "Generate proof", busy ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									className: "size-4",
									"aria-hidden": "true"
								})]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-mute",
					"aria-live": "polite",
					children: error ? error : tooShort ? "Add a little more so Folio knows what to make." : "Generate asks the server to compose with Grok. On this device never leaves the browser."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: STARTERS.map((starter) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-full border border-line px-3 text-left text-sm text-paper",
						onClick: () => onBrief(starter),
						children: starter
					}, starter))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "Specimens",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs uppercase tracking-widest text-mute",
						children: "Specimens"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-mute",
						children: "Open a finished proof and start shaping it."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-3",
						children: SHOWCASE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecimenCard, {
							item,
							onOpen: () => onSpecimen(item.id)
						}) }, item.id))
					})
				]
			})]
		})]
	});
}
function SpecimenCard({ item, onOpen }) {
	const tone = paletteById(item.palette);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onOpen,
		className: "flex w-full min-h-11 items-center gap-4 rounded-card border border-line bg-panel p-3 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: "grid size-11 shrink-0 place-items-center rounded-lg font-display text-lg",
			style: {
				background: tone.accent,
				color: tone.onAccent
			},
			children: item.name.slice(0, 1)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-medium",
				children: item.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate text-sm text-mute",
				children: item.line
			})]
		})]
	});
}
function Shelf({ items, onOpen, onRemove, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-30",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": "Close saved proofs",
			className: "absolute inset-0 bg-ink/80",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Saved proofs",
			className: "absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line bg-ink-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "Saved proofs"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close",
					className: "grid size-11 place-items-center",
					onClick: onClose,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}), items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 text-sm text-mute",
				children: "Proofs you compose stay on this device."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "min-h-0 flex-1 space-y-2 overflow-y-auto px-4 pb-6",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-card border border-line p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: item.spec.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-mute",
							children: [
								sourceLabel(item.spec.source),
								" · ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums",
									children: ago(item.savedAt)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-lg bg-paper px-3 text-sm font-medium text-ink",
								onClick: () => onOpen(item.spec),
								children: "Open"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-lg px-3 text-sm text-mute",
								onClick: () => onRemove(item.spec.id),
								children: "Remove"
							})]
						})
					]
				}, item.spec.id))
			})]
		})]
	});
}
var FONTS = [
	{
		id: "serif",
		label: "Serif"
	},
	{
		id: "sans",
		label: "Sans"
	},
	{
		id: "mono",
		label: "Mono"
	}
];
var RADII = [
	{
		id: "sharp",
		label: "Sharp"
	},
	{
		id: "soft",
		label: "Soft"
	},
	{
		id: "pill",
		label: "Round"
	}
];
var DENSITIES = [{
	id: "cozy",
	label: "Cozy"
}, {
	id: "compact",
	label: "Compact"
}];
var ADDABLE = [
	"hero",
	"stats",
	"checklist",
	"board",
	"catalog",
	"notes",
	"schedule",
	"table"
];
function Editor({ spec, screenId, blockId, onScreen, onBlock, onChange }) {
	const screen = spec.screens.find((item) => item.id === screenId) ?? spec.screens[0];
	function commit(next) {
		onChange(next);
	}
	function patchScreen(blocks) {
		commit(withScreen(spec, screen.id, (current) => ({
			...current,
			blocks
		})));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 p-4 safe-bottom",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xs uppercase tracking-widest text-mute",
				children: "Shape"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: spec.name,
						maxLength: 32,
						onChange: (event) => commit({
							...spec,
							name: event.target.value
						})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tagline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: spec.tagline,
						maxLength: 100,
						onChange: (event) => commit({
							...spec,
							tagline: event.target.value
						})
					})
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs uppercase tracking-widest text-mute",
					children: "Palette"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid grid-cols-3 gap-2",
					children: PALETTES.map((tone) => {
						const on = spec.theme.palette === tone.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": on,
							onClick: () => commit({
								...spec,
								theme: {
									...spec.theme,
									palette: tone.id
								}
							}),
							className: cx("min-h-11 rounded-lg border px-2 py-2 text-left text-xs", on ? "border-accent" : "border-line"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mb-1.5 flex gap-1",
								"aria-hidden": "true",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "size-4 rounded-sm",
										style: { background: tone.paper }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "size-4 rounded-sm",
										style: { background: tone.ink }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "size-4 rounded-sm",
										style: { background: tone.accent }
									})
								]
							}), tone.name]
						}, tone.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
							label: "Type",
							value: spec.theme.font,
							options: FONTS,
							onChange: (font) => commit({
								...spec,
								theme: {
									...spec.theme,
									font
								}
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
							label: "Corners",
							value: spec.theme.radius,
							options: RADII,
							onChange: (radius) => commit({
								...spec,
								theme: {
									...spec.theme,
									radius
								}
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
							label: "Density",
							value: spec.theme.density,
							options: DENSITIES,
							onChange: (density) => commit({
								...spec,
								theme: {
									...spec.theme,
									density
								}
							})
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs uppercase tracking-widest text-mute",
						children: "Screens"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "inline-flex min-h-11 items-center gap-1 px-2 text-sm disabled:opacity-40",
						disabled: spec.screens.length >= 3,
						onClick: () => {
							const added = {
								id: nid("s"),
								label: "Notes",
								blocks: [blankBlock("notes")]
							};
							commit({
								...spec,
								screens: [...spec.screens, added]
							});
							onScreen(added.id);
							onBlock(added.blocks[0].id);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
							className: "size-4",
							"aria-hidden": "true"
						}), "Add"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: spec.screens.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": item.id === screen.id,
						className: cx("min-h-11 rounded-full border px-3 text-sm", item.id === screen.id ? "border-accent bg-accent text-accent-ink" : "border-line"),
						onClick: () => {
							onScreen(item.id);
							onBlock(item.blocks[0]?.id ?? "");
						},
						children: item.label
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Screen name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							value: screen.label,
							maxLength: 18,
							onChange: (event) => commit(withScreen(spec, screen.id, (current) => ({
								...current,
								label: event.target.value
							})))
						})
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs uppercase tracking-widest text-mute",
					children: "Blocks"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2",
					children: screen.blocks.map((block, index) => {
						const open = block.id === blockId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: cx("rounded-lg border", open ? "border-accent" : "border-line"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-stretch",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "min-h-11 min-w-0 flex-1 px-3 py-2 text-left",
										"aria-expanded": open,
										onClick: () => onBlock(block.id),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs uppercase tracking-widest text-mute",
											children: BLOCK_LABEL[block.type]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block truncate text-sm",
											children: blockSummary(block)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										label: "Move block up",
										disabled: index === 0,
										onClick: () => patchScreen(moveItem(screen.blocks, index, -1)),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "size-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										label: "Move block down",
										disabled: index === screen.blocks.length - 1,
										onClick: () => patchScreen(moveItem(screen.blocks, index, 1)),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										label: "Remove block",
										disabled: screen.blocks.length < 2,
										onClick: () => {
											const next = screen.blocks.filter((item) => item.id !== block.id);
											patchScreen(next);
											if (open) onBlock(next[0]?.id ?? "");
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
									})
								]
							}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3 border-t border-line px-3 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockFields, {
									block,
									onPatch: (next) => patchScreen(screen.blocks.map((item) => item.id === next.id ? next : item))
								})
							}) : null]
						}, block.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: ADDABLE.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-full border border-line px-3 text-sm disabled:opacity-40",
						disabled: screen.blocks.length >= 6,
						onClick: () => {
							const added = blankBlock(type);
							patchScreen([...screen.blocks, added]);
							onBlock(added.id);
						},
						children: BLOCK_LABEL[type]
					}, type))
				})
			] })
		]
	});
}
function IconButton({ label, disabled, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		disabled,
		onClick,
		className: "grid w-11 shrink-0 place-items-center text-mute disabled:opacity-30",
		children
	});
}
function Segment({ label, value, options, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-1.5 text-xs uppercase tracking-widest text-mute",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-3 gap-1 rounded-lg border border-line p-1",
		children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-pressed": option.id === value,
			className: cx("min-h-11 rounded-md text-sm", option.id === value ? "bg-paper text-ink" : "text-paper"),
			onClick: () => onChange(option.id),
			children: option.label
		}, option.id))
	})] });
}
function BlockFields({ block, onPatch }) {
	switch (block.type) {
		case "hero": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Eyebrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: block.eyebrow,
						maxLength: 32,
						onChange: (event) => onPatch({
							...block,
							eyebrow: event.target.value
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: block.title,
						maxLength: 80,
						onChange: (event) => onPatch({
							...block,
							title: event.target.value
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Body",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: cx(controlClass, "min-h-24 py-2"),
						value: block.body,
						maxLength: 320,
						onChange: (event) => onPatch({
							...block,
							body: event.target.value
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Button",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: block.cta,
						maxLength: 28,
						onChange: (event) => onPatch({
							...block,
							cta: event.target.value
						})
					})
				})
			]
		});
		case "stats": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3",
			children: block.items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": `Stat ${index + 1} value`,
						className: controlClass,
						value: item.value,
						maxLength: 12,
						onChange: (event) => {
							const items = block.items.slice();
							items[index] = {
								...item,
								value: event.target.value
							};
							onPatch({
								...block,
								items
							});
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": `Stat ${index + 1} label`,
						className: controlClass,
						value: item.label,
						maxLength: 22,
						onChange: (event) => {
							const items = block.items.slice();
							items[index] = {
								...item,
								label: event.target.value
							};
							onPatch({
								...block,
								items
							});
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": `Stat ${index + 1} hint`,
						className: controlClass,
						value: item.hint,
						maxLength: 28,
						onChange: (event) => {
							const items = block.items.slice();
							items[index] = {
								...item,
								hint: event.target.value
							};
							onPatch({
								...block,
								items
							});
						}
					})
				]
			}, `${block.id}-${index}`))
		});
		case "checklist": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListEditor, {
			title: block.title,
			onTitle: (title) => onPatch({
				...block,
				title
			}),
			onAdd: () => onPatch({
				...block,
				items: [...block.items, {
					id: nid("i"),
					title: "New item",
					meta: "",
					done: false
				}].slice(0, 8)
			}),
			children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemRow, {
				primary: item.title,
				secondary: item.meta,
				primaryLabel: "Item",
				secondaryLabel: "Note",
				onPrimary: (title) => onPatch({
					...block,
					items: replaceCheck(block.items, item.id, { title })
				}),
				onSecondary: (meta) => onPatch({
					...block,
					items: replaceCheck(block.items, item.id, { meta })
				}),
				onRemove: () => onPatch({
					...block,
					items: block.items.filter((row) => row.id !== item.id)
				}),
				canRemove: block.items.length > 1
			}, item.id))
		});
		case "board": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass,
					value: block.title,
					maxLength: 40,
					onChange: (event) => onPatch({
						...block,
						title: event.target.value
					})
				})
			}), block.columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-line p-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"aria-label": "Column name",
					className: controlClass,
					value: column.title,
					maxLength: 22,
					onChange: (event) => onPatch({
						...block,
						columns: block.columns.map((col) => col.id === column.id ? {
							...col,
							title: event.target.value
						} : col)
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 space-y-2",
					children: [column.cards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemRow, {
						primary: card.title,
						secondary: card.meta,
						primaryLabel: "Card",
						secondaryLabel: "Note",
						onPrimary: (title) => onPatch({
							...block,
							columns: block.columns.map((col) => col.id === column.id ? {
								...col,
								cards: col.cards.map((row) => row.id === card.id ? {
									...row,
									title
								} : row)
							} : col)
						}),
						onSecondary: (meta) => onPatch({
							...block,
							columns: block.columns.map((col) => col.id === column.id ? {
								...col,
								cards: col.cards.map((row) => row.id === card.id ? {
									...row,
									meta
								} : row)
							} : col)
						}),
						onRemove: () => onPatch({
							...block,
							columns: block.columns.map((col) => col.id === column.id ? {
								...col,
								cards: col.cards.filter((row) => row.id !== card.id)
							} : col)
						}),
						canRemove: true
					}, card.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 px-1 text-sm text-mute",
						onClick: () => onPatch({
							...block,
							columns: block.columns.map((col) => col.id === column.id ? {
								...col,
								cards: [...col.cards, {
									id: nid("k"),
									title: "New card",
									meta: ""
								}].slice(0, 6)
							} : col)
						}),
						children: "Add card"
					})]
				})]
			}, column.id))]
		});
		case "catalog": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListEditor, {
			title: block.title,
			onTitle: (title) => onPatch({
				...block,
				title
			}),
			onAdd: () => onPatch({
				...block,
				items: [...block.items, {
					id: nid("i"),
					title: "New piece",
					meta: "",
					tag: "New"
				}].slice(0, 8)
			}),
			children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2 rounded-lg border border-line p-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Piece",
						className: controlClass,
						value: item.title,
						maxLength: 48,
						onChange: (event) => onPatch({
							...block,
							items: block.items.map((row) => row.id === item.id ? {
								...row,
								title: event.target.value
							} : row)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Detail",
						className: controlClass,
						value: item.meta,
						maxLength: 72,
						onChange: (event) => onPatch({
							...block,
							items: block.items.map((row) => row.id === item.id ? {
								...row,
								meta: event.target.value
							} : row)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Tag",
						className: controlClass,
						value: item.tag,
						maxLength: 16,
						onChange: (event) => onPatch({
							...block,
							items: block.items.map((row) => row.id === item.id ? {
								...row,
								tag: event.target.value
							} : row)
						})
					})
				]
			}, item.id))
		});
		case "notes": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListEditor, {
			title: block.title,
			onTitle: (title) => onPatch({
				...block,
				title
			}),
			onAdd: () => onPatch({
				...block,
				items: [...block.items, {
					id: nid("i"),
					title: "New note",
					body: "Write it here."
				}].slice(0, 6)
			}),
			children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"aria-label": "Note title",
					className: controlClass,
					value: item.title,
					maxLength: 48,
					onChange: (event) => onPatch({
						...block,
						items: block.items.map((row) => row.id === item.id ? {
							...row,
							title: event.target.value
						} : row)
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					"aria-label": "Note body",
					className: cx(controlClass, "min-h-20 py-2"),
					value: item.body,
					maxLength: 280,
					onChange: (event) => onPatch({
						...block,
						items: block.items.map((row) => row.id === item.id ? {
							...row,
							body: event.target.value
						} : row)
					})
				})]
			}, item.id))
		});
		case "schedule": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListEditor, {
			title: block.title,
			onTitle: (title) => onPatch({
				...block,
				title
			}),
			onAdd: () => onPatch({
				...block,
				items: [...block.items, {
					id: nid("i"),
					when: "18:00",
					title: "New block",
					detail: ""
				}].slice(0, 8)
			}),
			children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[5rem_minmax(0,1fr)] gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "When",
						className: controlClass,
						value: item.when,
						maxLength: 16,
						onChange: (event) => onPatch({
							...block,
							items: block.items.map((row) => row.id === item.id ? {
								...row,
								when: event.target.value
							} : row)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Plan title",
						className: controlClass,
						value: item.title,
						maxLength: 48,
						onChange: (event) => onPatch({
							...block,
							items: block.items.map((row) => row.id === item.id ? {
								...row,
								title: event.target.value
							} : row)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Plan detail",
						className: cx(controlClass, "col-span-2"),
						value: item.detail,
						maxLength: 80,
						onChange: (event) => onPatch({
							...block,
							items: block.items.map((row) => row.id === item.id ? {
								...row,
								detail: event.target.value
							} : row)
						})
					})
				]
			}, item.id))
		});
		case "table": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: block.title,
						maxLength: 40,
						onChange: (event) => onPatch({
							...block,
							title: event.target.value
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Columns, separated by commas",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: block.columns.join(", "),
						onChange: (event) => {
							const columns = event.target.value.split(",").map((part) => part.trim()).filter(Boolean).slice(0, 4);
							if (columns.length < 2) return;
							onPatch({
								...block,
								columns,
								rows: block.rows.map((row) => columns.map((_, index) => row[index] ?? "—"))
							});
						}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Rows, cells separated by |",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: cx(controlClass, "min-h-28 py-2 font-mono text-sm"),
						value: block.rows.map((row) => row.join(" | ")).join("\n"),
						onChange: (event) => {
							const rows = event.target.value.split("\n").filter((line) => line.trim()).slice(0, 8).map((line) => {
								const cells = line.split("|").map((cell) => cell.trim());
								return block.columns.map((_, index) => (cells[index] ?? "—").slice(0, 40));
							});
							if (!rows.length) return;
							onPatch({
								...block,
								rows
							});
						}
					})
				})
			]
		});
		default: return block;
	}
}
function replaceCheck(items, id, patch) {
	return items.map((item) => item.id === id ? {
		...item,
		...patch
	} : item);
}
function ListEditor({ title, onTitle, onAdd, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: controlClass,
					value: title,
					maxLength: 40,
					onChange: (event) => onTitle(event.target.value)
				})
			}),
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 px-1 text-sm text-mute",
				onClick: onAdd,
				children: "Add another"
			})
		]
	});
}
function ItemRow({ primary, secondary, primaryLabel, secondaryLabel, onPrimary, onSecondary, onRemove, canRemove }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1 space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				"aria-label": primaryLabel,
				className: controlClass,
				value: primary,
				maxLength: 60,
				onChange: (event) => onPrimary(event.target.value)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				"aria-label": secondaryLabel,
				className: controlClass,
				value: secondary,
				maxLength: 48,
				onChange: (event) => onSecondary(event.target.value)
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": `Remove ${primaryLabel.toLowerCase()}`,
			disabled: !canRemove,
			onClick: onRemove,
			className: "grid size-11 shrink-0 place-items-center text-mute disabled:opacity-30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
		})]
	});
}
var PROOF_CSS = `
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
var RUNTIME = `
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
function page(mode, spec) {
	const boot = JSON.stringify({
		mode,
		spec: spec ?? null,
		palettes: PALETTES,
		radius: RADIUS_PX
	}).replace(/</g, "\\u003c");
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(spec?.name ?? "Folio proof")}</title>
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
<\/script>
</body>
</html>
`;
}
function escapeHtml(value) {
	const entities = {
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&#39;"
	};
	return value.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}
function previewDocument() {
	return page("studio");
}
function standaloneHtml(spec) {
	return page("embed", spec);
}
function readmeFor(spec) {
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
		""
	].join("\n");
}
function projectFiles(spec) {
	return [
		{
			path: "README.md",
			contents: readmeFor(spec)
		},
		{
			path: "index.html",
			contents: standaloneHtml(spec)
		},
		{
			path: "spec.json",
			contents: `${JSON.stringify(spec, null, 2)}\n`
		}
	];
}
function projectFolder(spec) {
	return slugify(spec.name);
}
function PreviewFrame({ spec, device, selectedBlockId, onChange, onSelect }) {
	const frame = (0, import_react.useRef)(null);
	const stamp = (0, import_react.useRef)(0);
	const specRef = (0, import_react.useRef)(spec);
	const deviceRef = (0, import_react.useRef)(device);
	const selectedRef = (0, import_react.useRef)(selectedBlockId);
	const onChangeRef = (0, import_react.useRef)(onChange);
	const onSelectRef = (0, import_react.useRef)(onSelect);
	specRef.current = spec;
	deviceRef.current = device;
	selectedRef.current = selectedBlockId;
	onChangeRef.current = onChange;
	onSelectRef.current = onSelect;
	const shell = (0, import_react.useMemo)(() => previewDocument(), []);
	const push = (0, import_react.useCallback)(() => {
		frame.current?.contentWindow?.postMessage({
			source: "folio-parent",
			spec: specRef.current,
			device: deviceRef.current,
			selectedBlockId: selectedRef.current ?? "",
			stamp: stamp.current
		}, "*");
	}, []);
	(0, import_react.useEffect)(() => {
		function onMessage(event) {
			if (event.source !== frame.current?.contentWindow) return;
			const data = event.data;
			if (!data || data.source !== "folio-child") return;
			if (data.event === "ready") push();
			if (data.event === "change" && data.spec) {
				stamp.current = typeof data.stamp === "number" ? data.stamp : stamp.current;
				onChangeRef.current(data.spec);
			}
			if (data.event === "select" && data.screenId && data.blockId) onSelectRef.current(data.screenId, data.blockId);
		}
		window.addEventListener("message", onMessage);
		return () => window.removeEventListener("message", onMessage);
	}, [push]);
	(0, import_react.useEffect)(() => {
		push();
	}, [
		spec,
		device,
		selectedBlockId,
		push
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
		ref: frame,
		title: `${spec.name} preview`,
		className: "proof-frame w-full border-0 bg-ink",
		sandbox: "allow-scripts allow-same-origin",
		srcDoc: shell,
		onLoad: push
	});
}
var CRC_TABLE = /* @__PURE__ */ new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
	let c = n;
	for (let k = 0; k < 8; k += 1) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
	CRC_TABLE[n] = c >>> 0;
}
function crc32(data) {
	let c = 4294967295;
	for (let i = 0; i < data.length; i += 1) c = CRC_TABLE[(c ^ data[i]) & 255] ^ c >>> 8;
	return (c ^ 4294967295) >>> 0;
}
function dosTime(date) {
	return {
		time: (date.getHours() & 31) << 11 | (date.getMinutes() & 63) << 5 | date.getSeconds() >> 1 & 31,
		day: (date.getFullYear() - 1980 & 127) << 9 | (date.getMonth() + 1 & 15) << 5 | date.getDate() & 31
	};
}
function zipFiles(files) {
	const encoder = new TextEncoder();
	const now = dosTime(/* @__PURE__ */ new Date());
	const locals = [];
	const centrals = [];
	let offset = 0;
	for (const file of files) {
		const name = encoder.encode(file.path);
		const data = encoder.encode(file.contents);
		const crc = crc32(data);
		const local = new Uint8Array(30 + name.length + data.length);
		const view = new DataView(local.buffer);
		view.setUint32(0, 67324752, true);
		view.setUint16(4, 20, true);
		view.setUint16(8, 0, true);
		view.setUint16(10, now.time, true);
		view.setUint16(12, now.day, true);
		view.setUint32(14, crc, true);
		view.setUint32(18, data.length, true);
		view.setUint32(22, data.length, true);
		view.setUint16(26, name.length, true);
		local.set(name, 30);
		local.set(data, 30 + name.length);
		locals.push(local);
		const central = new Uint8Array(46 + name.length);
		const cv = new DataView(central.buffer);
		cv.setUint32(0, 33639248, true);
		cv.setUint16(4, 20, true);
		cv.setUint16(6, 20, true);
		cv.setUint16(12, now.time, true);
		cv.setUint16(14, now.day, true);
		cv.setUint32(16, crc, true);
		cv.setUint32(20, data.length, true);
		cv.setUint32(24, data.length, true);
		cv.setUint16(28, name.length, true);
		cv.setUint32(42, offset, true);
		central.set(name, 46);
		centrals.push(central);
		offset += local.length;
	}
	const centralSize = centrals.reduce((sum, part) => sum + part.length, 0);
	const end = /* @__PURE__ */ new Uint8Array(22);
	const ev = new DataView(end.buffer);
	ev.setUint32(0, 101010256, true);
	ev.setUint16(8, files.length, true);
	ev.setUint16(10, files.length, true);
	ev.setUint32(12, centralSize, true);
	ev.setUint32(16, offset, true);
	const total = offset + centralSize + end.length;
	const out = new Uint8Array(total);
	let cursor = 0;
	for (const part of locals) {
		out.set(part, cursor);
		cursor += part.length;
	}
	for (const part of centrals) {
		out.set(part, cursor);
		cursor += part.length;
	}
	out.set(end, cursor);
	return out;
}
function SourcePanel({ spec }) {
	const files = (0, import_react.useMemo)(() => projectFiles(spec), [spec]);
	const [active, setActive] = (0, import_react.useState)(files[0]?.path ?? "index.html");
	const file = files.find((item) => item.path === active) ?? files[0];
	const [copied, setCopied] = (0, import_react.useState)(false);
	async function copyFile(target) {
		if (!await copyText(target.contents)) return;
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1600);
	}
	function downloadFile(target, type) {
		downloadBlob(target.path.split("/").pop() ?? target.path, new Blob([target.contents], { type }));
	}
	function downloadZip() {
		const bytes = zipFiles(files);
		downloadBlob(`${projectFolder(spec)}.zip`, new Blob([toBlobPart(bytes)], { type: "application/zip" }));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-line px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs uppercase tracking-widest text-mute",
						children: "Source"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-pretty text-mute",
						children: "The preview is this file. Export it and open it anywhere — no Folio required."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								tone: "quiet",
								onClick: () => file && void copyFile(file),
								children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "size-4",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "size-4",
									"aria-hidden": "true"
								}), copied ? "Copied" : "Copy"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								tone: "ghost",
								onClick: () => file && downloadFile(file, file.path.endsWith(".html") ? "text/html" : "text/plain"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "size-4",
									"aria-hidden": "true"
								}), "File"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: downloadZip,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "size-4",
									"aria-hidden": "true"
								}), "Zip"]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1 overflow-x-auto border-b border-line px-2 py-2",
				role: "tablist",
				"aria-label": "Project files",
				children: files.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "tab",
					"aria-selected": item.path === file?.path,
					className: cx("min-h-11 shrink-0 rounded-lg px-3 text-sm", item.path === file?.path ? "bg-paper text-ink" : "text-mute"),
					onClick: () => {
						setActive(item.path);
						setCopied(false);
					},
					children: [item.path, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 tabular-nums text-xs opacity-70",
						children: formatBytes(item.contents.length)
					})]
				}, item.path))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "min-h-0 min-w-0 flex-1 overflow-auto p-4 text-xs leading-relaxed text-paper-dim",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: file?.contents })
			})
		]
	});
}
function formatBytes(count) {
	if (count < 1024) return `${count} B`;
	return `${(count / 1024).toFixed(1)} KB`;
}
function toBlobPart(bytes) {
	return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}
async function copyText(text) {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		const area = document.createElement("textarea");
		area.value = text;
		area.setAttribute("readonly", "true");
		area.style.position = "fixed";
		area.style.left = "-9999px";
		document.body.append(area);
		area.select();
		const ok = document.execCommand("copy");
		area.remove();
		return ok;
	}
}
function downloadBlob(filename, blob) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.append(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
var TABS = [
	{
		id: "proof",
		label: "Preview"
	},
	{
		id: "edit",
		label: "Shape"
	},
	{
		id: "code",
		label: "Source"
	}
];
function Studio({ spec, device, panel, screenId, blockId, notice, savedCount, onDevice, onPanel, onScreen, onBlock, onChange, onNew, onOpenShelf }) {
	const screen = spec.screens.find((item) => item.id === screenId) ?? spec.screens[0];
	const block = screen.blocks.find((item) => item.id === blockId) ?? screen.blocks[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex shrink-0 items-center gap-2 border-b border-line px-3 sm:px-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl tracking-tight",
						children: "Folio"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden min-w-0 truncate text-sm text-mute sm:block",
						children: spec.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "inline-flex min-h-11 items-center gap-2 px-2 text-sm",
							"aria-label": `Saved proofs, ${savedCount}`,
							onClick: onOpenShelf,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Archive, {
									className: "size-4",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saved" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums text-mute",
									children: savedCount
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "inline-flex min-h-11 items-center gap-1 px-2 text-sm",
							onClick: onNew,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								className: "size-4",
								"aria-hidden": "true"
							}), "New"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1 px-3 py-2 xl:hidden",
				role: "tablist",
				"aria-label": "Studio",
				children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": panel === tab.id,
					className: cx("min-h-11 flex-1 rounded-lg text-sm", panel === tab.id ? "bg-paper text-ink" : "text-mute"),
					onClick: () => onPanel(tab.id),
					children: tab.label
				}, tab.id))
			}),
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-3 mb-1 rounded-card border border-line bg-panel px-3 py-2 text-sm text-paper-dim",
				children: notice
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid min-h-0 min-w-0 flex-1 xl:grid-cols-[20rem_minmax(0,1fr)_22rem]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: cx("min-h-0 min-w-0 overflow-y-auto border-line xl:border-r", panel === "edit" ? "block" : "hidden xl:block"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {
							spec,
							screenId: screen.id,
							blockId: block?.id ?? null,
							onScreen,
							onBlock,
							onChange
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: cx("min-h-0 min-w-0 flex-col overflow-y-auto bg-ink-2", panel === "proof" ? "flex" : "hidden xl:flex"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 px-4 pt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs uppercase tracking-widest text-mute",
									children: "Live preview"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-mute",
									children: [sourceLabel(spec.source), spec.revised > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										" ",
										"· ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-nums",
											children: spec.revised
										}),
										" ",
										spec.revised === 1 ? "edit" : "edits"
									] }) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "ml-auto flex rounded-lg border border-line p-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceButton, {
										label: "Phone preview",
										pressed: device === "phone",
										onClick: () => onDevice("phone"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "size-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceButton, {
										label: "Desk preview",
										pressed: device === "desk",
										onClick: () => onDevice("desk"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "size-4" })
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cx("overflow-hidden rounded-card shadow-lift", device === "phone" ? "mx-auto max-w-sm" : "mx-auto max-w-5xl"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewFrame, {
									spec,
									device,
									selectedBlockId: block?.id ?? null,
									onChange,
									onSelect: (nextScreen, nextBlock) => {
										onScreen(nextScreen);
										onBlock(nextBlock);
									}
								})
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: cx("min-h-0 min-w-0 border-line xl:border-l", panel === "code" ? "flex flex-col" : "hidden xl:flex xl:flex-col"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourcePanel, { spec })
					})
				]
			})
		]
	});
}
function DeviceButton({ label, pressed, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		"aria-pressed": pressed,
		onClick,
		className: cx("grid size-11 place-items-center rounded-md", pressed ? "bg-paper text-ink" : "text-mute"),
		children
	});
}
var STORAGE_KEY = "folio.v1";
function loadPersisted() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		const data = JSON.parse(raw);
		if (!data || !Array.isArray(data.shelf)) return null;
		return {
			current: data.current ?? null,
			shelf: data.shelf.slice(0, 16)
		};
	} catch {
		return null;
	}
}
function upsert(items, spec) {
	return [{
		savedAt: Date.now(),
		spec
	}, ...items.filter((item) => item.spec.id !== spec.id)].slice(0, 16);
}
function FolioApp() {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [phase, setPhase] = (0, import_react.useState)("compose");
	const [brief, setBrief] = (0, import_react.useState)("");
	const [spec, setSpec] = (0, import_react.useState)(null);
	const [shelf, setShelf] = (0, import_react.useState)([]);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [device, setDevice] = (0, import_react.useState)("phone");
	const [panel, setPanel] = (0, import_react.useState)("proof");
	const [screenId, setScreenId] = (0, import_react.useState)(null);
	const [blockId, setBlockId] = (0, import_react.useState)(null);
	const [shelfOpen, setShelfOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const stored = loadPersisted();
		if (stored) {
			setShelf(stored.shelf);
			if (stored.current) {
				setSpec(stored.current);
				setBrief(stored.current.brief);
				setPhase("studio");
				setScreenId(stored.current.screens[0]?.id ?? null);
				setBlockId(stored.current.screens[0]?.blocks[0]?.id ?? null);
			}
		}
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const payload = {
			current: phase === "studio" ? spec : null,
			shelf
		};
		localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
	}, [
		ready,
		phase,
		spec,
		shelf
	]);
	(0, import_react.useEffect)(() => {
		if (!ready || phase !== "studio" || !spec) return;
		setShelf((items) => upsert(items, spec));
	}, [
		ready,
		phase,
		spec
	]);
	function openSpec(next, note) {
		setSpec(next);
		setBrief(next.brief);
		setPhase("studio");
		setScreenId(next.screens[0]?.id ?? null);
		setBlockId(next.screens[0]?.blocks[0]?.id ?? null);
		setPanel("proof");
		setNotice(note);
		setError(null);
		setShelfOpen(false);
	}
	function changeSpec(next) {
		setSpec((prev) => {
			if (!prev) return next;
			return {
				...next,
				id: prev.id,
				brief: prev.brief,
				source: prev.source,
				revised: prev.revised + 1
			};
		});
	}
	async function generate() {
		const text = brief.trim();
		if (text.length < 8) {
			setError("Write a little more about the app.");
			return;
		}
		setBusy(true);
		setError(null);
		try {
			const result = await composeWithGrok({ data: { brief: text } });
			if (result.ok) {
				openSpec(result.spec, null);
				return;
			}
			if (result.code === "unavailable") {
				openSpec(composeLocal(text), "Grok is not available here, so this proof was composed on this device.");
				return;
			}
			setError(`${result.error} You can still compose on this device.`);
		} catch {
			setError("The composer did not answer. You can still compose on this device.");
		} finally {
			setBusy(false);
		}
	}
	function composeHere() {
		const text = brief.trim();
		if (text.length < 8) {
			setError("Write a little more about the app.");
			return;
		}
		openSpec(composeLocal(text), null);
	}
	const shelfNode = shelfOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shelf, {
		items: shelf,
		onClose: () => setShelfOpen(false),
		onOpen: (next) => openSpec(next, null),
		onRemove: (id) => {
			setShelf((items) => items.filter((item) => item.spec.id !== id));
			if (spec?.id === id) {
				setSpec(null);
				setPhase("compose");
			}
		}
	}) : null;
	if (phase === "studio" && spec) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {
		spec,
		device,
		panel,
		screenId: screenId ?? spec.screens[0].id,
		blockId,
		notice,
		savedCount: shelf.filter((item) => item.spec.id !== spec.id).length + 1,
		onDevice: setDevice,
		onPanel: setPanel,
		onScreen: setScreenId,
		onBlock: setBlockId,
		onChange: changeSpec,
		onNew: () => {
			setPhase("compose");
			setNotice(null);
		},
		onOpenShelf: () => setShelfOpen(true)
	}), shelfNode] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Composer, {
		brief,
		busy,
		error,
		savedCount: shelf.length,
		onBrief: setBrief,
		onGenerate: () => void generate(),
		onDevice: composeHere,
		onSpecimen: (id) => openSpec(buildSpecimen(id), null),
		onOpenShelf: () => setShelfOpen(true)
	}), shelfNode] });
}
var SplitComponent = FolioApp;
//#endregion
export { SplitComponent as component };
