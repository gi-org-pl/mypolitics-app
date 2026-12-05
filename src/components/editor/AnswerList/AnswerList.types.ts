export interface AnswerListItem {
  id: string;
  text: string; // in the language the editor edits
  step: string | null; // a step of ANSWER_STEPS, or null: a custom answer
  weight: number;
}

export interface AnswerListProps {
  questionId: string; // names the sortable list: "answers:<questionId>"
  answers: readonly AnswerListItem[];
  onTextChange: (answerId: string, text: string) => void;
  onStepChange: (answerId: string, step: string | null) => void;
  onWeightChange: (answerId: string, weight: number) => void;
  onReorder: (answerIds: string[]) => void; // the keyboard and click path; a drag ends in the editor's drop handler
  onAdd: (text: string) => void; // a new custom answer at the bottom, with what was typed into the outline row
  onAddScale: () => void; // the four steps of the scale the question does not have yet
}
