// The question and the answer a drop target name of `getAnswerTargetId`
// stands for, or none when the name is not one of an answer.
export const readAnswerTargetId = (
  targetId: string,
): { questionId: string; answerId: string } | null => {
  const [prefix, questionId, answerId, ...rest] = targetId.split(":");

  return prefix === "answer" && questionId && answerId && rest.length === 0
    ? { questionId, answerId }
    : null;
};
