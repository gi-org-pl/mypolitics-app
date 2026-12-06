import type { HTMLAttributes } from "react";

import type { Orientation } from "@/types/orientation";

// Where the pill is drawn:
// - pool: in the orientation pool, to be dragged - grip and a raised edge
// - panel: in the side panel - flat, grip only
// - target: placed on an answer, an axis end or a module - with remove
// - dragged: the pill under the pointer while it is dragged
// - trace: what stays in the pool while its pill is dragged
// - readOnly: name and avatar only
export type OrientationPillVariant =
  | "pool"
  | "panel"
  | "target"
  | "dragged"
  | "trace"
  | "readOnly";

export interface OrientationPillProps {
  orientation: Pick<Orientation, "name" | "imageUrl" | "color" | "avatar">;
  variant?: OrientationPillVariant;
  onRemove?: () => void; // target only: the remove button
  handleProps?: HTMLAttributes<HTMLSpanElement>; // pool and panel: what the drag layer puts on the pill, which is then picked up anywhere on it
}
