// Splits the questions of a new survey into the ones that fit in one request
// with the rest of the survey, and the ones that have to follow it. The
// order is kept: once one does not fit, everything after it follows too.
export const splitQuestionsBySize = <T extends object>(
  survey: object,
  questions: T[],
  maxBytes: number,
): { together: T[]; after: T[] } => {
  const encoder = new TextEncoder();
  const toBytes = (value: object) =>
    encoder.encode(JSON.stringify(value)).length;
  let size = toBytes({ ...survey, questions: [] });
  const firstAfter = questions.findIndex((question) => {
    size += toBytes(question) + 1; // the comma between two questions

    return size > maxBytes;
  });
  const count = firstAfter === -1 ? questions.length : firstAfter;

  return { together: questions.slice(0, count), after: questions.slice(count) };
};
