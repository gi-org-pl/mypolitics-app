import type { ReactNode } from "react";

export interface SkeletonSwapProps {
  isLoading: boolean;
  skeleton: ReactNode; // the shapes of the content, hidden from assistive technology
  children?: ReactNode; // the content, drawn once it is there
  className?: string; // the box they share, which must be positioned; default: as wide as its parent
}
