import type {
  QuestionCardQuestion,
  QuestionCardTab,
} from "@/components/editor/QuestionCard/QuestionCard.types";
import type { CategoryOption } from "@/types/editor";
import type { ListedOrientation, OrientationGroup } from "@/types/orientation";

export interface QuestionsListProps {
  questions: readonly QuestionCardQuestion[]; // the ones the search and chip leave, in order
  categories: readonly CategoryOption[];
  issues: ReadonlyMap<string, readonly string[]>; // each card's band, by question id
  expandedId: string | null;
  tab: QuestionCardTab;
  groups: readonly OrientationGroup[]; // the quiz's orientations, for the matching's picker
  orientations: ReadonlyMap<string, ListedOrientation>; // the same, by id
  isReadOnly: boolean;
  onExpandedChange: (questionId: string, isExpanded: boolean) => void;
  onTabChange: (tab: QuestionCardTab) => void;
}
