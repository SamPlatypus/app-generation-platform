import { Archive, ArrowRight } from "lucide-react";
import { SHOWCASE, type Showcase } from "@/lib/folio/specimens";
import { paletteById, type PaletteId } from "@/lib/folio/model";
import { Button } from "@/components/folio/ui";

const STEPS = ["Describe", "Preview", "Shape", "Export"];

const STARTERS = [
  "A packing list for a camper trip, with water, stove, blankets, and maps",
  "Inventory for a one-person pottery studio called Clayroom",
  "A weekly schedule for a small chemistry bench",
];

export function Composer({
  brief,
  busy,
  error,
  savedCount,
  onBrief,
  onGenerate,
  onDevice,
  onSpecimen,
  onOpenShelf,
}: {
  brief: string;
  busy: boolean;
  error: string | null;
  savedCount: number;
  onBrief: (value: string) => void;
  onGenerate: () => void;
  onDevice: () => void;
  onSpecimen: (id: string) => void;
  onOpenShelf: () => void;
}) {
  const tooShort = brief.trim().length > 0 && brief.trim().length < 8;

  return (
    <div className="min-h-dvh">
      <header className="flex items-center gap-3 px-5 py-5 sm:px-8">
        <p className="font-display text-2xl tracking-tight">Folio</p>
        <p className="hidden text-xs uppercase tracking-widest text-mute sm:block">App foundry</p>
        {savedCount > 0 ? (
          <button
            type="button"
            onClick={onOpenShelf}
            className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-card px-3 text-sm text-paper"
          >
            <Archive className="size-4" aria-hidden="true" />
            Saved
            <span className="tabular-nums text-mute">{savedCount}</span>
          </button>
        ) : null}
      </header>

      <main className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <section>
          <p className="text-xs uppercase tracking-widest text-accent">From a sentence</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-none text-balance sm:text-5xl">
            Describe the app. Leave with the source.
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-mute">
            Write what it should do. Folio sets a working proof — screens, sample data, and a
            visual editor — then exports the files.
          </p>
          <ol className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper">
            {STEPS.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                <span className="tabular-nums text-accent">0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>

          <form
            className="mt-6 rounded-card bg-paper p-2 text-ink shadow-lift sm:mt-8"
            onSubmit={(event) => {
              event.preventDefault();
              if (!busy) onGenerate();
            }}
          >
            <label className="block" htmlFor="brief">
              <span className="block px-3 pt-3 text-xs uppercase tracking-widest text-ink/60">Brief</span>
              <textarea
                id="brief"
                value={brief}
                maxLength={1200}
                placeholder="A Saturday order board for a small bakery. Columns for mix, bake, and packed, plus a ticket list."
                className="min-h-24 w-full resize-y bg-transparent px-3 py-3 text-lg leading-relaxed text-ink outline-none placeholder:text-ink/40 sm:min-h-48"
                onChange={(event) => onBrief(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                    event.preventDefault();
                    if (!busy) onGenerate();
                  }
                }}
              />
            </label>
            <div className="flex flex-wrap items-center gap-2 px-3 pb-3">
              <span className="text-xs tabular-nums text-ink/60">{brief.length}/1200</span>
              <div className="ml-auto flex flex-wrap gap-2">
                <Button tone="ink" onClick={onDevice} disabled={busy}>
                  On this device
                </Button>
                <Button type="submit" disabled={busy || brief.trim().length < 8}>
                  {busy ? "Composing with Grok" : "Generate proof"}
                  {busy ? null : <ArrowRight className="size-4" aria-hidden="true" />}
                </Button>
              </div>
            </div>
          </form>
          <p className="mt-3 text-sm text-mute" aria-live="polite">
            {error
              ? error
              : tooShort
                ? "Add a little more so Folio knows what to make."
                : "Generate asks the server to compose with Grok. On this device never leaves the browser."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {STARTERS.map((starter) => (
              <button
                key={starter}
                type="button"
                className="min-h-11 rounded-full border border-line px-3 text-left text-sm text-paper"
                onClick={() => onBrief(starter)}
              >
                {starter}
              </button>
            ))}
          </div>
        </section>

        <section aria-label="Specimens">
          <h2 className="text-xs uppercase tracking-widest text-mute">Specimens</h2>
          <p className="mt-2 text-sm text-mute">Open a finished proof and start shaping it.</p>
          <ul className="mt-4 space-y-3">
            {SHOWCASE.map((item) => (
              <li key={item.id}>
                <SpecimenCard item={item} onOpen={() => onSpecimen(item.id)} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

function SpecimenCard({ item, onOpen }: { item: Showcase; onOpen: () => void }) {
  const tone = paletteById(item.palette as PaletteId);
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full min-h-11 items-center gap-4 rounded-card border border-line bg-panel p-3 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
    >
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-lg font-display text-lg"
        style={{ background: tone.accent, color: tone.onAccent }}
      >
        {item.name.slice(0, 1)}
      </span>
      <span className="min-w-0">
        <span className="block font-medium">{item.name}</span>
        <span className="block truncate text-sm text-mute">{item.line}</span>
      </span>
    </button>
  );
}
