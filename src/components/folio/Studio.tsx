import { Archive, Monitor, Plus, Smartphone } from "lucide-react";
import type { AppSpec } from "@/lib/folio/model";
import { sourceLabel } from "@/lib/folio/model";
import { Editor } from "@/components/folio/Editor";
import { PreviewFrame } from "@/components/folio/PreviewFrame";
import { SourcePanel } from "@/components/folio/SourcePanel";
import { cx } from "@/components/folio/ui";

export type StudioPanel = "proof" | "edit" | "code";
export type Device = "phone" | "desk";

const TABS: { id: StudioPanel; label: string }[] = [
  { id: "proof", label: "Preview" },
  { id: "edit", label: "Shape" },
  { id: "code", label: "Source" },
];

export function Studio({
  spec,
  device,
  panel,
  screenId,
  blockId,
  notice,
  savedCount,
  onDevice,
  onPanel,
  onScreen,
  onBlock,
  onChange,
  onNew,
  onOpenShelf,
}: {
  spec: AppSpec;
  device: Device;
  panel: StudioPanel;
  screenId: string;
  blockId: string | null;
  notice: string | null;
  savedCount: number;
  onDevice: (device: Device) => void;
  onPanel: (panel: StudioPanel) => void;
  onScreen: (id: string) => void;
  onBlock: (id: string) => void;
  onChange: (spec: AppSpec) => void;
  onNew: () => void;
  onOpenShelf: () => void;
}) {
  const screen = spec.screens.find((item) => item.id === screenId) ?? spec.screens[0];
  const block = screen.blocks.find((item) => item.id === blockId) ?? screen.blocks[0];

  return (
    <div className="flex h-dvh flex-col">
      <header className="flex shrink-0 items-center gap-2 border-b border-line px-3 sm:px-4">
        <p className="font-display text-xl tracking-tight">Folio</p>
        <p className="hidden min-w-0 truncate text-sm text-mute sm:block">{spec.name}</p>
        <div className="ml-auto flex items-center">
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 px-2 text-sm"
            aria-label={`Saved proofs, ${savedCount}`}
            onClick={onOpenShelf}
          >
            <Archive className="size-4" aria-hidden="true" />
            <span>Saved</span>
            <span className="tabular-nums text-mute">{savedCount}</span>
          </button>
          <button type="button" className="inline-flex min-h-11 items-center gap-1 px-2 text-sm" onClick={onNew}>
            <Plus className="size-4" aria-hidden="true" />
            New
          </button>
        </div>
      </header>

      <div className="flex gap-1 px-3 py-2 xl:hidden" role="tablist" aria-label="Studio">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={panel === tab.id}
            className={cx(
              "min-h-11 flex-1 rounded-lg text-sm",
              panel === tab.id ? "bg-paper text-ink" : "text-mute",
            )}
            onClick={() => onPanel(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {notice ? (
        <p className="mx-3 mb-1 rounded-card border border-line bg-panel px-3 py-2 text-sm text-paper-dim">{notice}</p>
      ) : null}

      <div className="grid min-h-0 min-w-0 flex-1 xl:grid-cols-[20rem_minmax(0,1fr)_22rem]">
        <section className={cx("min-h-0 min-w-0 overflow-y-auto border-line xl:border-r", panel === "edit" ? "block" : "hidden xl:block")}>
          <Editor
            spec={spec}
            screenId={screen.id}
            blockId={block?.id ?? null}
            onScreen={onScreen}
            onBlock={onBlock}
            onChange={onChange}
          />
        </section>

        <section
          className={cx(
            "min-h-0 min-w-0 flex-col overflow-y-auto bg-ink-2",
            panel === "proof" ? "flex" : "hidden xl:flex",
          )}
        >
          <div className="flex flex-wrap items-center gap-2 px-4 pt-4">
            <p className="text-xs uppercase tracking-widest text-mute">Live preview</p>
            <p className="text-sm text-mute">
              {sourceLabel(spec.source)}
              {spec.revised > 0 ? (
                <>
                  {" "}
                  · <span className="tabular-nums">{spec.revised}</span> {spec.revised === 1 ? "edit" : "edits"}
                </>
              ) : null}
            </p>
            <div className="ml-auto flex rounded-lg border border-line p-1">
              <DeviceButton
                label="Phone preview"
                pressed={device === "phone"}
                onClick={() => onDevice("phone")}
              >
                <Smartphone className="size-4" />
              </DeviceButton>
              <DeviceButton label="Desk preview" pressed={device === "desk"} onClick={() => onDevice("desk")}>
                <Monitor className="size-4" />
              </DeviceButton>
            </div>
          </div>
          <div className="p-4">
            <div
              className={cx(
                "overflow-hidden rounded-card shadow-lift",
                device === "phone" ? "mx-auto max-w-sm" : "mx-auto max-w-5xl",
              )}
            >
              <PreviewFrame
                spec={spec}
                device={device}
                selectedBlockId={block?.id ?? null}
                onChange={onChange}
                onSelect={(nextScreen, nextBlock) => {
                  onScreen(nextScreen);
                  onBlock(nextBlock);
                }}
              />
            </div>
          </div>
        </section>

        <section
          className={cx(
            "min-h-0 min-w-0 border-line xl:border-l",
            panel === "code" ? "flex flex-col" : "hidden xl:flex xl:flex-col",
          )}
        >
          <SourcePanel spec={spec} />
        </section>
      </div>
    </div>
  );
}

function DeviceButton({
  label,
  pressed,
  onClick,
  children,
}: {
  label: string;
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      className={cx("grid size-11 place-items-center rounded-md", pressed ? "bg-paper text-ink" : "text-mute")}
    >
      {children}
    </button>
  );
}
