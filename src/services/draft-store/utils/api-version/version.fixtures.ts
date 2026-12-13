import { surveyToQuizDraft } from "@/services/draft-store/utils/api-import/surveyToQuizDraft";
import type { Survey } from "@/types/survey";

// The id of a new version of a published quiz. Fictional.
export const VERSION_ID = "9e0f1a2b-3c4d-4e5f-8a6b-7c8d9e0f1a2b";

// The id the API gives a part in the new version: here the same text with
// its first character changed.
export const toNewId = (id: string): string =>
  `${id.startsWith("f") ? "e" : "f"}${id.slice(1)}`;

// A quiz as the API copies it into a new version: the same parts in the same
// order, each with a new id.
export const withNewIds = (survey: Survey): Survey => {
  const draft = surveyToQuizDraft({ pl: survey }, "pl", new Date(0));
  const ids = [
    ...draft.categories,
    ...draft.orientations,
    ...draft.axes,
    ...draft.questions,
    ...draft.resultModules,
  ].map(({ id }) => id);
  let text = JSON.stringify({ ...survey, id: VERSION_ID });

  for (const id of ids) text = text.replaceAll(`"${id}"`, `"${toNewId(id)}"`);

  return JSON.parse(text) as Survey;
};
