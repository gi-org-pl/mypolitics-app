import type { ComparedQuestion, DifferenceFilter } from "@/types/comparison";
import type { SurveyPossibleAnswer } from "@/types/survey";

// A question as the list shows it: how the taker and the other side stand on
// it, how far apart their answers are, and the answers of everyone of the
// comparison, the taker first (an orientation may have several).
export interface ListedQuestion extends ComparedQuestion {
  distance?: number; // steps between the answers. Absent = a side has none
  answers: SurveyPossibleAnswer[][];
}

// The view of the questions: what it shows, and what the taker can do in it.
export interface ComparisonQuestionsControls {
  search: string; // the text of the search field, as typed
  listed: ListedQuestion[]; // the questions that pass the search and the filter, furthest apart first
  counts: Record<DifferenceFilter, number>; // how many questions that pass the search each filter lists
  openIds: string[]; // the questions whose row is open
  setSearch: (search: string) => void;
  toggleQuestion: (questionId: string) => void; // opens a closed row, closes an open one
}
