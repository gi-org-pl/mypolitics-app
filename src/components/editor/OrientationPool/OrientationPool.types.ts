import type { ReactNode } from "react";

import type { OrientationGroup } from "@/types/orientation";

export interface OrientationPoolProps {
  groups: readonly OrientationGroup[]; // by kind, kinds with no orientation left out by the caller
  title?: ReactNode; // the panel's title; the editor passes the glossary term "Orientacje"
  defaultCollapsedIds?: readonly string[]; // groups that start collapsed
  isDraggable?: boolean; // false on a phone, where the pool is a section of Podstawy: pills that are not dragged
  draggedId?: string; // shown as a trace, as while its pill is dragged; a pill dragged in the editor's drag layer leaves one by itself
  onCreate?: () => void; // "+ Nowa": opens the orientation form; without it the pool is only read
  onOpen?: (orientationId: string) => void; // a pill pressed (Enter on a dragged one): opens the form for it
}
