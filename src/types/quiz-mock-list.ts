// A quiz of the prepared list (`quiz-list.json` of the temporary quiz data):
// an item of the API's list of quizzes, with what only the quiz itself has
// among its fields. The mock of the list reads only what it picks the quizzes
// by; the rest is read as the API's is (`quizListItemSchema`).
export interface MockQuizListItem {
  id: string;
  tags: string[];
  slugs: string[];
  project: { id: string };
}
