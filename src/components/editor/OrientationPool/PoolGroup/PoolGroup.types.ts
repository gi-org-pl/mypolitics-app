import type { OrientationGroup } from "@/types/orientation";

export interface PoolGroupProps {
  group: OrientationGroup;
  isCollapsed: boolean;
  isDraggable?: boolean;
  draggedId?: string; // shown as a trace, as while it is dragged
  onToggle: () => void;
}
