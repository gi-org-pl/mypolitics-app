import type { HTMLAttributes } from "react";

import type { OrientationGroup } from "@/types/orientation";

export interface PoolGroupProps {
  group: OrientationGroup;
  isCollapsed: boolean;
  isDraggable?: boolean;
  draggedId?: string;
  getHandleProps?: (orientationId: string) => HTMLAttributes<HTMLSpanElement>;
  onToggle: () => void;
}
