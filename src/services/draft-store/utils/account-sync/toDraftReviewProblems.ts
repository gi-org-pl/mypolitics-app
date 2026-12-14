import type { DraftReviewProblem } from "@/types/draft-store";
import type { SurveyReviewProblem } from "@/types/my-quizzes";
import type { PublicationLink } from "@/types/survey-publish";

type Entity = DraftReviewProblem["entity"];

// The lists of a survey a problem's path can start with, and the entity of
// the draft each one holds.
const LISTS: Readonly<Record<string, Entity>> = {
  categories: "category",
  orientations: "orientation",
  questions: "question",
  resultSections: "module",
};

const invert = (ids: Readonly<Record<string, string>>) =>
  new Map(Object.entries(ids).map(([draftId, apiId]) => [apiId, draftId]));

// What the API found missing or wrong at a send for review, in the draft's
// terms. The path names a field of the survey (`title.en`,
// `defaultLanguage`) or of an item of one of its lists by the item's API
// id (`questions.<id>.possibleAnswers.<id>.text.pl`); the link of the copy
// turns that id back into the draft's. An id the link does not know, or a
// path about a list as a whole (`categories`), names the entity without
// one.
export const toDraftReviewProblems = (
  problems: readonly SurveyReviewProblem[],
  link?: PublicationLink,
): DraftReviewProblem[] => {
  const draftIds: Readonly<Record<Entity, Map<string, string>>> = {
    quiz: new Map(),
    category: invert(link?.ids ?? {}),
    orientation: invert(link?.ids ?? {}),
    question: invert(link?.questionIds ?? {}),
    module: invert(link?.sectionIds ?? {}),
  };

  return problems.map(({ code, path }) => {
    const [head = "", id, field] = path.split(".");
    const entity = Object.hasOwn(LISTS, head) ? LISTS[head] : undefined;

    if (!entity) return { code, entity: "quiz", field: head };

    const entityId = id === undefined ? undefined : draftIds[entity].get(id);

    return {
      code,
      entity,
      ...(entityId === undefined ? {} : { entityId }),
      field: field ?? head,
    };
  });
};
