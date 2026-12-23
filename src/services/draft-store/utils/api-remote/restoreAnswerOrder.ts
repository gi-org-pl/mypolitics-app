import type { AxiosInstance } from "axios";

import {
  MAX_ANSWER_ORDER_ROUNDS,
  SURVEY_WRITE_ENDPOINTS,
} from "@/constants/draft-store";
import { surveyCopyAnswersSchema } from "@/services/draft-store/schemas/surveyCopy";
import type { PublicationLink } from "@/types/survey-publish";
import { isDeepEqual } from "@/utils/object/isDeepEqual";

import { remapIds } from "./remapIds";

// The texts of the custom answers of each question of the copy, by the
// question's API id, in the order the API returns them. Nothing when the
// copy cannot be read.
const readCustomAnswers = async (
  http: AxiosInstance,
  surveyId: string,
): Promise<Map<string, string[]> | undefined> => {
  try {
    const { data } = await http.get<unknown>(
      SURVEY_WRITE_ENDPOINTS.survey(surveyId),
    );
    const { questions } = surveyCopyAnswersSchema.parse(data);

    return new Map(
      questions.map(({ id, possibleAnswers }) => [
        id,
        possibleAnswers
          .filter(({ type }) => type === "CUSTOM")
          .map(({ text }) => text),
      ]),
    );
  } catch {
    return undefined;
  }
};

const isReordered = (
  sent: readonly string[],
  returned: readonly string[],
): boolean =>
  !isDeepEqual(sent, returned) &&
  isDeepEqual([...sent].sort(), [...returned].sort());

// Brings the custom answers of a copy back to the order they were sent in.
// The API keeps no order of the answers, so it can return them in another
// one (mypolitics-survey-producer-api #588). A question with its answers out
// of order is written over with a new id, which stores its answers anew, and
// the copy is read again, a few times at most. An answer with a step of the
// scale has its place from that step. A copy that cannot be read is left as
// it is; a refused write rejects with its error. Returns the link with the
// new ids of the questions.
export const restoreAnswerOrder = async (
  http: AxiosInstance,
  link: PublicationLink,
  createId: () => string,
): Promise<PublicationLink> => {
  const { surveyId, sent, ids } = link;

  if (!sent) return link;

  const questions = sent.questions
    .map((question) => ({
      ...question,
      texts: question.request.possibleAnswers
        .filter(({ type }) => type === "CUSTOM")
        .map(({ text }) => text[sent.fields.defaultLanguage]?.trim() ?? ""),
    }))
    .filter(({ texts }) => texts.length > 1);

  if (questions.length === 0) return link;

  const questionIds = { ...link.questionIds };

  for (let round = 0; round < MAX_ANSWER_ORDER_ROUNDS; round += 1) {
    const returned = await readCustomAnswers(http, surveyId);
    const reordered = questions.filter(({ draftId, texts }) =>
      isReordered(texts, returned?.get(questionIds[draftId]) ?? []),
    );

    if (reordered.length === 0) break;

    for (const { draftId, request } of reordered) {
      const id = createId();

      await http.put(
        SURVEY_WRITE_ENDPOINTS.question(surveyId, questionIds[draftId]),
        { id, ...remapIds(request, ids) },
      );
      questionIds[draftId] = id;
    }
  }

  return { ...link, questionIds };
};
