import { useMemo, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { projectFiles, projectFolder, type ProjectFile } from "@/lib/folio/document";
import type { AppSpec } from "@/lib/folio/model";
import { zipFiles } from "@/lib/folio/zip";
import { Button, cx } from "@/components/folio/ui";

export function SourcePanel({ spec }: { spec: AppSpec }) {
  const files = useMemo(() => projectFiles(spec), [spec]);
  const [active, setActive] = useState(files[0]?.path ?? "index.html");
  const file = files.find((item) => item.path === active) ?? files[0];
  const [copied, setCopied] = useState(false);

  async function copyFile(target: ProjectFile) {
    const ok = await copyText(target.contents);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  function downloadFile(target: ProjectFile, type: string) {
    downloadBlob(target.path.split("/").pop() ?? target.path, new Blob([target.contents], { type }));
  }

  function downloadZip() {
    const bytes = zipFiles(files);
    downloadBlob(`${projectFolder(spec)}.zip`, new Blob([toBlobPart(bytes)], { type: "application/zip" }));
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="border-b border-line px-4 py-4">
        <h2 className="text-xs uppercase tracking-widest text-mute">Source</h2>
        <p className="mt-2 text-sm text-pretty text-mute">
          The preview is this file. Export it and open it anywhere — no Folio required.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button tone="quiet" onClick={() => file && void copyFile(file)}>
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {copied ? "Copied" : "Copy"}
          </Button>
          <Button tone="ghost" onClick={() => file && downloadFile(file, file.path.endsWith(".html") ? "text/html" : "text/plain")}>
            <Download className="size-4" aria-hidden="true" />
            File
          </Button>
          <Button onClick={downloadZip}>
            <Download className="size-4" aria-hidden="true" />
            Zip
          </Button>
        </div>
      </div>
      <div className="flex gap-1 overflow-x-auto border-b border-line px-2 py-2" role="tablist" aria-label="Project files">
        {files.map((item) => (
          <button
            key={item.path}
            type="button"
            role="tab"
            aria-selected={item.path === file?.path}
            className={cx(
              "min-h-11 shrink-0 rounded-lg px-3 text-sm",
              item.path === file?.path ? "bg-paper text-ink" : "text-mute",
            )}
            onClick={() => {
              setActive(item.path);
              setCopied(false);
            }}
          >
            {item.path}
            <span className="ml-2 tabular-nums text-xs opacity-70">{formatBytes(item.contents.length)}</span>
          </button>
        ))}
      </div>
      <pre className="min-h-0 min-w-0 flex-1 overflow-auto p-4 text-xs leading-relaxed text-paper-dim">
        <code>{file?.contents}</code>
      </pre>
    </div>
  );
}

function formatBytes(count: number): string {
  if (count < 1024) return `${count} B`;
  return `${(count / 1024).toFixed(1)} KB`;
}

function toBlobPart(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

async function copyText(text: string): Promise<boolean> {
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

function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
