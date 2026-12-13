// The list id of the questions in the editor's drag layer.
export const QUESTIONS_LIST_ID = "questions";

// The issues of a question its card shows on its red band; an answer's own
// issue is shown on its row, and too many answers under the answers. An
// unmatched question is only noted in "Do uzupełnienia", not on its card.
export const QUESTION_CARD_ISSUE_CODES = [
  "question.text",
  "question.answers",
] as const;
