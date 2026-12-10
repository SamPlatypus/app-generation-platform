import { normalizeSpec, type AppSpec, type PaletteId } from "@/lib/folio/model";

type Kind = "board" | "catalog" | "dashboard" | "schedule" | "journal" | "landing" | "tracker";

const KINDS: { id: Kind; keys: string[] }[] = [
  { id: "board", keys: ["kanban", "order board", "pipeline", "column", "bakery", "ticket", "oven"] },
  {
    id: "catalog",
    keys: ["catalog", "collection", "inventory", "directory", "shop", "mineral", "rock", "product", "library"],
  },
  { id: "dashboard", keys: ["dashboard", "metric", "analytics", "kpi", "revenue", "admin"] },
  { id: "schedule", keys: ["schedule", "planner", "timetable", "calendar", "appointment", "class"] },
  { id: "journal", keys: ["journal", "diary", "notebook", "quote", "reading", "notes"] },
  { id: "landing", keys: ["landing", "marketing", "homepage", "portfolio", "website", "studio site"] },
  { id: "tracker", keys: ["todo", "to-do", "habit", "tracker", "checklist", "task", "packing", "routine"] },
];

const FALLBACK_NAME: Record<Kind, string> = {
  board: "Order board",
  catalog: "Field catalog",
  dashboard: "Floor",
  schedule: "Week plan",
  journal: "Day book",
  landing: "Studio",
  tracker: "Day ledger",
};

function titleCase(value: string): string {
  return value.replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
}

function detect(brief: string): Kind {
  const hay = brief.toLowerCase();
  let best: Kind = "tracker";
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

function inferName(brief: string, fallback: string): string {
  const named = brief.match(/\b(?:called|named)\s+["“']?([A-Za-z][\w'’\- ]{1,32})/);
  if (named) {
    const clean = named[1].replace(/["”'].*$/, "").trim();
    if (clean) return titleCase(clean).slice(0, 32);
  }
  const phrase = brief.match(/\bfor\s+(?:a|an|my|the|our)?\s*([^.,]{3,60})/i);
  if (phrase) {
    const trimmed = phrase[1]
      .replace(/\b(with|including)\b[\s\S]*$/i, "")
      .replace(/^(a|an|the|my|our)\s+/i, "")
      .trim();
    const words = trimmed.split(/\s+/).slice(0, 4).join(" ");
    if (words.length >= 3) return titleCase(words).slice(0, 32);
  }
  return fallback;
}

function inferPalette(brief: string, kind: Kind): PaletteId {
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

function pullList(brief: string): string[] | null {
  const chunks = brief.split(/,| and /i).map((part) =>
    part
      .replace(/^.*\b(with|including)\b/i, "")
      .replace(/^(a|an|the|my|our)\s+/i, "")
      .replace(/[.]+$/g, "")
      .trim(),
  );
  const items = chunks.filter((part) => part.length > 1 && part.length < 32 && part.split(/\s+/).length <= 4);
  if (items.length < 3) return null;
  return items.slice(0, 6).map((item) => titleCase(item));
}

function firstSentence(brief: string, max: number): string {
  const sentence = brief.split(/(?<=[.!?])\s/)[0]?.trim() || brief.trim();
  if (sentence.length <= max) return sentence;
  return `${sentence.slice(0, max - 1).trimEnd()}…`;
}

function checklistFrom(brief: string, name: string) {
  const pulled = pullList(brief);
  const titles = pulled ?? [`Open ${name}`, "Do the next small thing", "Leave a note", "Close the loop"];
  return {
    type: "checklist",
    title: "In play",
    items: titles.map((title, index) => ({
      title,
      meta: index === 0 ? "Start here" : "When you can",
      done: false,
    })),
  };
}

function draftFor(kind: Kind, brief: string, name: string) {
  const tagline = firstSentence(brief, 90);
  const hero = {
    type: "hero",
    eyebrow: "Proof",
    title: name,
    body: brief.trim().slice(0, 280),
    cta: kind === "landing" ? "See the work" : "Open the list",
  };

  if (kind === "board") {
    const pulled = pullList(brief);
    const cards = (pulled ?? ["First order", "Second order", "Third order", "Fourth order"]).slice(0, 4);
    return {
      name,
      tagline,
      theme: { palette: inferPalette(brief, kind), font: "serif", radius: "sharp", density: "compact" },
      screens: [
        {
          label: "Board",
          blocks: [
            { ...hero, cta: "See the register" },
            {
              type: "board",
              title: "Moving",
              columns: [
                { title: "Ready", cards: cards.slice(0, 2).map((title) => ({ title, meta: "Waiting" })) },
                { title: "Doing", cards: cards.slice(2, 3).map((title) => ({ title, meta: "Now" })) },
                { title: "Done", cards: cards.slice(3, 4).map((title) => ({ title, meta: "Out" })) },
              ],
            },
          ],
        },
        {
          label: "Register",
          blocks: [
            {
              type: "table",
              title: "Tickets",
              columns: ["Item", "Note", "State"],
              rows: cards.map((title, index) => [title, "From the brief", index === 0 ? "Ready" : "Held"]),
            },
          ],
        },
      ],
    };
  }

  if (kind === "catalog") {
    const pulled = pullList(brief) ?? ["First piece", "Second piece", "Third piece", "Fourth piece"];
    return {
      name,
      tagline,
      theme: { palette: inferPalette(brief, kind), font: "sans", radius: "soft", density: "cozy" },
      screens: [
        {
          label: "Catalog",
          blocks: [
            hero,
            {
              type: "catalog",
              title: "Held here",
              items: pulled.map((title, index) => ({
                title,
                meta: "Noted from the brief",
                tag: index % 2 === 0 ? "New" : "Kept",
              })),
            },
          ],
        },
        {
          label: "Log",
          blocks: [
            {
              type: "table",
              title: "Register",
              columns: ["Name", "Note", "Tag"],
              rows: pulled.map((title, index) => [title, "From the brief", index % 2 === 0 ? "New" : "Kept"]),
            },
          ],
        },
      ],
    };
  }

  if (kind === "dashboard") {
    return {
      name,
      tagline,
      theme: { palette: inferPalette(brief, kind), font: "sans", radius: "sharp", density: "compact" },
      screens: [
        {
          label: "Floor",
          blocks: [
            hero,
            {
              type: "stats",
              items: [
                { label: "Open", value: "18", hint: "now" },
                { label: "Done", value: "42", hint: "week" },
                { label: "Wait", value: "6", hint: "held" },
              ],
            },
            {
              type: "table",
              title: "Latest",
              columns: ["Name", "Owner", "State"],
              rows: [
                ["North queue", "Floor", "Open"],
                ["Afternoon run", "Desk", "Moving"],
                ["Closeout", "You", "Held"],
              ],
            },
          ],
        },
      ],
    };
  }

  if (kind === "schedule") {
    return {
      name,
      tagline,
      theme: { palette: inferPalette(brief, kind), font: "sans", radius: "soft", density: "cozy" },
      screens: [
        {
          label: "Week",
          blocks: [
            hero,
            {
              type: "schedule",
              title: "The plan",
              items: [
                { when: "Mon", title: "Set the week", detail: "One look, no reshuffle yet" },
                { when: "Wed", title: "Middle check", detail: "Move what slipped" },
                { when: "Fri", title: "Close", detail: "Leave Monday a clear first block" },
              ],
            },
          ],
        },
        {
          label: "List",
          blocks: [checklistFrom(brief, name)],
        },
      ],
    };
  }

  if (kind === "journal") {
    return {
      name,
      tagline,
      theme: { palette: inferPalette(brief, kind), font: "serif", radius: "soft", density: "cozy" },
      screens: [
        {
          label: "Today",
          blocks: [
            hero,
            {
              type: "notes",
              title: "Kept",
              items: [
                { title: "Just now", body: brief.trim().slice(0, 180) },
                { title: "Earlier", body: "A line from before this proof existed. Replace it." },
              ],
            },
          ],
        },
        {
          label: "Practice",
          blocks: [checklistFrom(brief, name)],
        },
      ],
    };
  }

  if (kind === "landing") {
    const pulled = pullList(brief) ?? ["First offer", "Second offer", "Third offer"];
    return {
      name,
      tagline,
      theme: { palette: inferPalette(brief, kind), font: "serif", radius: "soft", density: "cozy" },
      screens: [
        {
          label: "Home",
          blocks: [
            { ...hero, cta: "Start" },
            {
              type: "stats",
              items: [
                { label: "Since", value: "2019", hint: "working" },
                { label: "Seats", value: "1", hint: "studio" },
                { label: "Wait", value: "Short", hint: "books" },
              ],
            },
            {
              type: "catalog",
              title: "What we do",
              items: pulled.slice(0, 4).map((title) => ({ title, meta: "Named in the brief", tag: "Offer" })),
            },
          ],
        },
      ],
    };
  }

  return {
    name,
    tagline,
    theme: { palette: inferPalette(brief, kind), font: "serif", radius: "soft", density: "cozy" },
    screens: [
      {
        label: "Today",
        blocks: [
          hero,
          {
            type: "stats",
            items: [
              { label: "Open", value: String(pullList(brief)?.length ?? 4), hint: "items" },
              { label: "Done", value: "0", hint: "so far" },
              { label: "Streak", value: "1", hint: "day" },
            ],
          },
          checklistFrom(brief, name),
        ],
      },
      {
        label: "Note",
        blocks: [
          {
            type: "notes",
            title: "Margin",
            items: [{ title: "Why this exists", body: brief.trim().slice(0, 220) }],
          },
        ],
      },
    ],
  };
}

export function composeLocal(brief: string): AppSpec {
  const clean = brief.trim();
  const kind = detect(clean);
  const name = inferName(clean, FALLBACK_NAME[kind]);
  return normalizeSpec(draftFor(kind, clean, name), { brief: clean, source: "device" });
}
