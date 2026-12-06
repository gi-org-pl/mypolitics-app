import { z } from "zod";

import type { SurveyAnswerEntry } from "@/types/survey";
import { safely } from "@/utils/function/safely";

const entriesSchema = z.array(
  z.object({
    questionId: z.string(),
    answerId: z.string().optional(),
  }),
);

// Both what the copy of the answers gives (`{ surveyId, answers }`) and the
// hand-in's own answers or a bare list of entries.
const answersSchema = z.union([
  entriesSchema,
  z.object({ answers: entriesSchema }).transform(({ answers }) => answers),
]);

// The entries a pasted text holds, or nothing when it is not JSON of one of
// the shapes above. Whether they fit the quiz is decided where they are used.
export const parseAnswerEntries = (
  text: string,
): SurveyAnswerEntry[] | undefined => {
  const parsed = answersSchema.safeParse(
    safely<unknown>(() => JSON.parse(text), undefined),
  );

  return parsed.success
    ? parsed.data.map(({ questionId, answerId }) =>
        answerId === undefined ? { questionId } : { questionId, answerId },
      )
    : undefined;
};
