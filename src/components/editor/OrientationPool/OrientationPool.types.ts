import type { HTMLAttributes, ReactNode } from "react";

import type { OrientationGroup } from "@/types/orientation";

export interface OrientationPoolProps {
  groups: readonly OrientationGroup[]; // by kind, kinds with no orientation left out by the caller
  title?: ReactNode; // the panel's title; the editor passes the glossary term "Orientacje"
  defaultCollapsedIds?: readonly string[]; // groups that start collapsed
  isDraggable?: boolean; // false on a phone, where the pool is a section of Podstawy: pills that are not dragged
  draggedId?: string; // the orientation being dragged: its pill leaves a trace
  getHandleProps?: (orientationId: string) => HTMLAttributes<HTMLSpanElement>; // what the drag layer puts on each pill
  onCreate: () => void; // "+ Nowa": opens the orientation form
}
