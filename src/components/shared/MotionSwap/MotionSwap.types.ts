import type { ReactNode } from "react";

export interface MotionSwapProps {
  viewKey: string; // which view is shown; a new key is a new view
  children?: ReactNode; // the view itself; nothing for an empty view
}

export interface SwapView {
  key: string;
  renderKey: string; // the key of this drawing of the view: a view drawn again is a new element
  content: ReactNode;
  isLeaving: boolean; // the view that was replaced, drawn while it leaves
}
