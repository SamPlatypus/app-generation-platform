import { X } from "lucide-react";
import type { AppSpec } from "@/lib/folio/model";
import { sourceLabel } from "@/lib/folio/model";
import { ago } from "@/components/folio/ui";

export type ShelfItem = { savedAt: number; spec: AppSpec };

export function Shelf({
  items,
  onOpen,
  onRemove,
  onClose,
}: {
  items: ShelfItem[];
  onOpen: (spec: AppSpec) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-30">
      <button type="button" aria-label="Close saved proofs" className="absolute inset-0 bg-ink/80" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Saved proofs"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line bg-ink-2"
      >
        <div className="flex items-center justify-between px-5 py-4">
          <h2 className="font-display text-2xl">Saved proofs</h2>
          <button type="button" aria-label="Close" className="grid size-11 place-items-center" onClick={onClose}>
            <X className="size-5" />
          </button>
        </div>
        {items.length === 0 ? (
          <p className="px-5 text-sm text-mute">Proofs you compose stay on this device.</p>
        ) : (
          <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 pb-6">
            {items.map((item) => (
              <li key={item.spec.id} className="rounded-card border border-line p-3">
                <p className="font-medium">{item.spec.name}</p>
                <p className="mt-1 text-sm text-mute">
                  {sourceLabel(item.spec.source)} · <span className="tabular-nums">{ago(item.savedAt)}</span>
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="min-h-11 rounded-lg bg-paper px-3 text-sm font-medium text-ink"
                    onClick={() => onOpen(item.spec)}
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    className="min-h-11 rounded-lg px-3 text-sm text-mute"
                    onClick={() => onRemove(item.spec.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
