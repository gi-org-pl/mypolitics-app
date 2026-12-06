import type { OrientationGroup } from "@/types/orientation";

export interface PoolGroupProps {
  group: OrientationGroup;
  isCollapsed: boolean;
  isDraggable?: boolean;
  draggedId?: string; // shown as a trace, as while it is dragged
  onOpen?: (orientationId: string) => void; // a pill pressed: opens the form for it
  onToggle: () => void;
}
