// The question whose answers a list id of `getAnswersListId` names, or none
// when the id is not one of a question's answers.
export const readAnswersListId = (listId: string): string | null => {
  const [prefix, questionId, ...rest] = listId.split(":");

  return prefix === "answers" && questionId && rest.length === 0
    ? questionId
    : null;
};
