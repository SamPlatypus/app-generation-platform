import { createFileRoute } from "@tanstack/react-router";
import { FolioApp } from "@/components/folio/FolioApp";

export const Route = createFileRoute("/")({
  component: FolioApp,
});
