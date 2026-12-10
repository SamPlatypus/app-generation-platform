import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import {
  BLOCK_LABEL,
  blankBlock,
  blockSummary,
  moveItem,
  nid,
  PALETTES,
  withScreen,
  type AppSpec,
  type Block,
  type BlockType,
  type CheckItem,
  type DensityId,
  type FontId,
  type PaletteId,
  type RadiusId,
} from "@/lib/folio/model";
import { Field, controlClass, cx } from "@/components/folio/ui";

const FONTS: { id: FontId; label: string }[] = [
  { id: "serif", label: "Serif" },
  { id: "sans", label: "Sans" },
  { id: "mono", label: "Mono" },
];

const RADII: { id: RadiusId; label: string }[] = [
  { id: "sharp", label: "Sharp" },
  { id: "soft", label: "Soft" },
  { id: "pill", label: "Round" },
];

const DENSITIES: { id: DensityId; label: string }[] = [
  { id: "cozy", label: "Cozy" },
  { id: "compact", label: "Compact" },
];

const ADDABLE: BlockType[] = [
  "hero",
  "stats",
  "checklist",
  "board",
  "catalog",
  "notes",
  "schedule",
  "table",
];

export function Editor({
  spec,
  screenId,
  blockId,
  onScreen,
  onBlock,
  onChange,
}: {
  spec: AppSpec;
  screenId: string;
  blockId: string | null;
  onScreen: (id: string) => void;
  onBlock: (id: string) => void;
  onChange: (spec: AppSpec) => void;
}) {
  const screen = spec.screens.find((item) => item.id === screenId) ?? spec.screens[0];

  function commit(next: AppSpec) {
    onChange(next);
  }

  function patchScreen(blocks: Block[]) {
    commit(withScreen(spec, screen.id, (current) => ({ ...current, blocks })));
  }

  return (
    <div className="space-y-6 p-4 safe-bottom">
      <div>
        <h2 className="text-xs uppercase tracking-widest text-mute">Shape</h2>
        <div className="mt-3 space-y-3">
          <Field label="Name">
            <input
              className={controlClass}
              value={spec.name}
              maxLength={32}
              onChange={(event) => commit({ ...spec, name: event.target.value })}
            />
          </Field>
          <Field label="Tagline">
            <input
              className={controlClass}
              value={spec.tagline}
              maxLength={100}
              onChange={(event) => commit({ ...spec, tagline: event.target.value })}
            />
          </Field>
        </div>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-widest text-mute">Palette</h3>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {PALETTES.map((tone) => {
            const on = spec.theme.palette === tone.id;
            return (
              <button
                key={tone.id}
                type="button"
                aria-pressed={on}
                onClick={() => commit({ ...spec, theme: { ...spec.theme, palette: tone.id as PaletteId } })}
                className={cx(
                  "min-h-11 rounded-lg border px-2 py-2 text-left text-xs",
                  on ? "border-accent" : "border-line",
                )}
              >
                <span className="mb-1.5 flex gap-1" aria-hidden="true">
                  <span className="size-4 rounded-sm" style={{ background: tone.paper }} />
                  <span className="size-4 rounded-sm" style={{ background: tone.ink }} />
                  <span className="size-4 rounded-sm" style={{ background: tone.accent }} />
                </span>
                {tone.name}
              </button>
            );
          })}
        </div>
        <div className="mt-3 space-y-2">
          <Segment
            label="Type"
            value={spec.theme.font}
            options={FONTS}
            onChange={(font) => commit({ ...spec, theme: { ...spec.theme, font } })}
          />
          <Segment
            label="Corners"
            value={spec.theme.radius}
            options={RADII}
            onChange={(radius) => commit({ ...spec, theme: { ...spec.theme, radius } })}
          />
          <Segment
            label="Density"
            value={spec.theme.density}
            options={DENSITIES}
            onChange={(density) => commit({ ...spec, theme: { ...spec.theme, density } })}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs uppercase tracking-widest text-mute">Screens</h3>
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-1 px-2 text-sm disabled:opacity-40"
            disabled={spec.screens.length >= 3}
            onClick={() => {
              const added = { id: nid("s"), label: "Notes", blocks: [blankBlock("notes")] };
              commit({ ...spec, screens: [...spec.screens, added] });
              onScreen(added.id);
              onBlock(added.blocks[0].id);
            }}
          >
            <Plus className="size-4" aria-hidden="true" />
            Add
          </button>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {spec.screens.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === screen.id}
              className={cx(
                "min-h-11 rounded-full border px-3 text-sm",
                item.id === screen.id ? "border-accent bg-accent text-accent-ink" : "border-line",
              )}
              onClick={() => {
                onScreen(item.id);
                onBlock(item.blocks[0]?.id ?? "");
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-3">
          <Field label="Screen name">
            <input
              className={controlClass}
              value={screen.label}
              maxLength={18}
              onChange={(event) =>
                commit(
                  withScreen(spec, screen.id, (current) => ({
                    ...current,
                    label: event.target.value,
                  })),
                )
              }
            />
          </Field>
        </div>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-widest text-mute">Blocks</h3>
        <ul className="mt-3 space-y-2">
          {screen.blocks.map((block, index) => {
            const open = block.id === blockId;
            return (
              <li key={block.id} className={cx("rounded-lg border", open ? "border-accent" : "border-line")}>
                <div className="flex items-stretch">
                  <button
                    type="button"
                    className="min-h-11 min-w-0 flex-1 px-3 py-2 text-left"
                    aria-expanded={open}
                    onClick={() => onBlock(block.id)}
                  >
                    <span className="block text-xs uppercase tracking-widest text-mute">
                      {BLOCK_LABEL[block.type]}
                    </span>
                    <span className="block truncate text-sm">{blockSummary(block)}</span>
                  </button>
                  <IconButton
                    label="Move block up"
                    disabled={index === 0}
                    onClick={() => patchScreen(moveItem(screen.blocks, index, -1))}
                  >
                    <ChevronUp className="size-4" />
                  </IconButton>
                  <IconButton
                    label="Move block down"
                    disabled={index === screen.blocks.length - 1}
                    onClick={() => patchScreen(moveItem(screen.blocks, index, 1))}
                  >
                    <ChevronDown className="size-4" />
                  </IconButton>
                  <IconButton
                    label="Remove block"
                    disabled={screen.blocks.length < 2}
                    onClick={() => {
                      const next = screen.blocks.filter((item) => item.id !== block.id);
                      patchScreen(next);
                      if (open) onBlock(next[0]?.id ?? "");
                    }}
                  >
                    <Trash2 className="size-4" />
                  </IconButton>
                </div>
                {open ? (
                  <div className="space-y-3 border-t border-line px-3 py-3">
                    <BlockFields
                      block={block}
                      onPatch={(next) =>
                        patchScreen(screen.blocks.map((item) => (item.id === next.id ? next : item)))
                      }
                    />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
        <div className="mt-3 flex flex-wrap gap-2">
          {ADDABLE.map((type) => (
            <button
              key={type}
              type="button"
              className="min-h-11 rounded-full border border-line px-3 text-sm disabled:opacity-40"
              disabled={screen.blocks.length >= 6}
              onClick={() => {
                const added = blankBlock(type);
                patchScreen([...screen.blocks, added]);
                onBlock(added.id);
              }}
            >
              {BLOCK_LABEL[type]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function IconButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid w-11 shrink-0 place-items-center text-mute disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function Segment<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div>
      <p className="mb-1.5 text-xs uppercase tracking-widest text-mute">{label}</p>
      <div className="grid grid-cols-3 gap-1 rounded-lg border border-line p-1">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === value}
            className={cx(
              "min-h-11 rounded-md text-sm",
              option.id === value ? "bg-paper text-ink" : "text-paper",
            )}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function BlockFields({ block, onPatch }: { block: Block; onPatch: (block: Block) => void }) {
  switch (block.type) {
    case "hero":
      return (
        <div className="space-y-3">
          <Field label="Eyebrow">
            <input
              className={controlClass}
              value={block.eyebrow}
              maxLength={32}
              onChange={(event) => onPatch({ ...block, eyebrow: event.target.value })}
            />
          </Field>
          <Field label="Title">
            <input
              className={controlClass}
              value={block.title}
              maxLength={80}
              onChange={(event) => onPatch({ ...block, title: event.target.value })}
            />
          </Field>
          <Field label="Body">
            <textarea
              className={cx(controlClass, "min-h-24 py-2")}
              value={block.body}
              maxLength={320}
              onChange={(event) => onPatch({ ...block, body: event.target.value })}
            />
          </Field>
          <Field label="Button">
            <input
              className={controlClass}
              value={block.cta}
              maxLength={28}
              onChange={(event) => onPatch({ ...block, cta: event.target.value })}
            />
          </Field>
        </div>
      );
    case "stats":
      return (
        <div className="space-y-3">
          {block.items.map((item, index) => (
            <div key={`${block.id}-${index}`} className="grid grid-cols-3 gap-2">
              <input
                aria-label={`Stat ${index + 1} value`}
                className={controlClass}
                value={item.value}
                maxLength={12}
                onChange={(event) => {
                  const items = block.items.slice();
                  items[index] = { ...item, value: event.target.value };
                  onPatch({ ...block, items });
                }}
              />
              <input
                aria-label={`Stat ${index + 1} label`}
                className={controlClass}
                value={item.label}
                maxLength={22}
                onChange={(event) => {
                  const items = block.items.slice();
                  items[index] = { ...item, label: event.target.value };
                  onPatch({ ...block, items });
                }}
              />
              <input
                aria-label={`Stat ${index + 1} hint`}
                className={controlClass}
                value={item.hint}
                maxLength={28}
                onChange={(event) => {
                  const items = block.items.slice();
                  items[index] = { ...item, hint: event.target.value };
                  onPatch({ ...block, items });
                }}
              />
            </div>
          ))}
        </div>
      );
    case "checklist":
      return (
        <ListEditor
          title={block.title}
          onTitle={(title) => onPatch({ ...block, title })}
          onAdd={() =>
            onPatch({
              ...block,
              items: [
                ...block.items,
                { id: nid("i"), title: "New item", meta: "", done: false },
              ].slice(0, 8),
            })
          }
        >
          {block.items.map((item) => (
            <ItemRow
              key={item.id}
              primary={item.title}
              secondary={item.meta}
              primaryLabel="Item"
              secondaryLabel="Note"
              onPrimary={(title) => onPatch({ ...block, items: replaceCheck(block.items, item.id, { title }) })}
              onSecondary={(meta) => onPatch({ ...block, items: replaceCheck(block.items, item.id, { meta }) })}
              onRemove={() =>
                onPatch({ ...block, items: block.items.filter((row) => row.id !== item.id) })
              }
              canRemove={block.items.length > 1}
            />
          ))}
        </ListEditor>
      );
    case "board":
      return (
        <div className="space-y-3">
          <Field label="Title">
            <input
              className={controlClass}
              value={block.title}
              maxLength={40}
              onChange={(event) => onPatch({ ...block, title: event.target.value })}
            />
          </Field>
          {block.columns.map((column) => (
            <div key={column.id} className="rounded-lg border border-line p-2">
              <input
                aria-label="Column name"
                className={controlClass}
                value={column.title}
                maxLength={22}
                onChange={(event) =>
                  onPatch({
                    ...block,
                    columns: block.columns.map((col) =>
                      col.id === column.id ? { ...col, title: event.target.value } : col,
                    ),
                  })
                }
              />
              <div className="mt-2 space-y-2">
                {column.cards.map((card) => (
                  <ItemRow
                    key={card.id}
                    primary={card.title}
                    secondary={card.meta}
                    primaryLabel="Card"
                    secondaryLabel="Note"
                    onPrimary={(title) =>
                      onPatch({
                        ...block,
                        columns: block.columns.map((col) =>
                          col.id === column.id
                            ? {
                                ...col,
                                cards: col.cards.map((row) => (row.id === card.id ? { ...row, title } : row)),
                              }
                            : col,
                        ),
                      })
                    }
                    onSecondary={(meta) =>
                      onPatch({
                        ...block,
                        columns: block.columns.map((col) =>
                          col.id === column.id
                            ? {
                                ...col,
                                cards: col.cards.map((row) => (row.id === card.id ? { ...row, meta } : row)),
                              }
                            : col,
                        ),
                      })
                    }
                    onRemove={() =>
                      onPatch({
                        ...block,
                        columns: block.columns.map((col) =>
                          col.id === column.id
                            ? { ...col, cards: col.cards.filter((row) => row.id !== card.id) }
                            : col,
                        ),
                      })
                    }
                    canRemove
                  />
                ))}
                <button
                  type="button"
                  className="min-h-11 px-1 text-sm text-mute"
                  onClick={() =>
                    onPatch({
                      ...block,
                      columns: block.columns.map((col) =>
                        col.id === column.id
                          ? {
                              ...col,
                              cards: [...col.cards, { id: nid("k"), title: "New card", meta: "" }].slice(0, 6),
                            }
                          : col,
                      ),
                    })
                  }
                >
                  Add card
                </button>
              </div>
            </div>
          ))}
        </div>
      );
    case "catalog":
      return (
        <ListEditor
          title={block.title}
          onTitle={(title) => onPatch({ ...block, title })}
          onAdd={() =>
            onPatch({
              ...block,
              items: [
                ...block.items,
                { id: nid("i"), title: "New piece", meta: "", tag: "New" },
              ].slice(0, 8),
            })
          }
        >
          {block.items.map((item) => (
            <div key={item.id} className="space-y-2 rounded-lg border border-line p-2">
              <input
                aria-label="Piece"
                className={controlClass}
                value={item.title}
                maxLength={48}
                onChange={(event) =>
                  onPatch({
                    ...block,
                    items: block.items.map((row) =>
                      row.id === item.id ? { ...row, title: event.target.value } : row,
                    ),
                  })
                }
              />
              <input
                aria-label="Detail"
                className={controlClass}
                value={item.meta}
                maxLength={72}
                onChange={(event) =>
                  onPatch({
                    ...block,
                    items: block.items.map((row) =>
                      row.id === item.id ? { ...row, meta: event.target.value } : row,
                    ),
                  })
                }
              />
              <input
                aria-label="Tag"
                className={controlClass}
                value={item.tag}
                maxLength={16}
                onChange={(event) =>
                  onPatch({
                    ...block,
                    items: block.items.map((row) =>
                      row.id === item.id ? { ...row, tag: event.target.value } : row,
                    ),
                  })
                }
              />
            </div>
          ))}
        </ListEditor>
      );
    case "notes":
      return (
        <ListEditor
          title={block.title}
          onTitle={(title) => onPatch({ ...block, title })}
          onAdd={() =>
            onPatch({
              ...block,
              items: [
                ...block.items,
                { id: nid("i"), title: "New note", body: "Write it here." },
              ].slice(0, 6),
            })
          }
        >
          {block.items.map((item) => (
            <div key={item.id} className="space-y-2">
              <input
                aria-label="Note title"
                className={controlClass}
                value={item.title}
                maxLength={48}
                onChange={(event) =>
                  onPatch({
                    ...block,
                    items: block.items.map((row) =>
                      row.id === item.id ? { ...row, title: event.target.value } : row,
                    ),
                  })
                }
              />
              <textarea
                aria-label="Note body"
                className={cx(controlClass, "min-h-20 py-2")}
                value={item.body}
                maxLength={280}
                onChange={(event) =>
                  onPatch({
                    ...block,
                    items: block.items.map((row) =>
                      row.id === item.id ? { ...row, body: event.target.value } : row,
                    ),
                  })
                }
              />
            </div>
          ))}
        </ListEditor>
      );
    case "schedule":
      return (
        <ListEditor
          title={block.title}
          onTitle={(title) => onPatch({ ...block, title })}
          onAdd={() =>
            onPatch({
              ...block,
              items: [
                ...block.items,
                { id: nid("i"), when: "18:00", title: "New block", detail: "" },
              ].slice(0, 8),
            })
          }
        >
          {block.items.map((item) => (
            <div key={item.id} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-2">
              <input
                aria-label="When"
                className={controlClass}
                value={item.when}
                maxLength={16}
                onChange={(event) =>
                  onPatch({
                    ...block,
                    items: block.items.map((row) =>
                      row.id === item.id ? { ...row, when: event.target.value } : row,
                    ),
                  })
                }
              />
              <input
                aria-label="Plan title"
                className={controlClass}
                value={item.title}
                maxLength={48}
                onChange={(event) =>
                  onPatch({
                    ...block,
                    items: block.items.map((row) =>
                      row.id === item.id ? { ...row, title: event.target.value } : row,
                    ),
                  })
                }
              />
              <input
                aria-label="Plan detail"
                className={cx(controlClass, "col-span-2")}
                value={item.detail}
                maxLength={80}
                onChange={(event) =>
                  onPatch({
                    ...block,
                    items: block.items.map((row) =>
                      row.id === item.id ? { ...row, detail: event.target.value } : row,
                    ),
                  })
                }
              />
            </div>
          ))}
        </ListEditor>
      );
    case "table":
      return (
        <div className="space-y-3">
          <Field label="Title">
            <input
              className={controlClass}
              value={block.title}
              maxLength={40}
              onChange={(event) => onPatch({ ...block, title: event.target.value })}
            />
          </Field>
          <Field label="Columns, separated by commas">
            <input
              className={controlClass}
              value={block.columns.join(", ")}
              onChange={(event) => {
                const columns = event.target.value
                  .split(",")
                  .map((part) => part.trim())
                  .filter(Boolean)
                  .slice(0, 4);
                if (columns.length < 2) return;
                onPatch({
                  ...block,
                  columns,
                  rows: block.rows.map((row) => columns.map((_, index) => row[index] ?? "—")),
                });
              }}
            />
          </Field>
          <Field label="Rows, cells separated by |">
            <textarea
              className={cx(controlClass, "min-h-28 py-2 font-mono text-sm")}
              value={block.rows.map((row) => row.join(" | ")).join("\n")}
              onChange={(event) => {
                const rows = event.target.value
                  .split("\n")
                  .filter((line) => line.trim())
                  .slice(0, 8)
                  .map((line) => {
                    const cells = line.split("|").map((cell) => cell.trim());
                    return block.columns.map((_, index) => (cells[index] ?? "—").slice(0, 40));
                  });
                if (!rows.length) return;
                onPatch({ ...block, rows });
              }}
            />
          </Field>
        </div>
      );
    default: {
      const unreachable: never = block;
      return unreachable;
    }
  }
}

function replaceCheck(items: CheckItem[], id: string, patch: Partial<CheckItem>): CheckItem[] {
  return items.map((item) => (item.id === id ? { ...item, ...patch } : item));
}

function ListEditor({
  title,
  onTitle,
  onAdd,
  children,
}: {
  title: string;
  onTitle: (title: string) => void;
  onAdd: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <Field label="Title">
        <input className={controlClass} value={title} maxLength={40} onChange={(event) => onTitle(event.target.value)} />
      </Field>
      {children}
      <button type="button" className="min-h-11 px-1 text-sm text-mute" onClick={onAdd}>
        Add another
      </button>
    </div>
  );
}

function ItemRow({
  primary,
  secondary,
  primaryLabel,
  secondaryLabel,
  onPrimary,
  onSecondary,
  onRemove,
  canRemove,
}: {
  primary: string;
  secondary: string;
  primaryLabel: string;
  secondaryLabel: string;
  onPrimary: (value: string) => void;
  onSecondary: (value: string) => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  return (
    <div className="flex items-start gap-2">
      <div className="min-w-0 flex-1 space-y-2">
        <input
          aria-label={primaryLabel}
          className={controlClass}
          value={primary}
          maxLength={60}
          onChange={(event) => onPrimary(event.target.value)}
        />
        <input
          aria-label={secondaryLabel}
          className={controlClass}
          value={secondary}
          maxLength={48}
          onChange={(event) => onSecondary(event.target.value)}
        />
      </div>
      <button
        type="button"
        aria-label={`Remove ${primaryLabel.toLowerCase()}`}
        disabled={!canRemove}
        onClick={onRemove}
        className="grid size-11 shrink-0 place-items-center text-mute disabled:opacity-30"
      >
        <Trash2 className="size-4" />
      </button>
    </div>
  );
}
