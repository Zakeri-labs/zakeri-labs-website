"use client";

import type { ReactNode } from "react";

import { setSnapshot, type Snapshot } from "@/lib/content/overrides";
// installs the {{phone}}/{{email}}… resolver in the browser too
import "@/lib/site";

/**
 * Hands the browser the copy the server rendered with (only what differs from the code, see
 * lib/content/live.ts). Set during render, before any child reads a page's copy.
 */
export function SiteContentProvider({
  snapshot,
  children,
}: {
  snapshot: Snapshot;
  children: ReactNode;
}) {
  setSnapshot(snapshot);
  return children;
}
