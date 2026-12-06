// The drop target name of one answer of a question, which a "place" action
// of the drag layer carries back: "answer:<question id>:<answer id>".
export const getAnswerTargetId = (questionId: string, answerId: string) =>
  `answer:${questionId}:${answerId}`;
