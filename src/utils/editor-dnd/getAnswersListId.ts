// The sortable list id of a question's answers, which a "reorder" action of
// the drag layer carries back: "answers:<question id>".
export const getAnswersListId = (questionId: string) => `answers:${questionId}`;
