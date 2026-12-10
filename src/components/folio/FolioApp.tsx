import { useEffect, useState } from "react";
import { composeLocal } from "@/lib/folio/compose-local";
import { composeWithGrok } from "@/lib/folio/compose.functions";
import type { AppSpec } from "@/lib/folio/model";
import { buildSpecimen } from "@/lib/folio/specimens";
import { Composer } from "@/components/folio/Composer";
import { Shelf, type ShelfItem } from "@/components/folio/Shelf";
import { Studio, type Device, type StudioPanel } from "@/components/folio/Studio";

const STORAGE_KEY = "folio.v1";

type Persisted = { current: AppSpec | null; shelf: ShelfItem[] };

function loadPersisted(): Persisted | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Persisted;
    if (!data || !Array.isArray(data.shelf)) return null;
    return { current: data.current ?? null, shelf: data.shelf.slice(0, 16) };
  } catch {
    return null;
  }
}

function upsert(items: ShelfItem[], spec: AppSpec): ShelfItem[] {
  return [{ savedAt: Date.now(), spec }, ...items.filter((item) => item.spec.id !== spec.id)].slice(0, 16);
}

export function FolioApp() {
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<"compose" | "studio">("compose");
  const [brief, setBrief] = useState("");
  const [spec, setSpec] = useState<AppSpec | null>(null);
  const [shelf, setShelf] = useState<ShelfItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [device, setDevice] = useState<Device>("phone");
  const [panel, setPanel] = useState<StudioPanel>("proof");
  const [screenId, setScreenId] = useState<string | null>(null);
  const [blockId, setBlockId] = useState<string | null>(null);
  const [shelfOpen, setShelfOpen] = useState(false);

  useEffect(() => {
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

  useEffect(() => {
    if (!ready) return;
    const payload: Persisted = { current: phase === "studio" ? spec : null, shelf };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [ready, phase, spec, shelf]);

  useEffect(() => {
    if (!ready || phase !== "studio" || !spec) return;
    setShelf((items) => upsert(items, spec));
  }, [ready, phase, spec]);

  function openSpec(next: AppSpec, note: string | null) {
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

  function changeSpec(next: AppSpec) {
    setSpec((prev) => {
      if (!prev) return next;
      return {
        ...next,
        id: prev.id,
        brief: prev.brief,
        source: prev.source,
        revised: prev.revised + 1,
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
        openSpec(
          composeLocal(text),
          "Grok is not available here, so this proof was composed on this device.",
        );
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

  const shelfNode = shelfOpen ? (
    <Shelf
      items={shelf}
      onClose={() => setShelfOpen(false)}
      onOpen={(next) => openSpec(next, null)}
      onRemove={(id) => {
        setShelf((items) => items.filter((item) => item.spec.id !== id));
        if (spec?.id === id) {
          setSpec(null);
          setPhase("compose");
        }
      }}
    />
  ) : null;

  if (phase === "studio" && spec) {
    return (
      <>
        <Studio
          spec={spec}
          device={device}
          panel={panel}
          screenId={screenId ?? spec.screens[0].id}
          blockId={blockId}
          notice={notice}
          savedCount={shelf.filter((item) => item.spec.id !== spec.id).length + 1}
          onDevice={setDevice}
          onPanel={setPanel}
          onScreen={setScreenId}
          onBlock={setBlockId}
          onChange={changeSpec}
          onNew={() => {
            setPhase("compose");
            setNotice(null);
          }}
          onOpenShelf={() => setShelfOpen(true)}
        />
        {shelfNode}
      </>
    );
  }

  return (
    <>
      <Composer
        brief={brief}
        busy={busy}
        error={error}
        savedCount={shelf.length}
        onBrief={setBrief}
        onGenerate={() => void generate()}
        onDevice={composeHere}
        onSpecimen={(id) => openSpec(buildSpecimen(id), null)}
        onOpenShelf={() => setShelfOpen(true)}
      />
      {shelfNode}
    </>
  );
}
