import type { ReactNode } from "react";

export interface ErrorBoundaryProps {
  onError?: (error: unknown) => void; // what is inside failed to draw, with what it threw
  children: ReactNode;
}

export interface ErrorBoundaryState {
  hasFailed: boolean;
}
