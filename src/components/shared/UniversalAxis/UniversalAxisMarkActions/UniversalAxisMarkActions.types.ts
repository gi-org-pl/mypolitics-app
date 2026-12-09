import type { UniversalAxisMarkAction } from "../UniversalAxis.types";

export interface UniversalAxisMarkActionsProps {
  actions: Partial<Record<"start" | "end", UniversalAxisMarkAction>>;
  hasStart: boolean; // the bar draws a mark at the start
  hasEnd: boolean; // the same at the end
}
