import type { ReactNode } from "react";

import {
  PORTRAIT_JUMP_CLASS_NAME,
  PORTRAIT_RING_CLASS_NAME,
  PORTRAIT_SCALE_CLASS_NAME,
} from "./PortraitLayer.constants";

interface PortraitLayerProps {
  isShown: boolean;
  children: ReactNode; // a mark of the result header, at its own size
}

// One of the marks that share the place of the portrait, drawn larger than
// in the header. Both stay in place, so the ring keeps its arc while hidden.
export const PortraitLayer = ({ isShown, children }: PortraitLayerProps) => (
  <div className={`absolute top-0 left-0 ${PORTRAIT_SCALE_CLASS_NAME}`}>
    <div
      data-shown={isShown}
      className={`${PORTRAIT_JUMP_CLASS_NAME} ${PORTRAIT_RING_CLASS_NAME} ${isShown ? "" : "scale-75 opacity-0"}`}
    >
      {children}
    </div>
  </div>
);
