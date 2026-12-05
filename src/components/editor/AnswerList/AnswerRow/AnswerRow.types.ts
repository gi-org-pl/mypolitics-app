import type { SortableItemControls } from "@/components/editor/EditorSortableList/EditorSortableList.types";

import type { AnswerListItem } from "../AnswerList.types";

export interface AnswerRowProps {
  answer: AnswerListItem;
  controls: SortableItemControls; // from the sortable list: the grip, the place while dragging
  isRepeatedStep: boolean; // an answer above already has this step
  onTextChange: (text: string) => void;
  onStepChange: (step: string | null) => void;
  onWeightChange: (weight: number) => void;
}
