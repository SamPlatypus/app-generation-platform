import { useCallback, useEffect, useMemo, useRef } from "react";
import { previewDocument } from "@/lib/folio/document";
import type { AppSpec } from "@/lib/folio/model";

export function PreviewFrame({
  spec,
  device,
  selectedBlockId,
  onChange,
  onSelect,
}: {
  spec: AppSpec;
  device: "phone" | "desk";
  selectedBlockId: string | null;
  onChange: (spec: AppSpec) => void;
  onSelect: (screenId: string, blockId: string) => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const stamp = useRef(0);
  const specRef = useRef(spec);
  const deviceRef = useRef(device);
  const selectedRef = useRef(selectedBlockId);
  const onChangeRef = useRef(onChange);
  const onSelectRef = useRef(onSelect);
  specRef.current = spec;
  deviceRef.current = device;
  selectedRef.current = selectedBlockId;
  onChangeRef.current = onChange;
  onSelectRef.current = onSelect;

  const shell = useMemo(() => previewDocument(), []);

  const push = useCallback(() => {
    frame.current?.contentWindow?.postMessage(
      {
        source: "folio-parent",
        spec: specRef.current,
        device: deviceRef.current,
        selectedBlockId: selectedRef.current ?? "",
        stamp: stamp.current,
      },
      "*",
    );
  }, []);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.source !== frame.current?.contentWindow) return;
      const data = event.data as {
        source?: string;
        event?: string;
        spec?: AppSpec;
        stamp?: number;
        screenId?: string;
        blockId?: string;
      };
      if (!data || data.source !== "folio-child") return;
      if (data.event === "ready") push();
      if (data.event === "change" && data.spec) {
        stamp.current = typeof data.stamp === "number" ? data.stamp : stamp.current;
        onChangeRef.current(data.spec);
      }
      if (data.event === "select" && data.screenId && data.blockId) {
        onSelectRef.current(data.screenId, data.blockId);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [push]);

  useEffect(() => {
    push();
  }, [spec, device, selectedBlockId, push]);

  return (
    <iframe
      ref={frame}
      title={`${spec.name} preview`}
      className="proof-frame w-full border-0 bg-ink"
      sandbox="allow-scripts allow-same-origin"
      srcDoc={shell}
      onLoad={push}
    />
  );
}
