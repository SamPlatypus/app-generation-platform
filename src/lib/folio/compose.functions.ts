import { createServerFn } from "@tanstack/react-start";
import { normalizeSpec, type AppSpec } from "@/lib/folio/model";

const SYSTEM = `You compose a small working app from a plain-language brief for a product called Folio.
Return one JSON object and nothing else. No markdown.

The object is rendered as a real mini-app and exported as source, so the copy must be specific, concrete, and short. Never use placeholder latin. Invent plausible sample data that belongs to this brief.

Shape:
{
  "name": string, at most 28 characters,
  "tagline": string, at most 90 characters,
  "theme": {
    "palette": "press" | "night" | "tide" | "bloom" | "field" | "slate",
    "font": "serif" | "sans" | "mono",
    "radius": "sharp" | "soft" | "pill",
    "density": "cozy" | "compact"
  },
  "screens": [
    { "label": string, at most 16 characters, "blocks": [Block, ...] }
  ]
}

Block is one of:
- {"type":"hero","eyebrow":"","title":"","body":"","cta":""}
- {"type":"stats","items":[{"label":"","value":"","hint":""}]} with 3 items
- {"type":"checklist","title":"","items":[{"title":"","meta":"","done":false}]} with 3 to 6 items
- {"type":"board","title":"","columns":[{"title":"","cards":[{"title":"","meta":""}]}]} with 3 columns and 1 to 3 cards each
- {"type":"catalog","title":"","items":[{"title":"","meta":"","tag":""}]} with 4 items
- {"type":"notes","title":"","items":[{"title":"","body":""}]} with 2 or 3 items
- {"type":"schedule","title":"","items":[{"when":"","title":"","detail":""}]} with 3 or 4 items
- {"type":"table","title":"","columns":["","",""],"rows":[["","",""]]} with 3 or 4 rows

Rules:
- Use 2 screens unless the brief is truly one job, then 1. Never more than 3.
- The first screen starts with a hero, then 1 to 3 more blocks.
- Match palette to mood: night for dark or dawn, field for nature, bloom for books and personal notes, tide for water and calm, slate for numbers, press for craft and food.
- Do not include id fields.`;

type ComposeResult =
  | { ok: true; spec: AppSpec }
  | { ok: false; code: "unavailable" | "failed" | "invalid"; error: string };

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenced ? fenced[1] : trimmed;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("No JSON object");
  return JSON.parse(raw.slice(start, end + 1)) as unknown;
}

function messageText(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .map((part) => {
      if (part && typeof part === "object" && "text" in part && typeof part.text === "string") return part.text;
      return "";
    })
    .join("");
}

async function complete(apiKey: string, messages: { role: string; content: string }[], jsonMode: boolean) {
  return fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    signal: AbortSignal.timeout(28_000),
    body: JSON.stringify({
      model: "grok-4.5",
      temperature: 0.4,
      max_tokens: 2200,
      ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
      messages,
    }),
  });
}

export const composeWithGrok = createServerFn({ method: "POST" })
  .validator((input: { brief: string }) => input)
  .handler(async ({ data }): Promise<ComposeResult> => {
    const brief = typeof data?.brief === "string" ? data.brief.trim() : "";
    if (brief.length < 8) {
      return { ok: false, code: "invalid", error: "Write a little more about the app." };
    }
    if (brief.length > 1200) {
      return { ok: false, code: "invalid", error: "Keep the brief under 1200 characters." };
    }

    const apiKey = process.env.XAI_API_KEY?.trim();
    if (!apiKey) {
      return { ok: false, code: "unavailable", error: "Grok is not available in this environment." };
    }

    const messages = [
      { role: "system", content: SYSTEM },
      { role: "user", content: `Brief:\n${brief}` },
    ];

    try {
      let usedRetry = false;
      let response = await complete(apiKey, messages, true);
      if (response.status === 400) {
        usedRetry = true;
        response = await complete(apiKey, messages, false);
      }
      if (response.status === 401 || response.status === 403) {
        return { ok: false, code: "unavailable", error: "Grok is not available in this environment." };
      }
      if (response.status === 429) {
        return { ok: false, code: "failed", error: "Grok is busy right now. Try again in a moment." };
      }
      if (!response.ok) {
        return { ok: false, code: "failed", error: "Grok could not compose that just now." };
      }

      const body = (await response.json()) as { choices?: { message?: { content?: unknown } }[] };
      const text = messageText(body.choices?.[0]?.message?.content);
      try {
        const spec = normalizeSpec(extractJson(text), { brief, source: "grok" });
        return { ok: true, spec };
      } catch {
        if (usedRetry) {
          return { ok: false, code: "failed", error: "Grok returned a proof Folio could not read." };
        }
        const repair = await complete(
          apiKey,
          [
            ...messages,
            { role: "assistant", content: text.slice(0, 4000) },
            { role: "user", content: "That was not valid JSON for the schema. Return only the JSON object." },
          ],
          true,
        );
        if (!repair.ok) return { ok: false, code: "failed", error: "Grok returned a proof Folio could not read." };
        const repairBody = (await repair.json()) as { choices?: { message?: { content?: unknown } }[] };
        const repaired = messageText(repairBody.choices?.[0]?.message?.content);
        try {
          const spec = normalizeSpec(extractJson(repaired), { brief, source: "grok" });
          return { ok: true, spec };
        } catch {
          return { ok: false, code: "failed", error: "Grok returned a proof Folio could not read." };
        }
      }
    } catch {
      return { ok: false, code: "failed", error: "The composer did not answer in time." };
    }
  });
