// What keeps a slug from being added to a quiz (`getQuizSlugProblem`): no
// text, longer than the API takes, characters or hyphens the API refuses, a
// word of the API's own addresses or an identifier, the address of one of
// the app's own quizzes, a slug the quiz has already, or the limit of slugs
// reached.
export type QuizSlugProblem =
  | "empty"
  | "too-long"
  | "format"
  | "reserved"
  | "app"
  | "duplicate"
  | "limit";
