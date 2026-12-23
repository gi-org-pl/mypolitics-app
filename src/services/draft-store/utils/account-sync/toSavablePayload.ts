import { QUIZ_DRAFT_LIMITS } from "@/constants/quiz-draft";
import type {
  ApiQuestionRequest,
  SurveyPayload,
  TranslatableText,
} from "@/types/survey-publish";

type QuestionRequest = Omit<ApiQuestionRequest, "id">;
type AxisItem = SurveyPayload["axes"][number];

const NOT_BLANK_PATTERN = /\S/;

// The API takes a text only with something in every language it lists.
const isFilled = (text: TranslatableText): boolean => {
  const values = Object.values(text);

  return (
    values.length > 0 &&
    values.every(
      (value) => value !== undefined && NOT_BLANK_PATTERN.test(value),
    )
  );
};

const isComplete = (request: QuestionRequest): boolean =>
  isFilled(request.text) &&
  request.possibleAnswers.every((answer) => isFilled(answer.text));

// A question kept as the account has it, pointing only at what the draft
// still has, so that nothing it uses stops the draft's removals.
const toKept = (
  request: QuestionRequest,
  payload: SurveyPayload,
): QuestionRequest => {
  const categoryIds = new Set(payload.categories.map(({ id }) => id));
  const orientationIds = new Set(payload.orientations.map(({ id }) => id));
  const { categoryId, ...rest } = request;

  return {
    ...rest,
    ...(categoryId !== undefined && categoryIds.has(categoryId)
      ? { categoryId }
      : {}),
    possibleAnswers: request.possibleAnswers.map((answer) => ({
      ...answer,
      orientationIds: answer.orientationIds.filter((id) =>
        orientationIds.has(id),
      ),
    })),
  };
};

// An axis with every orientation once, on one of its ends: the API refuses
// one that repeats an orientation.
const toUnrepeated = (axis: AxisItem): AxisItem => {
  const positive = new Set(axis.positiveOrientations);

  return {
    ...axis,
    positiveOrientations: [...positive],
    negativeOrientations: [...new Set(axis.negativeOrientations)].filter(
      (id) => !positive.has(id),
    ),
  };
};

// What of a draft the account can keep while the draft is being written:
// the payload of a send, less what the API refuses. Without a
// title the quiz keeps the title and the description the account has, and
// with none there yet nothing can be kept (undefined). A question whose
// text, or the text of one of its answers, is empty keeps the version the
// account has, or is left out until it is filled. An axis goes without the
// orientations it repeats, and result modules over the API's limit are left
// out. Everything else goes as a send sends it: the texts of other languages
// are filled from the default one (`readFilledText`), so a text is empty in
// every language or in none.
export const toSavablePayload = (
  payload: SurveyPayload,
  sent?: SurveyPayload | null,
): SurveyPayload | undefined => {
  const hasTitle = isFilled(payload.fields.title);

  if (!hasTitle && !sent) return undefined;

  const fields =
    hasTitle || !sent
      ? payload.fields
      : {
          ...payload.fields,
          title: sent.fields.title,
          description: sent.fields.description,
        };

  return {
    ...payload,
    fields,
    axes: payload.axes.map(toUnrepeated),
    sections: payload.sections.slice(0, QUIZ_DRAFT_LIMITS.resultModules),
    questions: payload.questions.flatMap((question) => {
      if (isComplete(question.request)) return [question];

      const kept = sent?.questions.find(
        ({ draftId }) => draftId === question.draftId,
      );

      return kept ? [{ ...kept, request: toKept(kept.request, payload) }] : [];
    }),
  };
};
