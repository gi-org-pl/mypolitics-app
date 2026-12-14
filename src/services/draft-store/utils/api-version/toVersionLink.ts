import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import type { QuizDraft } from "@/types/quiz-draft";
import type {
  PublicationLink,
  SurveyApiFeatures,
} from "@/types/survey-publish";

// The lists whose items keep an id of the API in a draft read from it.
const LISTS = [
  "categories",
  "orientations",
  "axes",
  "questions",
  "resultModules",
] as const;

// An exact text that is an id of the map, as the id it maps to; anything
// else as it is, all the way down.
const renameIds = (
  value: unknown,
  names: ReadonlyMap<string, string>,
): unknown => {
  if (typeof value === "string") return names.get(value) ?? value;
  if (Array.isArray(value)) return value.map((each) => renameIds(each, names));
  if (value !== null && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([key, each]) => [key, renameIds(each, names)]),
    );

  return value;
};

// The link of a draft to a new version of the published quiz it was read
// from, so that a send changes only what the draft changed. The API copies
// the published quiz into the version in the same order, with new ids: an
// item of the version takes the id of the published quiz's item at its place
// (`published`, read now), which is the id the draft kept for it. What the
// link says the version holds is the version as read (`version`), in those
// ids - so even a version a broken send left half changed is brought to the
// draft. An item of the version with no pair keeps its own id, and goes.
// What it holds is written as the API in use takes it (`features`).
// Nothing for a version the API could not hold (a language it does not
// have).
export const toVersionLink = (
  published: QuizDraft,
  version: QuizDraft,
  draftId: string,
  versionId: string,
  features: SurveyApiFeatures,
): PublicationLink | undefined => {
  const toDraftId = new Map<string, string>();

  for (const list of LISTS)
    version[list].forEach(({ id }, index) => {
      const paired = published[list][index];

      if (paired) toDraftId.set(id, paired.id);
    });

  const toApiId = new Map(
    [...toDraftId].map(([apiId, ownId]) => [ownId, apiId]),
  );
  const renamed = renameIds(version, toDraftId) as QuizDraft;
  const built = toSurveyPayload(renamed, features);

  if (!built.ok) return undefined;

  const toIds = (items: readonly { id: string }[]) =>
    Object.fromEntries(items.map(({ id }) => [id, toApiId.get(id) ?? id]));

  return {
    draftId,
    surveyId: versionId,
    status: "draft",
    isPublic: false,
    sent: built.payload,
    ids: toIds([
      ...renamed.categories,
      ...renamed.orientations,
      ...renamed.axes,
    ]),
    questionIds: toIds(renamed.questions),
    sectionIds: toIds(renamed.resultModules),
    orphanedSurveyIds: [],
  };
};
