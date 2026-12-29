import axios from "axios";
import { z } from "zod";

import { PATHS } from "@/constants/paths";
import { QUIZ_LIST_SNAPSHOT_TIMEOUT_MS } from "@/constants/quiz-list";
import type { QuizListEntry } from "@/types/quiz-catalogue";

const entryShape = z.looseObject({
  surveyId: z.string(),
  hasDetails: z.boolean(),
  slug: z.string(),
  name: z.string(),
  category: z.string(),
  tags: z.array(z.string()),
  specialTags: z.array(z.string()),
  questionCount: z.number(),
  colors: z.array(z.string()),
  resultKinds: z.array(z.string()),
  orientations: z.array(z.looseObject({ name: z.string() })),
});

const snapshotSchema = z.array(
  z.custom<QuizListEntry>((value) => entryShape.safeParse(value).success),
);

// The quizzes of the lists as the build of this site read them from the API
// (`quiz-catalogue[.]json.ts`), a file of the site itself. It never rejects:
// a host without the file, which may answer with a page instead, gives
// nothing.
export const getQuizCatalogueSnapshot = async (): Promise<
  QuizListEntry[] | undefined
> => {
  try {
    const { data } = await axios.get<unknown>(PATHS.quizCatalogueSnapshot, {
      timeout: QUIZ_LIST_SNAPSHOT_TIMEOUT_MS,
    });

    return snapshotSchema.safeParse(data).data;
  } catch {
    return undefined;
  }
};
