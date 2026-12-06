import type { ResultModuleColumn } from "@/types/results";

import type { CanvasEntry } from "../ResultModuleCanvas.types";

export interface CanvasColumnProps {
  column: ResultModuleColumn;
  items: readonly CanvasEntry[]; // the column's modules, in their order
  orderedIds: readonly string[]; // every module of the result, in its order
  selectedModuleId?: string;
  onSelect: (moduleId: string) => void;
  onReorder: (moduleIds: string[]) => void; // every module, in the new order
  onTitleChange: (moduleId: string, title: string) => void;
}
