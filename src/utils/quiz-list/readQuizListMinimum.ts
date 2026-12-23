// How many quizzes the API has to list for a build to be published, from the
// value the build was given in VITE_QUIZ_LIST_MIN; nothing when it is unset or
// blank, for a build that does without the API. Any other text stops the
// build: a mistyped number must not turn the check off.
export const readQuizListMinimum = (
  value?: string | null,
): number | undefined => {
  const text = (value ?? "").trim();

  if (text === "") return undefined;

  if (!/^[1-9]\d*$/.test(text)) {
    throw new Error(`VITE_QUIZ_LIST_MIN is not a positive number: "${text}"`);
  }

  return Number(text);
};
