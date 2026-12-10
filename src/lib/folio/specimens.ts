import { blankBlock, nid, normalizeSpec, type AppSpec } from "@/lib/folio/model";

export type Showcase = {
  id: string;
  name: string;
  line: string;
  brief: string;
  palette: "night" | "field" | "press" | "bloom";
};

export const SHOWCASE: Showcase[] = [
  {
    id: "dawn",
    name: "Dawn ledger",
    line: "Three quiet practices before the day starts.",
    brief:
      "A calm pre-dawn habit tracker. Three quiet practices, a streak, and a short note before the day starts.",
    palette: "night",
  },
  {
    id: "field",
    name: "Field kit",
    line: "A pocket catalog of minerals from the track.",
    brief:
      "A pocket catalog of minerals and rocks I find on walks, with tags and the place I picked them up.",
    palette: "field",
  },
  {
    id: "oven",
    name: "Saturday oven",
    line: "Mix, bake, and pack for the market.",
    brief:
      "An order board for a small bakery at the Saturday market. Columns for mix, bake, and packed.",
    palette: "press",
  },
  {
    id: "desk",
    name: "Reading desk",
    line: "The book, the lines, the week's sittings.",
    brief: "A reading desk: the book I'm in, lines I want to keep, and the week's sitting times.",
    palette: "bloom",
  },
];

function build(id: string): unknown {
  if (id === "dawn") {
    return {
      name: "Dawn ledger",
      tagline: "Three quiet things before the day asks.",
      theme: { palette: "night", font: "serif", radius: "soft", density: "cozy" },
      screens: [
        {
          id: nid("s"),
          label: "Today",
          blocks: [
            {
              id: nid("b"),
              type: "hero",
              eyebrow: "Before sunrise",
              title: "Three quiet things.",
              body: "A short ledger for the hour before the day asks for anything. Keep it small enough to finish.",
              cta: "Read the note",
            },
            {
              id: nid("b"),
              type: "stats",
              items: [
                { label: "Streak", value: "12", hint: "mornings" },
                { label: "Kept", value: "3/3", hint: "today" },
                { label: "Window", value: "4:40", hint: "started" },
              ],
            },
            {
              id: nid("b"),
              type: "checklist",
              title: "The three",
              items: [
                { id: nid("i"), title: "Sit", meta: "Ten quiet minutes", done: true },
                { id: nid("i"), title: "Water", meta: "Before coffee", done: true },
                { id: nid("i"), title: "Walk the track", meta: "Out and back", done: false },
              ],
            },
          ],
        },
        {
          id: nid("s"),
          label: "Note",
          blocks: [
            {
              id: nid("b"),
              type: "notes",
              title: "What the morning was",
              items: [
                {
                  id: nid("i"),
                  title: "Thursday",
                  body: "Cold air, no wind. The track was still dark at the far fence. Left the phone inside.",
                },
                {
                  id: nid("i"),
                  title: "Yesterday",
                  body: "Sat longer than planned. The kettle clicked off on its own. That was enough.",
                },
              ],
            },
          ],
        },
      ],
    };
  }

  if (id === "field") {
    return {
      name: "Field kit",
      tagline: "What the ground gave up.",
      theme: { palette: "field", font: "sans", radius: "soft", density: "cozy" },
      screens: [
        {
          id: nid("s"),
          label: "Finds",
          blocks: [
            {
              id: nid("b"),
              type: "hero",
              eyebrow: "Field kit",
              title: "Pocket catalog.",
              body: "Minerals and rocks from the walks. Tag them by where they turned up, not by how rare they look.",
              cta: "Open the log",
            },
            {
              id: nid("b"),
              type: "catalog",
              title: "In the tin",
              items: [
                { id: nid("i"), title: "Milky quartz", meta: "Creek bed, south bend", tag: "Quartz" },
                { id: nid("i"), title: "Basalt chip", meta: "Old cutting, grey and pitted", tag: "Igneous" },
                { id: nid("i"), title: "Ochre pebble", meta: "Warm red, fits the thumb", tag: "Earth" },
                { id: nid("i"), title: "Mica flake", meta: "Caught the low sun", tag: "Spark" },
              ],
            },
          ],
        },
        {
          id: nid("s"),
          label: "Log",
          blocks: [
            {
              id: nid("b"),
              type: "table",
              title: "Where they were",
              columns: ["Specimen", "Place", "When"],
              rows: [
                ["Milky quartz", "South bend", "Tue"],
                ["Basalt chip", "Old cutting", "Tue"],
                ["Ochre pebble", "Track junction", "Sun"],
                ["Mica flake", "Granite shelf", "Sun"],
              ],
            },
          ],
        },
      ],
    };
  }

  if (id === "oven") {
    return {
      name: "Saturday oven",
      tagline: "Mix, bake, pack. Then the market.",
      theme: { palette: "press", font: "serif", radius: "sharp", density: "compact" },
      screens: [
        {
          id: nid("s"),
          label: "Bench",
          blocks: [
            {
              id: nid("b"),
              type: "hero",
              eyebrow: "Saturday market",
              title: "What's in the oven.",
              body: "Tap a card to send it down the bench. Mix, bake, then pack before the first stall opens.",
              cta: "See tickets",
            },
            {
              id: nid("b"),
              type: "board",
              title: "This morning",
              columns: [
                {
                  id: nid("c"),
                  title: "Mix",
                  cards: [
                    { id: nid("k"), title: "Olive loaf", meta: "Two tins" },
                    { id: nid("k"), title: "Seed tin", meta: "Rye and fennel" },
                  ],
                },
                {
                  id: nid("c"),
                  title: "Bake",
                  cards: [{ id: nid("k"), title: "Honey bun", meta: "Tray of eight" }],
                },
                {
                  id: nid("c"),
                  title: "Packed",
                  cards: [{ id: nid("k"), title: "Country rye", meta: "Stall A" }],
                },
              ],
            },
          ],
        },
        {
          id: nid("s"),
          label: "Tickets",
          blocks: [
            {
              id: nid("b"),
              type: "table",
              title: "Pickup",
              columns: ["Order", "Who", "When"],
              rows: [
                ["Country rye", "Mara", "8:30"],
                ["Honey buns", "Depot", "9:00"],
                ["Olive loaf", "Walk-up", "Open"],
                ["Seed tin", "Jonah", "10:15"],
              ],
            },
          ],
        },
      ],
    };
  }

  return {
    name: "Reading desk",
    tagline: "One book, a few lines, the week's sittings.",
    theme: { palette: "bloom", font: "serif", radius: "pill", density: "cozy" },
    screens: [
      {
        id: nid("s"),
        label: "Shelf",
        blocks: [
          {
            id: nid("b"),
            type: "hero",
            eyebrow: "On the desk",
            title: "The book I'm in.",
            body: "Keep the current read close, and a short stack of what comes after. No scores. Just place.",
            cta: "Kept lines",
          },
          {
            id: nid("b"),
            type: "catalog",
            title: "Stack",
            items: [
              { id: nid("i"), title: "The Living Mountain", meta: "Nan Shepherd · in hand", tag: "Now" },
              { id: nid("i"), title: "Bluets", meta: "Maggie Nelson · next", tag: "Next" },
              { id: nid("i"), title: "Upstream", meta: "Mary Oliver · essays", tag: "Next" },
              { id: nid("i"), title: "Arctic Dreams", meta: "Barry Lopez · winter", tag: "Later" },
            ],
          },
        ],
      },
      {
        id: nid("s"),
        label: "Lines",
        blocks: [
          {
            id: nid("b"),
            type: "notes",
            title: "Worth keeping",
            items: [
              {
                id: nid("i"),
                title: "Shepherd",
                body: "The eye sees what it didn't look for.",
              },
              {
                id: nid("i"),
                title: "Oliver",
                body: "Attention is the beginning of devotion.",
              },
            ],
          },
        ],
      },
      {
        id: nid("s"),
        label: "Week",
        blocks: [
          {
            id: nid("b"),
            type: "schedule",
            title: "Sittings",
            items: [
              { id: nid("i"), when: "Mon", title: "Dawn", detail: "Twenty pages, lamp on" },
              { id: nid("i"), when: "Wed", title: "Lunch", detail: "One essay, no phone" },
              { id: nid("i"), when: "Sat", title: "Long", detail: "The chair by the window" },
              { id: nid("i"), when: "Sun", title: "Copy", detail: "Write one line by hand" },
            ],
          },
        ],
      },
    ],
  };
}

export function buildSpecimen(id: string): AppSpec {
  const showcase = SHOWCASE.find((item) => item.id === id) ?? SHOWCASE[0];
  const spec = normalizeSpec(build(showcase.id), {
    brief: showcase.brief,
    source: "specimen",
  });
  if (!spec.screens[0]?.blocks.some((block) => block.type === "hero")) {
    spec.screens[0]?.blocks.unshift(blankBlock("hero"));
  }
  return spec;
}
